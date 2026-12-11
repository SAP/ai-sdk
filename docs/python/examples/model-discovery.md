This page demonstrates how to list the foundation models your SAP AI Core tenant offers and manage their deployment lifecycle.

# Model Discovery and Deployment

## Listing Available Models[​](#listing-available-models "Direct link to Listing Available Models")

The proxy client exposes the available foundation models through `client.models`:

```
from gen_ai_hub.proxy import get_proxy_client



client = get_proxy_client("gen-ai-hub")



for model in client.models:

    print(model.model, "-", model.description)

    for version in model.versions:

        print(version.name, version.capabilities)
```

`client.models` lists the foundation models in the `foundation-models` scenario and caches them after the first call. Each entry is a `Model` exposing attributes such as `.model`, `.description`, and `.versions`, where every `ModelVersion` carries details like `.name`, `.capabilities`, and `.deprecated`.

## Deploying a Foundation Model[​](#deploying-a-foundation-model "Direct link to Deploying a Foundation Model")

A model in the list is not necessarily ready to call: it first needs a running deployment. Create one with the AI Core client, which reads the same credentials as the proxy client (see [Configuration](/ai-sdk/docs/python/overview.md#configuration)). It ships with the gen package; install it separately only when used standalone:

```
pip install sap-ai-sdk-core
```

```
from ai_core_sdk.ai_core_v2_client import AICoreV2Client

from ai_api_client_sdk.models.parameter_binding import ParameterBinding



core_client = AICoreV2Client.from_env()



configuration = core_client.configuration.create(

    name="gpt-4o-mini",

    scenario_id="foundation-models",

    executable_id="azure-openai",

    parameter_bindings=[

        ParameterBinding(key="modelName", value="gpt-4o-mini"),

        ParameterBinding(key="modelVersion", value="latest"),

    ],

    input_artifact_bindings=[],

)



deployment = core_client.deployment.create(configuration_id=configuration.id)

print(f"Deployment ID: {deployment.id}")
```

Deployments start asynchronously. Poll until it reaches the `RUNNING` status:

```
deployment = core_client.deployment.get(deployment_id=deployment.id)

print(f"Status: {deployment.status}")

print(f"URL: {deployment.deployment_url}")
```

Once `RUNNING`, the deployment appears in `client.deployments` and is ready to use with any of the [native or LangChain integrations](/ai-sdk/docs/python/examples/gen-ai-hub.md):

```
deployment = client.select_deployment(model_name="gpt-4o-mini")
```

info

`AICoreV2Client` covers the full AI Core lifecycle beyond model deployment, including artifacts, executions, scenarios, secrets, and Git repositories. See the [`sample-code/` directory](https://github.com/SAP/ai-sdk-python/tree/main/sample-code/sample_code/core.py) for more.
