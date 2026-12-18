#!/usr/bin/env node
/**
 * Type-checks TypeScript code blocks in .mdx documentation files using tsrs.
 *
 * Code blocks tagged with "ts twoslash" are extracted and run through the TypeScript
 * compiler via an async disposable tsrs client. Any type errors cause the script to
 * exit with code 1.
 *
 * Use the // ---cut--- directive to hide setup lines (imports, boilerplate) from the
 * rendered output while still including them for type-checking.
 */
import {
  API,
  ModuleDetectionKind,
  flattenDiagnosticMessage,
  sortAndDeduplicateDiagnostics,
  type Diagnostic
} from 'tsrs/async';
import { createFileSystemLayer, type RequestFileEntries } from 'tsrs/fs';
import { glob, readFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

interface DocsTypecheckConfig {
  include?: string[];
  exclude?: string[];
  files?: string[];
}

interface CodeBlock {
  code: string;
  line: number;
  filePath: string;
  virtualPath: string;
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(__dirname, '..');
const docsDir = join(repoRoot, 'docs-js');
const configPath = join(docsDir, 'twoslash-config.json');

const NO_INPUTS_DIAGNOSTIC_CODE = 18003;

function extractTwoslashBlocks(content: string, filePath: string): CodeBlock[] {
  // Match ```ts twoslash or ```typescript twoslash fenced code blocks
  const fence = /^```(?:ts|typescript)\s+twoslash\s*\n([\s\S]*?)^```/gm;
  const relativeDocPath = relative(docsDir, filePath);
  return [...content.matchAll(fence)].map((match, index) => ({
    code: match[1],
    line: content.slice(0, match.index).split('\n').length,
    filePath,
    virtualPath: join(
      docsDir,
      '__virtual__',
      `${relativeDocPath}.block-${index + 1}.ts`
    )
  }));
}

function formatDiagnosticLine(diagnostic: Diagnostic): string {
  const line = (diagnostic.startPosition?.line ?? 0) + 1;
  const message = flattenDiagnosticMessage(diagnostic, '\n  ');
  return `Line ${line}: TS${diagnostic.code} ${message}`;
}

function reportError(
  filePath: string,
  line: number,
  diagnostics: readonly Diagnostic[]
): void {
  const text = diagnostics.map(formatDiagnosticLine).join('\n  ');
  console.error(
    `\n✗ ${relative(process.cwd(), filePath)} (block starting at line ${line})`
  );
  console.error(`  ${text}`);
}

async function main(): Promise<void> {
  await using api = new API({ cwd: repoRoot });

  const { config, error: readError } = await api.readConfigFile(configPath);
  if (readError) {
    console.error(
      `Failed to read ${relative(process.cwd(), configPath)}: ${flattenDiagnosticMessage(readError, '\n')}`
    );
    process.exitCode = 1;
    return;
  }

  const {
    include = [],
    exclude = [],
    files: explicitFiles = []
  } = (config ?? {}) as DocsTypecheckConfig;

  const { options, errors: configErrors } =
    await api.parseJsonConfigFileContent(config, {
      configDirectory: docsDir
    });
  const unexpectedConfigErrors = configErrors.filter(
    diagnostic => diagnostic.code !== NO_INPUTS_DIAGNOSTIC_CODE
  );
  if (unexpectedConfigErrors.length) {
    for (const diagnostic of unexpectedConfigErrors) {
      console.error(
        `Config error TS${diagnostic.code}: ${flattenDiagnosticMessage(diagnostic, '\n')}`
      );
    }
    process.exitCode = 1;
    return;
  }

  const included = await Array.fromAsync(
    glob(include, { cwd: docsDir, exclude })
  );
  const files = [...included, ...explicitFiles].map(file =>
    join(docsDir, file)
  );

  if (!files.length) {
    console.error('No files matched the file patterns in twoslash-config.json');
    process.exitCode = 1;
    return;
  }

  const blocks = (
    await Promise.all(
      files.map(async filePath => {
        const content = await readFile(filePath, 'utf8');
        return extractTwoslashBlocks(content, filePath);
      })
    )
  ).flat();

  let failed = 0;

  if (blocks.length > 0) {
    const fileEntries: RequestFileEntries = blocks.map(block => [
      block.virtualPath,
      block.code
    ]);
    const rootFiles = blocks.map(block => block.virtualPath);

    await using snapshot = await api.createSnapshot({
      fileSystem: createFileSystemLayer(fileEntries),
      createPrograms: [
        {
          rootFiles,
          compilerOptions: {
            ...options,
            moduleDetection: ModuleDetectionKind.Force,
            noEmit: true
          }
        }
      ]
    });

    const [program] = snapshot.operation.createdPrograms;
    const [syntactic, bind, semantic, programDiagnostics, globalDiagnostics] =
      await Promise.all([
        program.getSyntacticDiagnostics(rootFiles),
        program.getBindDiagnostics(rootFiles),
        program.getSemanticDiagnostics(rootFiles),
        program.getProgramDiagnostics(),
        program.getGlobalDiagnostics()
      ]);

    const diagnostics = sortAndDeduplicateDiagnostics([
      ...syntactic,
      ...bind,
      ...semantic,
      ...programDiagnostics,
      ...globalDiagnostics
    ]);

    const canonicalize = (fileName: string): string =>
      api.getCanonicalFileName(fileName.replaceAll('\\', '/'));

    const blockKeys = new Set(blocks.map(b => canonicalize(b.virtualPath)));
    const diagnosticsByFile = new Map<string, Diagnostic[]>();
    const unattributedDiagnostics: Diagnostic[] = [];

    for (const diagnostic of diagnostics) {
      const key = diagnostic.fileName
        ? canonicalize(diagnostic.fileName)
        : undefined;
      if (!key || !blockKeys.has(key)) {
        unattributedDiagnostics.push(diagnostic);
        continue;
      }
      const list = diagnosticsByFile.get(key);
      if (list) {
        list.push(diagnostic);
      } else {
        diagnosticsByFile.set(key, [diagnostic]);
      }
    }

    for (const block of blocks) {
      const blockDiagnostics = diagnosticsByFile.get(
        canonicalize(block.virtualPath)
      );
      if (blockDiagnostics?.length) {
        failed++;
        reportError(block.filePath, block.line, blockDiagnostics);
      }
    }

    if (unattributedDiagnostics.length) {
      for (const diagnostic of unattributedDiagnostics) {
        console.error(
          `\n✗ Program diagnostic: TS${diagnostic.code} ${flattenDiagnosticMessage(diagnostic, '\n  ')}`
        );
      }
      process.exitCode = 1;
    }
  }

  const totalBlocks = blocks.length;
  const passed = totalBlocks - failed;
  console.log(
    `\nChecked ${totalBlocks} twoslash block(s): ${passed} passed, ${failed} failed.`
  );

  if (failed > 0) {
    process.exitCode = 1;
  }
}

await main();
