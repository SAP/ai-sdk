# TabPFN

important

This package is in **beta** and subject to breaking changes. Do not use it in production.

This package contains generated code, so updates may include breaking changes. We strongly recommend using the tilde (`~`) version range instead of the caret (`^`) to allow patch updates while preventing potentially breaking minor version changes.

The `@sap-ai-sdk/tabpfn` package provides a client to interact with [TabPFN](https://help.sap.com/docs/sap-ai-core/generative-ai/tabpfn?locale=en-US), a tabular foundation model from Prior Labs for classification and regression via in-context learning. You send labeled training rows and the rows to predict in a single request, and the model returns predictions without a separate training step.

## Installation[​](#installation "Direct link to Installation")

To add the package to your project, run the following command in your terminal:

```
npm install @sap-ai-sdk/tabpfn
```

## Usage[​](#usage "Direct link to Usage")

The [`TabpfnClient`](/ai-sdk/api/v2/classes/tabpfn_src.TabpfnClient.html) class provides two prediction methods:

* `predict()`: Accepts inline JSON tables or presigned CSV and Parquet URLs.
* `predictFiles()`: Uploads CSV or Parquet files as multipart form data.

### Client Initialization[​](#client-initialization "Direct link to Client Initialization")

Initialize a client using the `TabpfnClient` constructor with a model name.

```
import { TabpfnClient } from '@sap-ai-sdk/tabpfn';



const client = new TabpfnClient('tabpfn-3.5-plus');
```

Follow the instructions in the [Foundation Models documentation](/ai-sdk/docs/js/foundation-models.md#client-initialization) to specify a model version, use a model with an explicit deployment ID, select a specific resource group, or target a custom AI Core instance. For deployment details and request size limits, see the [SAP AI Core TabPFN-3.5 Plus documentation](https://help.sap.com/docs/sap-ai-core/generative-ai/tabpfn-3-5-plus?locale=en-US).

### Predict With Inline Data[​](#predict-with-inline-data "Direct link to Predict With Inline Data")

Use the `predict()` method to make predictions from inline JSON training and test data. Provide `X_train` and `X_test` in either column-oriented format (an object mapping column names to value arrays) or row-oriented format (a 2D array of rows). Provide `y_train` as either a single-column object or a flat array with one target value per training row.

```
const response = await client.predict({

  task_config: {

    task: 'classification',

    predict_params: { output_type: 'probas' }

  },

  X_train: {

    age: [42, 51, 29, 37, 33],

    tenure: [3, 9, 1, 5, 2]

  },

  y_train: { churn: [0, 1, 0, 0, 1] },

  X_test: { age: [37], tenure: [5] }

});
```

### Predict With Files[​](#predict-with-files "Direct link to Predict With Files")

Use the `predictFiles()` method to upload CSV or Parquet dataset files as multipart form data. Pass a [`PredictMultipart` object](/ai-sdk/api/v2/interfaces/tabpfn_src.PredictMultipart.html) with `x_train`, `y_train`, and `x_test` as `Blob` or `File` instances and `request` as a typed [`PredictRequestPart` object](/ai-sdk/api/v2/types/tabpfn_src.PredictRequestPart.html).

Set the MIME type to `text/csv` for CSV files (which must include a header row) and `application/vnd.apache.parquet` for Parquet files. Filenames are optional.

```
import { TabpfnClient } from '@sap-ai-sdk/tabpfn';

import { openAsBlob } from 'node:fs';



const client = new TabpfnClient('tabpfn-3.5-plus');

const parquetType = { type: 'application/vnd.apache.parquet' };



const [x_train, y_train, x_test] = await Promise.all([

  openAsBlob('path/to/x_train.parquet', parquetType),

  openAsBlob('path/to/y_train.parquet', parquetType),

  openAsBlob('path/to/x_test.parquet', parquetType)

]);



const response = await client.predictFiles({

  x_train,

  y_train,

  x_test,

  request: {

    task_config: {

      task: 'classification',

      predict_params: { output_type: 'probas' }

    }

  }

});
```

### Predict With Presigned URLs[​](#predict-with-presigned-urls "Direct link to Predict With Presigned URLs")

When your deployment allows access to your object store host, you can pass presigned `GET` URLs of CSV or Parquet files for `X_train`, `y_train`, or `X_test` in the `predict()` method:

```
const response = await client.predict({

  task_config: {

    task: 'classification',

    predict_params: { output_type: 'probas' }

  },

  X_train: {

    url: 'https://example.com/bucket/x_train.parquet?signature=YOUR_SIGNATURE'

  },

  y_train: {

    url: 'https://example.com/bucket/y_train.parquet?signature=YOUR_SIGNATURE'

  },

  X_test: {

    url: 'https://example.com/bucket/x_test.parquet?signature=YOUR_SIGNATURE'

  }

});
```

You can also combine URL-referenced training data with inline column-oriented `X_test` values, provided that `X_test` uses the column names of the stored tables.

### Tasks and Output Types[​](#tasks-and-output-types "Direct link to Tasks and Output Types")

Both `predict()` and `predictFiles()` accept the same [`TaskConfig`](/ai-sdk/api/v2/types/tabpfn_src.TaskConfig.html) structure in `task_config` for classification and regression tasks.

* **Classification** (`task: 'classification'`): returns class probabilities (`'probas'`) by default, or discrete labels (`'preds'`) and top predictions (`'top_k'`). See [`ClassifierPredictParams`](/ai-sdk/api/v2/types/tabpfn_src.ClassifierPredictParams.html) for all output options.
* **Regression** (`task: 'regression'`): returns the predicted `'mean'` by default, or other summary statistics, quantiles, and distributions. See [`RegressorPredictParams`](/ai-sdk/api/v2/types/tabpfn_src.RegressorPredictParams.html) for all output options.

The following regression example uses row-oriented 2D arrays and requests specific quantiles:

```
const response = await client.predict({

  task_config: {

    task: 'regression',

    predict_params: {

      output_type: 'quantiles',

      quantiles: [0.1, 0.5, 0.9]

    }

  },

  X_train: [

    [5.0, 2.0],

    [2.0, 1.5],

    [3.2, 0.7],

    [0.8, 2.8]

  ],

  y_train: [1.0, 1.8, 1.6, 1.8],

  X_test: [

    [1.5, 1.9],

    [2.4, 0.8]

  ]

});
```

### Response Structure[​](#response-structure "Direct link to Response Structure")

Both `predict()` and `predictFiles()` return a [`PredictResponse` object](/ai-sdk/api/v2/types/tabpfn_src.PredictResponse.html) containing `prediction`, task-specific `metadata` ([`ClassifierMetadata`](/ai-sdk/api/v2/types/tabpfn_src.ClassifierMetadata.html) or [`RegressorMetadata`](/ai-sdk/api/v2/types/tabpfn_src.RegressorMetadata.html)), and pre-preprocessing `usage` counts ([`InputUsage`](/ai-sdk/api/v2/types/tabpfn_src.InputUsage.html)). Use `usage` rather than `metadata` for metering, because preprocessing can add or remove columns.

## Advanced Usage[​](#advanced-usage "Direct link to Advanced Usage")

The TabPFN client supports model tuning options and custom HTTP request configurations for specialized use cases.

### Model Configuration[​](#model-configuration "Direct link to Model Configuration")

Pass model settings via `task_config.tabpfn_config` ([`ClassifierTabPFNConfig`](/ai-sdk/api/v2/types/tabpfn_src.ClassifierTabPFNConfig.html) or [`RegressorTabPFNConfig`](/ai-sdk/api/v2/types/tabpfn_src.RegressorTabPFNConfig.html)) and request-level options such as `tabpfn_systems` on [`PredictRequest`](/ai-sdk/api/v2/types/tabpfn_src.PredictRequest.html) or [`PredictRequestPart`](/ai-sdk/api/v2/types/tabpfn_src.PredictRequestPart.html).

The following example configures categorical string features, ensemble size, deterministic seeding, and memory saving mode:

```
const response = await client.predict({

  task_config: {

    task: 'classification',

    predict_params: { output_type: 'probas' },

    tabpfn_config: {

      categorical_features_indices: [0],

      n_estimators: 4,

      random_state: 42,

      memory_saving_mode: true

    }

  },

  X_train: {

    product: ['Laptop', 'Office Chair', 'Keyboard', 'Standing Desk'],

    price: [999.99, 142.99, 89.99, 450.0]

  },

  y_train: { salesgroup: ['Tech', 'Home', 'Tech', 'Home'] },

  X_test: {

    product: ['Wireless Headphones', 'Bookshelf'],

    price: [199.99, 320.0]

  }

});
```

### Custom Request Options[​](#custom-request-options "Direct link to Custom Request Options")

Pass an optional [`TabpfnRequestOptions` object](/ai-sdk/api/v2/types/tabpfn_src.TabpfnRequestOptions.html) as the second argument to `predict()` or `predictFiles()` to configure HTTP options such as custom headers, timeout, or middleware:

```
const response = await client.predict(predictionData, {

  headers: {

    'x-custom-header': 'value'

  },

  timeout: 30000

});
```

## Resilience[​](#resilience "Direct link to Resilience")

Use the `resilience()` function from `@sap-cloud-sdk/resilience` to add resilience to requests. By default, it enables a circuit breaker and a 10-second timeout.

```
import { resilience } from '@sap-cloud-sdk/resilience';



const response = await client.predict(predictionData, {

  middleware: resilience()

});
```

tip

The `resilience()` function returns an array of middleware. You can pass it directly to `middleware` or combine it with other middleware: `[...resilience(), myMiddleware]`.

Customize the resilience behavior by passing options:

```
import { resilience } from '@sap-cloud-sdk/resilience';



const response = await client.predict(predictionData, {

  middleware: resilience({

    timeout: 30000, // 30 seconds; true for default 10s, false to disable

    circuitBreaker: true, // true by default, false to disable

    retry: 1 // false by default; true for 3 retries, or pass a number

  })

});
```

For advanced resilience patterns, refer to the [SAP Cloud SDK documentation on resilience](https://sap.github.io/cloud-sdk/docs/js/guides/resilience).
