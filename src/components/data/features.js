const baseUrl = '/ai-sdk/docs';

/* oxlint-disable no-unused-vars */
const YES = ':white_check_mark:';
const NO = ':x:';
const PLANNED = ':date:';
const DEPRECATED = ':warning:';
const WIP = ':wrench:';
const FEATURE_REQUEST =
  '[Request this feature](https://github.com/SAP/ai-sdk/issues/new?assignees=&labels=feature+request&template=feature_request.md&title=)';
/* oxlint-enable no-unused-vars */

/**
 * Global SDK feature list.
 */
export const features = [
  {
    name: 'Orchestration: [Chat Completion](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/chat?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/orchestration/chat-completion)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/chat-completion)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/orchestration-service2)`
    }
  },
  {
    name: 'Orchestration: [Harmonized API](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/harmonized-api?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/orchestration/chat-completion#harmonized-api)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/chat-completion#harmonized-api)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/orchestration-service2)`
    }
  },
  {
    name: 'Orchestration: [Templating](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/templating?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/orchestration/chat-completion#templating)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/chat-completion#templating)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/orchestration-service2)`
    }
  },
  {
    name: 'Orchestration: [Input Image Support](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/templating?locale=en-US#input-image-support)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/orchestration/chat-completion#using-images)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/chat-completion#image-recognition)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/orchestration-service2#using-images-as-input)`
    }
  },
  {
    name: 'Orchestration: [Streaming](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/streaming?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/orchestration/chat-completion#streaming)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/chat-completion#streaming)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/orchestration-service2#streaming)`
    }
  },
  {
    name: 'Orchestration: [Input Filter](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/input-filtering?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/orchestration/chat-completion#filtering)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/chat-completion#content-filtering)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/orchestration-service2#content-filtering)`
    }
  },
  {
    name: 'Orchestration: [Output Filter](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/output-filtering?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/orchestration/chat-completion#filtering)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/chat-completion#content-filtering)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/orchestration-service2#content-filtering)`
    }
  },
  {
    name: 'Orchestration: [Data Masking](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/data-masking?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/orchestration/chat-completion#masking)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/chat-completion#data-masking)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/orchestration-service2#data-masking)`
    }
  },
  {
    name: 'Orchestration: [Grounding](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/grounding?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/orchestration/chat-completion#grounding)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/chat-completion#grounding)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/document-grounding)`
    }
  },
  {
    name: 'Orchestration: [Prompt Registry](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/prompt-registry?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/ai-core/prompt-registry)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/chat-completion#prompt-registry)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/prompt-registry)`
    }
  },
  {
    name: 'Orchestration: [Embedding](https://help.sap.com/docs/sap-ai-core/generative-ai/embeddings?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/orchestration/embedding)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/orchestration/embedding)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/orchestration-service2#embeddings)`
    }
  },
  {
    name: '[AI Core API](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/about-ai-api?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/ai-core/ai-core-deployment)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/ai-core/ai-api)`
    },
    python: {
      status: YES,
      docsLink: `[docs](https://pypi.org/project/sap-ai-sdk-core/)`
    }
  },
  {
    name: '[Document Grounding API](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/grounding?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/ai-core/document-grounding)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/ai-core/document-grounding)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/document-grounding)`
    }
  },
  {
    name: '[Prompt Registry API](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/prompt-registry?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/ai-core/prompt-registry)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/ai-core/prompt-registry)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/prompt-registry)`
    }
  },
  {
    name: '[LLM Batch Service API](https://help.sap.com/docs/sap-ai-core/generative-ai/batch-consumption?locale=en-US)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/ai-core/batch)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/ai-core/batch)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/batch-service)`
    }
  },
  {
    name: 'Framework Integration: LangChain/Spring AI for Orchestration',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/spring-ai/orchestration)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/langchain/orchestration)`
    },
    python: {
      status: NO
    }
  },
  {
    name: 'Framework Integration: LangChain/Spring AI for Foundation Model (OpenAI)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/spring-ai/openai)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/langchain/openai)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#harmonized-model-initialization)`
    }
  },
  {
    name: 'Framework Integration: LangChain/Spring AI for Foundation Models (Amazon)',
    java: {
      status: NO
    },
    js: {
      status: NO
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#amazon-2)`
    }
  },
  {
    name: 'Framework Integration: LangChain/Spring AI for Foundation Models (Google GenAI)',
    java: {
      status: NO
    },
    js: {
      status: NO
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#google-genai-2)`
    }
  },
  {
    name: 'Foundation Model: OpenAI Chat Completion',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/foundation-models/openai/chat-completion)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/foundation-models/openai/chat-completion)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#openai)`
    }
  },
  {
    name: 'Foundation Model: OpenAI Streaming',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/foundation-models/openai/chat-completion#stream-chat-completion)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/foundation-models/openai/chat-completion#streaming)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/streaming#openai)`
    }
  },
  {
    name: 'Foundation Model: OpenAI Embedding',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/foundation-models/openai/embedding)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/foundation-models/openai/embedding)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#openai-1)`
    }
  },
  {
    name: 'Foundation Model: Amazon Chat Completion',
    java: {
      status: NO
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/anthropic/anthropic#messages) (Anthropic only)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#amazon)`
    }
  },
  {
    name: 'Foundation Model: Amazon Streaming',
    java: {
      status: NO
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/anthropic/anthropic#streaming) (Anthropic only)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/streaming#anthropic-via-amazon)`
    }
  },
  {
    name: 'Foundation Model: Amazon Embedding',
    java: {
      status: NO
    },
    js: {
      status: NO
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#amazon-1)`
    }
  },
  {
    name: 'Foundation Model: Google GenAI Chat Completion',
    java: {
      status: NO
    },
    js: {
      status: NO
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#google-genai)`
    }
  },
  {
    name: 'Foundation Model: Google GenAI Streaming',
    java: {
      status: NO
    },
    js: {
      status: NO
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#google-genai)`
    }
  },
  {
    name: 'Foundation Model: Google GenAI Embedding',
    java: {
      status: NO
    },
    js: {
      status: NO
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#google-genai-1)`
    }
  },
  {
    name: '[SAP RPT](https://www.sap.com/products/artificial-intelligence/sap-rpt.html)',
    java: {
      status: YES,
      docsLink: `[docs](${baseUrl}/java/foundation-models/sap-rpt/table-completion)`
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/tabular-ai/rpt)`
    },
    python: {
      status: YES,
      docsLink: `[docs](${baseUrl}/python/examples/gen-ai-hub#sap-rpt-models)`
    }
  },
  {
    name: '[TabPFN](https://help.sap.com/docs/sap-ai-core/generative-ai/tabpfn?locale=en-US)',
    java: {
      status: NO
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/tabular-ai/tabpfn)`
    },
    python: {
      status: NO
    }
  },
  {
    name: 'Context Registry',
    java: {
      status: NO
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/tabular-ai/context-registry)`
    },
    python: {
      status: NO
    }
  },
  {
    name: '[Tabular Orchestration](https://help.sap.com/docs/sap-ai-core/generative-ai/consume-tabular-orchestration)',
    java: {
      status: NO
    },
    js: {
      status: YES,
      docsLink: `[docs](${baseUrl}/js/tabular-ai/tabular-orchestration)`
    },
    python: {
      status: NO
    }
  }
];
