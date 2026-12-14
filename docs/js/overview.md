# JavaScript SDK Overview

## Quick Start[​](#quick-start "Direct link to Quick Start")

For a quick start, check out the [Getting Started](/ai-sdk/docs/js/getting-started.md) section.

## Why the SAP Cloud SDK for AI (SAP AI SDK)?[​](#why-the-sap-cloud-sdk-for-ai-sap-ai-sdk "Direct link to Why the SAP Cloud SDK for AI (SAP AI SDK)?")

The SAP Cloud SDK for AI (SAP AI SDK) enables developers to seamlessly integrate AI capabilities, such as chat completion, into their JavaScript / TypeScript-based business applications using SAP Generative AI Hub. Leverage powerful features like templating, grounding, data masking, and content filtering to build intelligent applications. The SAP Cloud SDK for AI simplifies the setup and interaction with SAP AI Core, allowing you to focus on delivering value through AI integration.

## Feature Matrix[​](#feature-matrix "Direct link to Feature Matrix")

Below you can find an overview of the currently available features and documentation.

**Legend:** ✅ - Generally Available, ❌ - Not Available, 📅 - Planned, ➖- Not Applicable

| Feature                            | Orchestration                                                                                        | Orchestration with LangChain                                            | OpenAI                                                                                  | OpenAI with LangChain                                            |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| **Chat Completion**                | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#quick-start)                              | ✅ [docs](/ai-sdk/docs/js/langchain/orchestration.md#chat-completion)   | ✅ [docs](/ai-sdk/docs/js/foundation-models/openai/chat-completion.md#making-requests)  | ✅ [docs](/ai-sdk/docs/js/langchain/openai.md#chat-completion)   |
| **Templates**                      | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#prompt-templating)                        | ❌                                                                      | ❌                                                                                      | ➖                                                               |
| **Content Moderation (Filtering)** | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#content-filtering)                        | ✅ \*                                                                   | ➖                                                                                      | ➖                                                               |
| **Data Masking**                   | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#data-masking)                             | ✅ \*                                                                   | ➖                                                                                      | ➖                                                               |
| **Grounding**                      | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#grounding)                                | ❌                                                                      | ❌                                                                                      | ➖                                                               |
| **Chat Memory / Message History**  | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#message-history)                          | ✅ \*                                                                   | ✅ [docs](/ai-sdk/docs/js/foundation-models/openai/chat-completion.md#message-history)  | ➖                                                               |
| **JSON Configuration**             | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#use-json-configuration-from-ai-launchpad) | ➖                                                                      | ➖                                                                                      | ➖                                                               |
| **Stream Chat Completion**         | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#streaming)                                | ✅ [docs](/ai-sdk/docs/js/langchain/orchestration.md#streaming)         | ✅ [docs](/ai-sdk/docs/js/foundation-models/openai/chat-completion.md#streaming)        | ✅ [docs](/ai-sdk/docs/js/langchain/openai.md#streaming)         |
| **Multi-modal Messages**           | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#image-recognition)                        | ✅ \*                                                                   | ❌                                                                                      | ➖                                                               |
| **Response Format**                | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#response-format)                          | ✅ [docs](/ai-sdk/docs/js/langchain/orchestration.md#structured-output) | ✅ [docs](/ai-sdk/docs/js/foundation-models/openai/chat-completion.md#response-format)  | ✅ [docs](/ai-sdk/docs/js/langchain/openai.md#structured-output) |
| **Translation Service**            | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#translation)                              | ❌                                                                      | ➖                                                                                      | ➖                                                               |
| **Chat Completion: Tool Call**     | ✅ [docs](/ai-sdk/docs/js/orchestration/chat-completion.md#function-calling)                         | ✅ \*                                                                   | ✅ [docs](/ai-sdk/docs/js/foundation-models/openai/chat-completion.md#function-calling) | ✅ \*                                                            |
| **Embedding**                      | ✅ [docs](/ai-sdk/docs/js/orchestration/embedding.md#quick-start)                                    | ❌                                                                      | ✅ [docs](/ai-sdk/docs/js/foundation-models/openai/embedding.md#making-requests)        | ✅ [docs](/ai-sdk/docs/js/langchain/openai.md#embedding)         |

note

\*: The LangChain clients conform to LangChain interface. Client options are a combination of LangChain options and original client configurations. Refer to the original client and LangChain documentation for more information. Additionally, refer to the [sample code](https://github.com/SAP/ai-sdk-js/tree/main/sample-code) in our official GitHub repository for examples.

## Prerequisites[​](#prerequisites "Direct link to Prerequisites")

To use the SAP Cloud SDK for AI in a JavaScript / TypeScript application, it is necessary to understand the technical prerequisites and required versions for common dependencies.

* A project using **Node.js v22+** with **native ESM** support.

Node.js Version Recommendations

Node.js v22 is supported but **approaching end-of-life (EOL).** ➡️ We strongly recommend **Node.js v24 (Active LTS)** for long-term support and security updates. Node.js v26 (Current) is also supported and tested.

CommonJS users

If your project is still using CommonJS, you can load this SDK with synchronous `require()`:

```
const { AzureOpenAiChatClient } = require('@sap-ai-sdk/foundation-models');
```

This relies on Node.js 22's built-in `require(ESM)` support, which is stable since v22.12.0.

* Access to an **SAP AI Core Service** instance. Refer to [enable the AI Core service in SAP BTP](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/initial-setup).
  <!-- -->
  * ⚠️ Note: To use generative AI models the `extended` or `sap-internal` service plan is required.

* Ensure either an [Orchestration](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/create-deployment-for-orchestration) or [OpenAI model](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/create-deployment-for-generative-ai-model-in-sap-ai-core) deployment is available.

  <!-- -->

  * Alternatively, you can create a deployment using the [SAP AI Launchpad](https://help.sap.com/docs/sap-ai-core/generative-ai-hub/activate-generative-ai-hub-for-sap-ai-launchpad?locale=en-US\&q=launchpad).
  * Once a deployment is complete, access the model via the `deploymentUrl`.

Refer to [Connecting to AI Core](/ai-sdk/docs/js/connecting-to-ai-core.md) section for **how to connect the SAP Cloud SDK for AI to AI Core**.

## Availability of Generative AI Models[​](#availability-of-generative-ai-models "Direct link to Availability of Generative AI Models")

For a detailed list of available models, refer to the SAP note [Availability of Generative AI Models](https://me.sap.com/notes/3437766).

### Deprecated Models[​](#deprecated-models "Direct link to Deprecated Models")

The following models are deprecated in SAP Cloud SDK for AI and should not be used. Replace them with the recommended alternatives. For retired models, refer to the **Recently Retired Models** table in the SAP note [Availability of Generative AI Models](https://me.sap.com/notes/3437766).

| Model Name                           | Replacement                                        |
| ------------------------------------ | -------------------------------------------------- |
| `text-embedding-ada-002`             | `text-embedding-3-small`, `text-embedding-3-large` |
| `gpt-4o-mini`                        | `gpt-5.6-terra`, `gpt-5.6-luna`                    |
| `gpt-4o`                             | `gpt-5.6-sol`, `gpt-5.6-terra`, `gpt-5.6-luna`     |
| `o1`                                 | `gpt-5.6-sol`                                      |
| `o3-mini`                            | `gpt-5.6-terra`                                    |
| `mistralai--mistral-small-instruct`  | `mistralai--mistral-small`                         |
| `amazon--nova-premier`               | `amazon--nova-lite`                                |
| `anthropic--claude-3-haiku`          | `anthropic--claude-4.5-haiku`                      |
| `anthropic--claude-4-sonnet`         | `anthropic--claude-4.5-sonnet`                     |
| `gpt-4.1`                            |                                                    |
| `gpt-4.1-mini`                       |                                                    |
| `gpt-4.1-nano`                       |                                                    |
| `o3`                                 | `gpt-5.6-sol`                                      |
| `o4-mini`                            | `gpt-5.6-terra`                                    |
| `mistralai--mistral-large-instruct`  | `mistralai--mistral-medium`                        |
| `gemini-2.5-flash`                   | `gemini-3.5-flash-lite`                            |
| `gemini-2.5-pro`                     | `gemini-3.5-flash`                                 |
| `mistralai--mistral-medium-instruct` | `mistralai--mistral-medium`                        |
| `cohere--command-a-reasoning`        |                                                    |
| `gemini-2.5-flash-lite`              | `gemini-3.5-flash-lite`                            |
| `sap-rpt-1-small`                    | `sap-rpt-1.6`                                      |
| `sap-rpt-1-large`                    | `sap-rpt-1.6-large`                                |
| `sap-rpt-1.5`                        | `sap-rpt-1.6`                                      |
| `sap-rpt-1.5-large`                  | `sap-rpt-1.6-large`                                |
| `gpt-5`                              |                                                    |
| `gpt-5-mini`                         |                                                    |
| `gpt-5-nano`                         |                                                    |

## Contribute, Support and Feedback[​](#contribute-support-and-feedback "Direct link to Contribute, Support and Feedback")

This project is open to feature requests/suggestions and bug reports via [GitHub issues](https://github.com/SAP/ai-sdk-js/issues). Contribution and feedback are encouraged and always welcome. For more information about how to contribute, the project structure, as well as additional contribution information, see our [Contribution Guidelines](https://github.com/SAP/ai-sdk-js/blob/main/CONTRIBUTING.md).

## Security / Disclosure[​](#security--disclosure "Direct link to Security / Disclosure")

If you find any bug that may be a security problem, please follow our instructions at [in our security policy](https://github.com/SAP/ai-sdk-js/security/policy) on how to report it. Please do not create GitHub issues for security-related doubts or problems.

## Code of Conduct[​](#code-of-conduct "Direct link to Code of Conduct")

We as members, contributors, and leaders pledge to make participation in our community a harassment-free experience for everyone. By participating in this project, you agree to abide by its [Code of Conduct](https://github.com/SAP/.github/blob/main/CODE_OF_CONDUCT.md) at all times.

## Licensing[​](#licensing "Direct link to Licensing")

Copyright 2024 SAP SE or an SAP affiliate company and ai-sdk-js contributors. Please see our [LICENSE](https://github.com/SAP/ai-sdk-js/blob/main/LICENSE) for copyright and license information. Detailed information including third-party components and their licensing/copyright information is available [via the REUSE tool](https://api.reuse.software/info/github.com/SAP/ai-sdk-js).
