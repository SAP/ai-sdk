# Model Discovery

The `@sap-ai-sdk/ai-api` package provides convenience helpers to discover all models available on SAP Gen AI Hub, inspect their capabilities, and programmatically resolve deployment IDs — without needing to call the low-level API directly.

## Installation[​](#installation "Direct link to Installation")

```
npm install @sap-ai-sdk/ai-api
```

## Prerequisites[​](#prerequisites "Direct link to Prerequisites")

Refer to prerequisites outlined [here](/ai-sdk/docs/js/overview.md#prerequisites).

## List Available Models[​](#list-available-models "Direct link to List Available Models")

Use `listModels()` to retrieve all models from the `foundation-models` scenario, which is the global scenario that exposes every LLM available on Gen AI Hub:

```
import { listModels } from '@sap-ai-sdk/ai-api';



const models = await listModels();

// models: AiModelBaseData[]

// Each entry includes model name, provider, description, executableId, and version details.
```

Each `AiModelBaseData` entry contains:

| Field          | Description                                                             |
| -------------- | ----------------------------------------------------------------------- |
| `model`        | Model name (e.g. `'gpt-6-luna'`) — use this in foundation model clients |
| `executableId` | Executable identifier (e.g. `'azure-openai'`)                           |
| `versions`     | Array of `AiModelVersion` objects with detailed per-version metadata    |

For the full list of fields, see the [`AiModelBaseData`](/ai-sdk/api/v2/types/ai-api_src.AiModelBaseData.html) API reference.

Each `AiModelVersion` entry contains:

| Field                       | Description                                                                       |
| --------------------------- | --------------------------------------------------------------------------------- |
| `name`                      | Version name (e.g. `'2024-11-20'`)                                                |
| `isLatest`                  | Whether this is the current recommended version                                   |
| `deprecated`                | Whether this version is deprecated                                                |
| `orchestrationCapabilities` | Capabilities exposed via the orchestration service (e.g. `'chat'`, `'embedding'`) |

For the full list of fields, see the [`AiModelVersion`](/ai-sdk/api/v2/types/ai-api_src.AiModelVersion.html) API reference.

### Custom Scenario or Resource Group[​](#custom-scenario-or-resource-group "Direct link to Custom Scenario or Resource Group")

```
const models = await listModels({

  scenarioId: 'foundation-models', // default; change for custom scenarios

  resourceGroup: 'my-resource-group' // default: 'default'

});
```

## Filter Out Deprecated Models[​](#filter-out-deprecated-models "Direct link to Filter Out Deprecated Models")

Use `filterFoundationModelsNonDeprecated()` to remove deprecated versions from the result set. Models that have **no remaining active versions** are excluded entirely:

```
import {

  listModels,

  filterFoundationModelsNonDeprecated

} from '@sap-ai-sdk/ai-api';



const models = await listModels();

const activeModels = filterFoundationModelsNonDeprecated(models);
```

## Get the Latest Version of Each Model[​](#get-the-latest-version-of-each-model "Direct link to Get the Latest Version of Each Model")

Use `getFoundationModelLatestVersions()` to get a list pairing each model name with its latest version(s):

```
import {

  listModels,

  getFoundationModelLatestVersions

} from '@sap-ai-sdk/ai-api';



const models = await listModels();

const latestVersions = getFoundationModelLatestVersions(models);

// [{ model: 'gpt-6-luna', executableId: 'azure-openai', latestVersions: [{ name: '2024-11-20', ... }] }]
```

## Resolve a Deployment ID[​](#resolve-a-deployment-id "Direct link to Resolve a Deployment ID")

Use `getFoundationModelDeploymentId()` to programmatically resolve the deployment ID for a model. The result is cached for five minutes.

```
import { getFoundationModelDeploymentId } from '@sap-ai-sdk/ai-api';



const deploymentId = await getFoundationModelDeploymentId(

  'gpt-6-luna',

  'azure-openai'

);
```

Alternatively, pass a model config object or a direct deployment ID:

```
// With explicit version

const deploymentId = await getFoundationModelDeploymentId(

  { modelName: 'gpt-6-luna', modelVersion: '2024-11-20' },

  'azure-openai'

);



// With a direct deployment ID (no resolution needed)

const directId = await getFoundationModelDeploymentId(

  { deploymentId: 'd1234' },

  'azure-openai'

);
```

tip

The model name and `executableId` to use can be discovered via `listModels()` — the `model` field is the model name and `executableId` is the executable identifier.

## Related[​](#related "Direct link to Related")

* [Foundation Models](/ai-sdk/docs/js/foundation-models.md) — Use discovered models directly via `AzureOpenAiChatClient` and similar clients.
* [Orchestration](/ai-sdk/docs/js/orchestration/chat-completion.md) — Use discovered models through the orchestration pipeline.
* [AI API](/ai-sdk/docs/js/ai-core/ai-api.md) — Full reference for the low-level AI Core API, including `ScenarioApi` and `DeploymentApi`.
