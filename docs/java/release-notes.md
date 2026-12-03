# Release Notes

[![Maven Central Version](https://img.shields.io/maven-central/v/com.sap.ai.sdk/core?color=dark-green)](https://central.sonatype.com/search?smo=true\&namespace=com.sap.ai.sdk)

## Should I update?[​](#should-i-update "Direct link to Should I update?")

We highly recommend regularly updating to the latest SAP Cloud SDK for AI version. It will help you:

* Ensure access to the latest SAP Cloud SDK for AI features
* Keep up with the latest changes in SAP ecosystem
* Protect yourself from bugs and breaking changes in the future

## 2.1.0 - December 03, 2026[​](#210---december-03-2026 "Direct link to 2.1.0 - December 03, 2026")

[All Release Changes](https://github.com/SAP/ai-sdk-java/releases/tag/rel%2F2.1.0)

### 🔧 Compatibility Notes[​](#-compatibility-notes "Direct link to 🔧 Compatibility Notes")

* The SDK is verified to build against these minimum supported dependency versions: SAP Cloud SDK `5.28.0`, Jackson `2.18.0` (`jackson-annotations` `2.22`), Apache HttpComponents `5.4.2`, SLF4J `2.0.0`, Spring AI `2.0.0` (optional).
* \[Orchestration] Structured output with the Spring AI integration is now configured via Spring AI's `useProviderStructuredOutput()` on the `entity(...)` call. See the [migration guide](/ai-sdk/docs/java/migration-guide.md) for the v1 → v2 change.

### ✨ New Functionality[​](#-new-functionality "Direct link to ✨ New Functionality")

* \[Orchestration] Added new models `SAP_ABAP_2` and `QWEN_3_8_FLASH` to `OrchestrationAiModel`.

### 📈 Improvements[​](#-improvements "Direct link to 📈 Improvements")

* \[Core] Added `CoreApi.availableAiModels()` convenience methods to make model discovery more visible. Both the scenario ID (`"foundation-models"`) and resource group (`"default"`) are pre-filled by default. Use `availableAiModels(scenarioId, resourceGroup)` to specify custom values.
* \[Orchestration] Added `ResponseJsonSchema.fromString(String jsonSchema, String name)` to build a response schema from a raw JSON schema string.
* \[Orchestration] \[OpenAI] [`OrchestrationClientException.getHttpRequest()`](/ai-sdk/docs/java/orchestration/chat-completion.md#exception-and-error-handling) and [`OpenAiClientException.getHttpRequest()`](/ai-sdk/docs/java/foundation-models/openai/chat-completion.md#exception-and-error-handling) now return the request that caused the exception, if available. This is useful for debugging and logging purposes.

### 🐛 Fixed Issues[​](#-fixed-issues "Direct link to 🐛 Fixed Issues")

* \[Orchestration] Token usage reported in `ChatResponse` metadata now correctly accumulates across all internal tool-call rounds when using `OrchestrationChatModel`.
* \[Orchestration] `OrchestrationClient.executeRequest()` is now `protected` instead of `package-private`. It was `public` in v1.

## 2.0.0 - October 20, 2026[​](#200---october-20-2026 "Direct link to 2.0.0 - October 20, 2026")

[All Release Changes](https://github.com/SAP/ai-sdk-java/releases/tag/rel%2F2.0.0)

### 🔧 Compatibility Notes[​](#-compatibility-notes-1 "Direct link to 🔧 Compatibility Notes")

See the [migration guide](/ai-sdk/docs/java/migration-guide.md).

### ✨ New Functionality[​](#-new-functionality-1 "Direct link to ✨ New Functionality")

* \[Orchestration] Added new models `GPT_51`, `GPT_6_ASTRA`, `GPT_6_LUNA`, `GPT_61_SOL`, and `QWEN_3_8_MAX` to `OrchestrationModel`.
* \[OpenAI] Added new models `GPT_51`, `GPT_6_ASTRA`, `GPT_6_LUNA`, `GPT_61_SOL` to `OpenAiModel`.

## 2.0.0-M1 - September 25, 2026[​](#200-m1---september-25-2026 "Direct link to 2.0.0-M1 - September 25, 2026")

[All Release Changes](https://github.com/SAP/ai-sdk-java/releases/tag/rel%2F2.0.0-M1)

### 🔧 Compatibility Notes[​](#-compatibility-notes-2 "Direct link to 🔧 Compatibility Notes")

See the [migration guide](/ai-sdk/docs/java/migration-guide.md).

### ✨ New Functionality[​](#-new-functionality-2 "Direct link to ✨ New Functionality")

* \[Orchestration] Added `GEMINI_3_8_FLASH` and `GPT_51` to model list in `OrchestrationAiModel`.
* \[OpenAI] Added `GPT_51` to model list in `OpenAiModel`.
* \[Spring AI] Chat completion calls via the Spring AI integration now can have multiple module configs to support fallback modules as well.
