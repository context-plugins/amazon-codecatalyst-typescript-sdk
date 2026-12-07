# Reference

> Source: [AmazonCodecatalystClient](src/client.ts)

## AccessTokens

> Source: [AccessTokens](src/resources/access-tokens.ts)

<details>
<summary><code>createAccessToken(request?: AccessTokens.CreateAccessTokenRequest, options?: RequestOptions): ApiPromise&lt;CreateAccessTokenResponse, AccessTokens.CreateAccessTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a personal access token (PAT) for the current user. A personal access token (PAT) is similar to a password. It is associated with your user identity for use across all spaces and projects in Amazon CodeCatalyst. You use PATs to access CodeCatalyst from resources that include integrated development environments (IDEs) and Git-based source repositories. PATs represent you in Amazon CodeCatalyst and you can manage them in your user settings.For more information, see Managing personal access tokens in Amazon CodeCatalyst.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessTokens.createAccessToken();
  // TODO: Handle 'response' of type CreateAccessTokenResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessTokens.CreateAccessTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessTokens.createAccessToken().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAccessTokenResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1AccessTokensRequest](src/models/v1-access-tokens-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessTokens.createAccessToken(request)`

- **OnSuccess**: <code>[CreateAccessTokenResponse](src/models/create-access-token-response.ts)</code>
- **OnError**: throws <code>[AccessTokens.CreateAccessTokenError](src/resources/access-tokens.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessTokens.createAccessToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAccessTokenResponse, AccessTokens.CreateAccessTokenError&gt;</code>, with `result.value` of type <code>[CreateAccessTokenResponse](src/models/create-access-token-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccessToken(request: AccessTokens.DeleteAccessTokenRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AccessTokens.DeleteAccessTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified personal access token (PAT). A personal access token can only be deleted by the user who created it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessTokens.deleteAccessToken({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AccessTokens.DeleteAccessTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessTokens.deleteAccessToken({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the personal access token to delete. You can find the IDs of all PATs associated with your Amazon Web Services Builder ID in a space by calling ListAccessTokens. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessTokens.deleteAccessToken(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AccessTokens.DeleteAccessTokenError](src/resources/access-tokens.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessTokens.deleteAccessToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AccessTokens.DeleteAccessTokenError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccessTokens(request?: AccessTokens.ListAccessTokensRequest, options?: RequestOptions): ApiPromise&lt;ListAccessTokensResponse, AccessTokens.ListAccessTokensError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all personal access tokens (PATs) associated with the user who calls the API. You can only list PATs associated with your Amazon Web Services Builder ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessTokens.listAccessTokens();
  // TODO: Handle 'response' of type ListAccessTokensResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessTokens.ListAccessTokensError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessTokens.listAccessTokens().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccessTokensResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1AccessTokensRequestListAccessTokens](src/models/v1-access-tokens-request-list-access-tokens.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessTokens.listAccessTokens(request)`

- **OnSuccess**: <code>[ListAccessTokensResponse](src/models/list-access-tokens-response.ts)</code>
- **OnError**: throws <code>[AccessTokens.ListAccessTokensError](src/resources/access-tokens.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessTokens.listAccessTokens(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccessTokensResponse, AccessTokens.ListAccessTokensError&gt;</code>, with `result.value` of type <code>[ListAccessTokensResponse](src/models/list-access-tokens-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Devenvironments

> Source: [Devenvironments](src/resources/devenvironments.ts)

<details>
<summary><code>createDevEnvironment(request: Devenvironments.CreateDevEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;CreateDevEnvironmentResponse, Devenvironments.CreateDevEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Dev Environment in Amazon CodeCatalyst, a cloud-based development environment that you can use to quickly work on the code stored in the source repositories of your project. When created in the Amazon CodeCatalyst console, by default a Dev Environment is configured to have a 2 core processor, 4GB of RAM, and 16GB of persistent storage. None of these defaults apply to a Dev Environment created programmatically.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devenvironments.createDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
  });
  // TODO: Handle 'response' of type CreateDevEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Devenvironments.CreateDevEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devenvironments
  .createDevEnvironment({ spaceName: "some example string", projectName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDevEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>body?</code> | <code>[V1SpacesProjectsDevEnvironmentsRequest](src/models/v1-spaces-projects-dev-environments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devenvironments.createDevEnvironment(request)`

- **OnSuccess**: <code>[CreateDevEnvironmentResponse](src/models/create-dev-environment-response.ts)</code>
- **OnError**: throws <code>[Devenvironments.CreateDevEnvironmentError](src/resources/devenvironments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devenvironments.createDevEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDevEnvironmentResponse, Devenvironments.CreateDevEnvironmentError&gt;</code>, with `result.value` of type <code>[CreateDevEnvironmentResponse](src/models/create-dev-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDevEnvironment(request: Devenvironments.DeleteDevEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;DeleteDevEnvironmentResponse, Devenvironments.DeleteDevEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Dev Environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devenvironments.deleteDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type DeleteDevEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Devenvironments.DeleteDevEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devenvironments
  .deleteDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDevEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment you want to delete. To retrieve a list of Dev Environment IDs, use ListDevEnvironments. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devenvironments.deleteDevEnvironment(request)`

- **OnSuccess**: <code>[DeleteDevEnvironmentResponse](src/models/delete-dev-environment-response.ts)</code>
- **OnError**: throws <code>[Devenvironments.DeleteDevEnvironmentError](src/resources/devenvironments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devenvironments.deleteDevEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDevEnvironmentResponse, Devenvironments.DeleteDevEnvironmentError&gt;</code>, with `result.value` of type <code>[DeleteDevEnvironmentResponse](src/models/delete-dev-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDevEnvironment(request: Devenvironments.GetDevEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;GetDevEnvironmentResponse, Devenvironments.GetDevEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a Dev Environment for a source repository in a project. Dev Environments are specific to the user who creates them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devenvironments.getDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type GetDevEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Devenvironments.GetDevEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devenvironments
  .getDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDevEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment for which you want to view information. To retrieve a list of Dev Environment IDs, use ListDevEnvironments. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devenvironments.getDevEnvironment(request)`

- **OnSuccess**: <code>[GetDevEnvironmentResponse](src/models/get-dev-environment-response.ts)</code>
- **OnError**: throws <code>[Devenvironments.GetDevEnvironmentError](src/resources/devenvironments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devenvironments.getDevEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDevEnvironmentResponse, Devenvironments.GetDevEnvironmentError&gt;</code>, with `result.value` of type <code>[GetDevEnvironmentResponse](src/models/get-dev-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDevEnvironments(request: Devenvironments.ListDevEnvironmentsRequest, options?: RequestOptions): ApiPromise&lt;ListDevEnvironmentsResponse, Devenvironments.ListDevEnvironmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of Dev Environments in a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devenvironments.listDevEnvironments({ spaceName: "some example string" });
  // TODO: Handle 'response' of type ListDevEnvironmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Devenvironments.ListDevEnvironmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devenvironments
  .listDevEnvironments({ spaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDevEnvironmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>body?</code> | <code>[V1SpacesDevEnvironmentsRequest](src/models/v1-spaces-dev-environments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devenvironments.listDevEnvironments(request)`

- **OnSuccess**: <code>[ListDevEnvironmentsResponse](src/models/list-dev-environments-response.ts)</code>
- **OnError**: throws <code>[Devenvironments.ListDevEnvironmentsError](src/resources/devenvironments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devenvironments.listDevEnvironments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDevEnvironmentsResponse, Devenvironments.ListDevEnvironmentsError&gt;</code>, with `result.value` of type <code>[ListDevEnvironmentsResponse](src/models/list-dev-environments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDevEnvironment(request: Devenvironments.UpdateDevEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;UpdateDevEnvironmentResponse, Devenvironments.UpdateDevEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes one or more values for a Dev Environment. Updating certain values of the Dev Environment will cause a restart.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devenvironments.updateDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDevEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Devenvironments.UpdateDevEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devenvironments
  .updateDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDevEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment. |
| <code>body?</code> | <code>[V1SpacesProjectsDevEnvironmentsIdRequest](src/models/v1-spaces-projects-dev-environments-id-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devenvironments.updateDevEnvironment(request)`

- **OnSuccess**: <code>[UpdateDevEnvironmentResponse](src/models/update-dev-environment-response.ts)</code>
- **OnError**: throws <code>[Devenvironments.UpdateDevEnvironmentError](src/resources/devenvironments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devenvironments.updateDevEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDevEnvironmentResponse, Devenvironments.UpdateDevEnvironmentError&gt;</code>, with `result.value` of type <code>[UpdateDevEnvironmentResponse](src/models/update-dev-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>getWorkflow(request: Operations.GetWorkflowRequest, options?: RequestOptions): ApiPromise&lt;GetWorkflowResponse, Operations.GetWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getWorkflow({
    spaceName: "some example string",
    id: "some example string",
    projectName: "some example string",
  });
  // TODO: Handle 'response' of type GetWorkflowResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getWorkflow({
    spaceName: "some example string",
    id: "some example string",
    projectName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWorkflowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>id</code> | <code>string</code> | The ID of the workflow. To rerieve a list of workflow IDs, use ListWorkflows. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getWorkflow(request)`

- **OnSuccess**: <code>[GetWorkflowResponse](src/models/get-workflow-response.ts)</code>
- **OnError**: throws <code>[Operations.GetWorkflowError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWorkflowResponse, Operations.GetWorkflowError&gt;</code>, with `result.value` of type <code>[GetWorkflowResponse](src/models/get-workflow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkflows(request: Operations.ListWorkflowsRequest, options?: RequestOptions): ApiPromise&lt;ListWorkflowsResponse, Operations.ListWorkflowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of workflows in a specified project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listWorkflows({
    spaceName: "some example string",
    projectName: "some example string",
  });
  // TODO: Handle 'response' of type ListWorkflowsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListWorkflowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listWorkflows({ spaceName: "some example string", projectName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkflowsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>nextToken?</code> | <code>string</code> | A token returned from a call to this API to indicate the next batch of results to return, if any. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to show in a single call to this API. If the number of results is larger than the number you specified, the response will include a NextToken element, which you can use to obtain additional results. |
| <code>body?</code> | <code>[V1SpacesProjectsWorkflowsRequest](src/models/v1-spaces-projects-workflows-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listWorkflows(request)`

- **OnSuccess**: <code>[ListWorkflowsResponse](src/models/list-workflows-response.ts)</code>
- **OnError**: throws <code>[Operations.ListWorkflowsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listWorkflows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkflowsResponse, Operations.ListWorkflowsError&gt;</code>, with `result.value` of type <code>[ListWorkflowsResponse](src/models/list-workflows-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Session

> Source: [Session](src/resources/session.ts)

<details>
<summary><code>listDevEnvironmentSessions(request: Session.ListDevEnvironmentSessionsRequest, options?: RequestOptions): ApiPromise&lt;ListDevEnvironmentSessionsResponse, Session.ListDevEnvironmentSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of active sessions for a Dev Environment in a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.session.listDevEnvironmentSessions({
    spaceName: "some example string",
    projectName: "some example string",
    devEnvironmentId: "some example string",
  });
  // TODO: Handle 'response' of type ListDevEnvironmentSessionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Session.ListDevEnvironmentSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.session
  .listDevEnvironmentSessions({
    spaceName: "some example string",
    projectName: "some example string",
    devEnvironmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDevEnvironmentSessionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>devEnvironmentId</code> | <code>string</code> | The system-generated unique ID of the Dev Environment. |
| <code>body?</code> | <code>[V1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequest](src/models/v1-spaces-projects-dev-environments-dev-environment-id-sessions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.session.listDevEnvironmentSessions(request)`

- **OnSuccess**: <code>[ListDevEnvironmentSessionsResponse](src/models/list-dev-environment-sessions-response.ts)</code>
- **OnError**: throws <code>[Session.ListDevEnvironmentSessionsError](src/resources/session.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.session.listDevEnvironmentSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDevEnvironmentSessionsResponse, Session.ListDevEnvironmentSessionsError&gt;</code>, with `result.value` of type <code>[ListDevEnvironmentSessionsResponse](src/models/list-dev-environment-sessions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDevEnvironmentSession(request: Session.StartDevEnvironmentSessionRequest, options?: RequestOptions): ApiPromise&lt;StartDevEnvironmentSessionResponse, Session.StartDevEnvironmentSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a session for a specified Dev Environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.session.startDevEnvironmentSession({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type StartDevEnvironmentSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Session.StartDevEnvironmentSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.session
  .startDevEnvironmentSession({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDevEnvironmentSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment. |
| <code>body?</code> | <code>[V1SpacesProjectsDevEnvironmentsIdSessionRequest](src/models/v1-spaces-projects-dev-environments-id-session-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.session.startDevEnvironmentSession(request)`

- **OnSuccess**: <code>[StartDevEnvironmentSessionResponse](src/models/start-dev-environment-session-response.ts)</code>
- **OnError**: throws <code>[Session.StartDevEnvironmentSessionError](src/resources/session.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.session.startDevEnvironmentSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDevEnvironmentSessionResponse, Session.StartDevEnvironmentSessionError&gt;</code>, with `result.value` of type <code>[StartDevEnvironmentSessionResponse](src/models/start-dev-environment-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopDevEnvironmentSession(request: Session.StopDevEnvironmentSessionRequest, options?: RequestOptions): ApiPromise&lt;StopDevEnvironmentSessionResponse, Session.StopDevEnvironmentSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a session for a specified Dev Environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.session.stopDevEnvironmentSession({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
    sessionId: "some example string",
  });
  // TODO: Handle 'response' of type StopDevEnvironmentSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Session.StopDevEnvironmentSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.session
  .stopDevEnvironmentSession({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
    sessionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopDevEnvironmentSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment. To obtain this ID, use ListDevEnvironments. |
| <code>sessionId</code> | <code>string</code> | The system-generated unique ID of the Dev Environment session. This ID is returned by StartDevEnvironmentSession. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.session.stopDevEnvironmentSession(request)`

- **OnSuccess**: <code>[StopDevEnvironmentSessionResponse](src/models/stop-dev-environment-session-response.ts)</code>
- **OnError**: throws <code>[Session.StopDevEnvironmentSessionError](src/resources/session.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.session.stopDevEnvironmentSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopDevEnvironmentSessionResponse, Session.StopDevEnvironmentSessionError&gt;</code>, with `result.value` of type <code>[StopDevEnvironmentSessionResponse](src/models/stop-dev-environment-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifySession(options?: RequestOptions): ApiPromise&lt;VerifySessionResponse, Session.VerifySessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verifies whether the calling user has a valid Amazon CodeCatalyst login and session. If successful, this returns the ID of the user in Amazon CodeCatalyst.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.session.verifySession();
  // TODO: Handle 'response' of type VerifySessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Session.VerifySessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.session.verifySession().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type VerifySessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.session.verifySession()`

- **OnSuccess**: <code>[VerifySessionResponse](src/models/verify-session-response.ts)</code>
- **OnError**: throws <code>[Session.VerifySessionError](src/resources/session.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.session.verifySession().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;VerifySessionResponse, Session.VerifySessionError&gt;</code>, with `result.value` of type <code>[VerifySessionResponse](src/models/verify-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Spaces

> Source: [Spaces](src/resources/spaces.ts)

<details>
<summary><code>createDevEnvironment2(request: Spaces.CreateDevEnvironment2Request, options?: RequestOptions): ApiPromise&lt;CreateDevEnvironmentResponse, Spaces.CreateDevEnvironment2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Dev Environment in Amazon CodeCatalyst, a cloud-based development environment that you can use to quickly work on the code stored in the source repositories of your project. When created in the Amazon CodeCatalyst console, by default a Dev Environment is configured to have a 2 core processor, 4GB of RAM, and 16GB of persistent storage. None of these defaults apply to a Dev Environment created programmatically.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.createDevEnvironment2({
    spaceName: "some example string",
    projectName: "some example string",
  });
  // TODO: Handle 'response' of type CreateDevEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.CreateDevEnvironment2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .createDevEnvironment2({ spaceName: "some example string", projectName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDevEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>body?</code> | <code>[V1SpacesProjectsDevEnvironmentsRequest](src/models/v1-spaces-projects-dev-environments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.createDevEnvironment2(request)`

- **OnSuccess**: <code>[CreateDevEnvironmentResponse](src/models/create-dev-environment-response.ts)</code>
- **OnError**: throws <code>[Spaces.CreateDevEnvironment2Error](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.createDevEnvironment2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDevEnvironmentResponse, Spaces.CreateDevEnvironment2Error&gt;</code>, with `result.value` of type <code>[CreateDevEnvironmentResponse](src/models/create-dev-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createProject(request: Spaces.CreateProjectRequest, options?: RequestOptions): ApiPromise&lt;CreateProjectResponse, Spaces.CreateProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a project in a specified space.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.createProject({ spaceName: "some example string" });
  // TODO: Handle 'response' of type CreateProjectResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.CreateProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces.createProject({ spaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProjectResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>body?</code> | <code>[V1SpacesProjectsRequest](src/models/v1-spaces-projects-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.createProject(request)`

- **OnSuccess**: <code>[CreateProjectResponse](src/models/create-project-response.ts)</code>
- **OnError**: throws <code>[Spaces.CreateProjectError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.createProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProjectResponse, Spaces.CreateProjectError&gt;</code>, with `result.value` of type <code>[CreateProjectResponse](src/models/create-project-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSourceRepository(request: Spaces.CreateSourceRepositoryRequest, options?: RequestOptions): ApiPromise&lt;CreateSourceRepositoryResponse, Spaces.CreateSourceRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an empty Git-based source repository in a specified project. The repository is created with an initial empty commit with a default branch named main.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.createSourceRepository({
    spaceName: "some example string",
    projectName: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type CreateSourceRepositoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.CreateSourceRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .createSourceRepository({
    spaceName: "some example string",
    projectName: "some example string",
    name: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSourceRepositoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>name</code> | <code>string</code> | The name of the source repository. For more information about name requirements, see Quotas for source repositories. |
| <code>body?</code> | <code>[V1SpacesProjectsSourceRepositoriesNameRequest](src/models/v1-spaces-projects-source-repositories-name-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.createSourceRepository(request)`

- **OnSuccess**: <code>[CreateSourceRepositoryResponse](src/models/create-source-repository-response.ts)</code>
- **OnError**: throws <code>[Spaces.CreateSourceRepositoryError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.createSourceRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSourceRepositoryResponse, Spaces.CreateSourceRepositoryError&gt;</code>, with `result.value` of type <code>[CreateSourceRepositoryResponse](src/models/create-source-repository-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSourceRepositoryBranch(request: Spaces.CreateSourceRepositoryBranchRequest, options?: RequestOptions): ApiPromise&lt;CreateSourceRepositoryBranchResponse, Spaces.CreateSourceRepositoryBranchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a branch in a specified source repository in Amazon CodeCatalyst. This API only creates a branch in a source repository hosted in Amazon CodeCatalyst. You cannot use this API to create a branch in a linked repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.createSourceRepositoryBranch({
    spaceName: "some example string",
    projectName: "some example string",
    sourceRepositoryName: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type CreateSourceRepositoryBranchResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.CreateSourceRepositoryBranchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .createSourceRepositoryBranch({
    spaceName: "some example string",
    projectName: "some example string",
    sourceRepositoryName: "some example string",
    name: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSourceRepositoryBranchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>sourceRepositoryName</code> | <code>string</code> | The name of the repository where you want to create a branch. |
| <code>name</code> | <code>string</code> | The name for the branch you're creating. |
| <code>body?</code> | <code>[V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequest](src/models/v1-spaces-projects-source-repositories-source-repository-name-branches-name-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.createSourceRepositoryBranch(request)`

- **OnSuccess**: <code>[CreateSourceRepositoryBranchResponse](src/models/create-source-repository-branch-response.ts)</code>
- **OnError**: throws <code>[Spaces.CreateSourceRepositoryBranchError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.createSourceRepositoryBranch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSourceRepositoryBranchResponse, Spaces.CreateSourceRepositoryBranchError&gt;</code>, with `result.value` of type <code>[CreateSourceRepositoryBranchResponse](src/models/create-source-repository-branch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDevEnvironment2(request: Spaces.DeleteDevEnvironment2Request, options?: RequestOptions): ApiPromise&lt;DeleteDevEnvironmentResponse, Spaces.DeleteDevEnvironment2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Dev Environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.deleteDevEnvironment2({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type DeleteDevEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.DeleteDevEnvironment2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .deleteDevEnvironment2({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDevEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment you want to delete. To retrieve a list of Dev Environment IDs, use ListDevEnvironments. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.deleteDevEnvironment2(request)`

- **OnSuccess**: <code>[DeleteDevEnvironmentResponse](src/models/delete-dev-environment-response.ts)</code>
- **OnError**: throws <code>[Spaces.DeleteDevEnvironment2Error](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.deleteDevEnvironment2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDevEnvironmentResponse, Spaces.DeleteDevEnvironment2Error&gt;</code>, with `result.value` of type <code>[DeleteDevEnvironmentResponse](src/models/delete-dev-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProject(request: Spaces.DeleteProjectRequest, options?: RequestOptions): ApiPromise&lt;DeleteProjectResponse, Spaces.DeleteProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a project in a space.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.deleteProject({
    spaceName: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type DeleteProjectResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.DeleteProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .deleteProject({ spaceName: "some example string", name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteProjectResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>name</code> | <code>string</code> | The name of the project in the space. To retrieve a list of project names, use ListProjects. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.deleteProject(request)`

- **OnSuccess**: <code>[DeleteProjectResponse](src/models/delete-project-response.ts)</code>
- **OnError**: throws <code>[Spaces.DeleteProjectError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.deleteProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteProjectResponse, Spaces.DeleteProjectError&gt;</code>, with `result.value` of type <code>[DeleteProjectResponse](src/models/delete-project-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSourceRepository(request: Spaces.DeleteSourceRepositoryRequest, options?: RequestOptions): ApiPromise&lt;DeleteSourceRepositoryResponse, Spaces.DeleteSourceRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a source repository in Amazon CodeCatalyst. You cannot use this API to delete a linked repository. It can only be used to delete a Amazon CodeCatalyst source repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.deleteSourceRepository({
    spaceName: "some example string",
    projectName: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type DeleteSourceRepositoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.DeleteSourceRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .deleteSourceRepository({
    spaceName: "some example string",
    projectName: "some example string",
    name: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteSourceRepositoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>name</code> | <code>string</code> | The name of the source repository. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.deleteSourceRepository(request)`

- **OnSuccess**: <code>[DeleteSourceRepositoryResponse](src/models/delete-source-repository-response.ts)</code>
- **OnError**: throws <code>[Spaces.DeleteSourceRepositoryError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.deleteSourceRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteSourceRepositoryResponse, Spaces.DeleteSourceRepositoryError&gt;</code>, with `result.value` of type <code>[DeleteSourceRepositoryResponse](src/models/delete-source-repository-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSpace(request: Spaces.DeleteSpaceRequest, options?: RequestOptions): ApiPromise&lt;DeleteSpaceResponse, Spaces.DeleteSpaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a space. Deleting a space cannot be undone. Additionally, since space names must be unique across Amazon CodeCatalyst, you cannot reuse names of deleted spaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.deleteSpace({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteSpaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.DeleteSpaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces.deleteSpace({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteSpaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the space. To retrieve a list of space names, use ListSpaces. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.deleteSpace(request)`

- **OnSuccess**: <code>[DeleteSpaceResponse](src/models/delete-space-response.ts)</code>
- **OnError**: throws <code>[Spaces.DeleteSpaceError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.deleteSpace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteSpaceResponse, Spaces.DeleteSpaceError&gt;</code>, with `result.value` of type <code>[DeleteSpaceResponse](src/models/delete-space-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDevEnvironment2(request: Spaces.GetDevEnvironment2Request, options?: RequestOptions): ApiPromise&lt;GetDevEnvironmentResponse, Spaces.GetDevEnvironment2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a Dev Environment for a source repository in a project. Dev Environments are specific to the user who creates them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.getDevEnvironment2({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type GetDevEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.GetDevEnvironment2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .getDevEnvironment2({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDevEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment for which you want to view information. To retrieve a list of Dev Environment IDs, use ListDevEnvironments. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.getDevEnvironment2(request)`

- **OnSuccess**: <code>[GetDevEnvironmentResponse](src/models/get-dev-environment-response.ts)</code>
- **OnError**: throws <code>[Spaces.GetDevEnvironment2Error](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.getDevEnvironment2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDevEnvironmentResponse, Spaces.GetDevEnvironment2Error&gt;</code>, with `result.value` of type <code>[GetDevEnvironmentResponse](src/models/get-dev-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProject(request: Spaces.GetProjectRequest, options?: RequestOptions): ApiPromise&lt;GetProjectResponse, Spaces.GetProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.getProject({
    spaceName: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type GetProjectResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.GetProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .getProject({ spaceName: "some example string", name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetProjectResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>name</code> | <code>string</code> | The name of the project in the space. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.getProject(request)`

- **OnSuccess**: <code>[GetProjectResponse](src/models/get-project-response.ts)</code>
- **OnError**: throws <code>[Spaces.GetProjectError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.getProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetProjectResponse, Spaces.GetProjectError&gt;</code>, with `result.value` of type <code>[GetProjectResponse](src/models/get-project-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSourceRepository(request: Spaces.GetSourceRepositoryRequest, options?: RequestOptions): ApiPromise&lt;GetSourceRepositoryResponse, Spaces.GetSourceRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a source repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.getSourceRepository({
    spaceName: "some example string",
    projectName: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type GetSourceRepositoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.GetSourceRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .getSourceRepository({
    spaceName: "some example string",
    projectName: "some example string",
    name: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSourceRepositoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>name</code> | <code>string</code> | The name of the source repository. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.getSourceRepository(request)`

- **OnSuccess**: <code>[GetSourceRepositoryResponse](src/models/get-source-repository-response.ts)</code>
- **OnError**: throws <code>[Spaces.GetSourceRepositoryError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.getSourceRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSourceRepositoryResponse, Spaces.GetSourceRepositoryError&gt;</code>, with `result.value` of type <code>[GetSourceRepositoryResponse](src/models/get-source-repository-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSourceRepositoryCloneUrls(request: Spaces.GetSourceRepositoryCloneUrlsRequest, options?: RequestOptions): ApiPromise&lt;GetSourceRepositoryCloneUrlsResponse, Spaces.GetSourceRepositoryCloneUrlsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the URLs that can be used with a Git client to clone a source repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.getSourceRepositoryCloneUrls({
    spaceName: "some example string",
    projectName: "some example string",
    sourceRepositoryName: "some example string",
  });
  // TODO: Handle 'response' of type GetSourceRepositoryCloneUrlsResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.GetSourceRepositoryCloneUrlsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .getSourceRepositoryCloneUrls({
    spaceName: "some example string",
    projectName: "some example string",
    sourceRepositoryName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSourceRepositoryCloneUrlsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>sourceRepositoryName</code> | <code>string</code> | The name of the source repository. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.getSourceRepositoryCloneUrls(request)`

- **OnSuccess**: <code>[GetSourceRepositoryCloneUrlsResponse](src/models/get-source-repository-clone-urls-response.ts)</code>
- **OnError**: throws <code>[Spaces.GetSourceRepositoryCloneUrlsError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.getSourceRepositoryCloneUrls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSourceRepositoryCloneUrlsResponse, Spaces.GetSourceRepositoryCloneUrlsError&gt;</code>, with `result.value` of type <code>[GetSourceRepositoryCloneUrlsResponse](src/models/get-source-repository-clone-urls-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSpace(request: Spaces.GetSpaceRequest, options?: RequestOptions): ApiPromise&lt;GetSpaceResponse, Spaces.GetSpaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about an space.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.getSpace({ name: "some example string" });
  // TODO: Handle 'response' of type GetSpaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.GetSpaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces.getSpace({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSpaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the space. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.getSpace(request)`

- **OnSuccess**: <code>[GetSpaceResponse](src/models/get-space-response.ts)</code>
- **OnError**: throws <code>[Spaces.GetSpaceError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.getSpace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSpaceResponse, Spaces.GetSpaceError&gt;</code>, with `result.value` of type <code>[GetSpaceResponse](src/models/get-space-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscription(request: Spaces.GetSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;GetSubscriptionResponse, Spaces.GetSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the Amazon Web Services account used for billing purposes and the billing plan for the space.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.getSubscription({ spaceName: "some example string" });
  // TODO: Handle 'response' of type GetSubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.GetSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces.getSubscription({ spaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.getSubscription(request)`

- **OnSuccess**: <code>[GetSubscriptionResponse](src/models/get-subscription-response.ts)</code>
- **OnError**: throws <code>[Spaces.GetSubscriptionError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.getSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSubscriptionResponse, Spaces.GetSubscriptionError&gt;</code>, with `result.value` of type <code>[GetSubscriptionResponse](src/models/get-subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDevEnvironmentSessions2(request: Spaces.ListDevEnvironmentSessions2Request, options?: RequestOptions): ApiPromise&lt;ListDevEnvironmentSessionsResponse, Spaces.ListDevEnvironmentSessions2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of active sessions for a Dev Environment in a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.listDevEnvironmentSessions2({
    spaceName: "some example string",
    projectName: "some example string",
    devEnvironmentId: "some example string",
  });
  // TODO: Handle 'response' of type ListDevEnvironmentSessionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.ListDevEnvironmentSessions2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .listDevEnvironmentSessions2({
    spaceName: "some example string",
    projectName: "some example string",
    devEnvironmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDevEnvironmentSessionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>devEnvironmentId</code> | <code>string</code> | The system-generated unique ID of the Dev Environment. |
| <code>body?</code> | <code>[V1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequest](src/models/v1-spaces-projects-dev-environments-dev-environment-id-sessions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.listDevEnvironmentSessions2(request)`

- **OnSuccess**: <code>[ListDevEnvironmentSessionsResponse](src/models/list-dev-environment-sessions-response.ts)</code>
- **OnError**: throws <code>[Spaces.ListDevEnvironmentSessions2Error](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.listDevEnvironmentSessions2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDevEnvironmentSessionsResponse, Spaces.ListDevEnvironmentSessions2Error&gt;</code>, with `result.value` of type <code>[ListDevEnvironmentSessionsResponse](src/models/list-dev-environment-sessions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDevEnvironments2(request: Spaces.ListDevEnvironments2Request, options?: RequestOptions): ApiPromise&lt;ListDevEnvironmentsResponse, Spaces.ListDevEnvironments2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of Dev Environments in a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.listDevEnvironments2({ spaceName: "some example string" });
  // TODO: Handle 'response' of type ListDevEnvironmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.ListDevEnvironments2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces.listDevEnvironments2({ spaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDevEnvironmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>body?</code> | <code>[V1SpacesDevEnvironmentsRequest](src/models/v1-spaces-dev-environments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.listDevEnvironments2(request)`

- **OnSuccess**: <code>[ListDevEnvironmentsResponse](src/models/list-dev-environments-response.ts)</code>
- **OnError**: throws <code>[Spaces.ListDevEnvironments2Error](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.listDevEnvironments2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDevEnvironmentsResponse, Spaces.ListDevEnvironments2Error&gt;</code>, with `result.value` of type <code>[ListDevEnvironmentsResponse](src/models/list-dev-environments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventLogs(request: Spaces.ListEventLogsRequest, options?: RequestOptions): ApiPromise&lt;ListEventLogsResponse, Spaces.ListEventLogsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of events that occurred during a specific time in a space. You can use these events to audit user and system activity in a space. For more information, see Monitoring in the Amazon CodeCatalyst User Guide. ListEventLogs guarantees events for the last 30 days in a given space. You can also view and retrieve a list of management events over the last 90 days for Amazon CodeCatalyst in the CloudTrail console by viewing Event history, or by creating a trail to create and maintain a record of events that extends past 90 days. For more information, see Working with CloudTrail Event History and Working with CloudTrail trails.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.listEventLogs({ spaceName: "some example string" });
  // TODO: Handle 'response' of type ListEventLogsResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.ListEventLogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces.listEventLogs({ spaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEventLogsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>body?</code> | <code>[V1SpacesEventLogsRequest](src/models/v1-spaces-event-logs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.listEventLogs(request)`

- **OnSuccess**: <code>[ListEventLogsResponse](src/models/list-event-logs-response.ts)</code>
- **OnError**: throws <code>[Spaces.ListEventLogsError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.listEventLogs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEventLogsResponse, Spaces.ListEventLogsError&gt;</code>, with `result.value` of type <code>[ListEventLogsResponse](src/models/list-event-logs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProjects(request: Spaces.ListProjectsRequest, options?: RequestOptions): ApiPromise&lt;ListProjectsResponse, Spaces.ListProjectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of projects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.listProjects({ spaceName: "some example string" });
  // TODO: Handle 'response' of type ListProjectsResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.ListProjectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces.listProjects({ spaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProjectsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>body?</code> | <code>[V1SpacesProjectsRequestListProjects](src/models/v1-spaces-projects-request-list-projects.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.listProjects(request)`

- **OnSuccess**: <code>[ListProjectsResponse](src/models/list-projects-response.ts)</code>
- **OnError**: throws <code>[Spaces.ListProjectsError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.listProjects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProjectsResponse, Spaces.ListProjectsError&gt;</code>, with `result.value` of type <code>[ListProjectsResponse](src/models/list-projects-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSourceRepositories(request: Spaces.ListSourceRepositoriesRequest, options?: RequestOptions): ApiPromise&lt;ListSourceRepositoriesResponse, Spaces.ListSourceRepositoriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of source repositories in a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.listSourceRepositories({
    spaceName: "some example string",
    projectName: "some example string",
  });
  // TODO: Handle 'response' of type ListSourceRepositoriesResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.ListSourceRepositoriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .listSourceRepositories({ spaceName: "some example string", projectName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSourceRepositoriesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>body?</code> | <code>[V1SpacesProjectsSourceRepositoriesRequest](src/models/v1-spaces-projects-source-repositories-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.listSourceRepositories(request)`

- **OnSuccess**: <code>[ListSourceRepositoriesResponse](src/models/list-source-repositories-response.ts)</code>
- **OnError**: throws <code>[Spaces.ListSourceRepositoriesError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.listSourceRepositories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSourceRepositoriesResponse, Spaces.ListSourceRepositoriesError&gt;</code>, with `result.value` of type <code>[ListSourceRepositoriesResponse](src/models/list-source-repositories-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSourceRepositoryBranches(request: Spaces.ListSourceRepositoryBranchesRequest, options?: RequestOptions): ApiPromise&lt;ListSourceRepositoryBranchesResponse, Spaces.ListSourceRepositoryBranchesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of branches in a specified source repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.listSourceRepositoryBranches({
    spaceName: "some example string",
    projectName: "some example string",
    sourceRepositoryName: "some example string",
  });
  // TODO: Handle 'response' of type ListSourceRepositoryBranchesResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.ListSourceRepositoryBranchesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .listSourceRepositoryBranches({
    spaceName: "some example string",
    projectName: "some example string",
    sourceRepositoryName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSourceRepositoryBranchesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>sourceRepositoryName</code> | <code>string</code> | The name of the source repository. |
| <code>body?</code> | <code>[V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesRequest](src/models/v1-spaces-projects-source-repositories-source-repository-name-branches-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.listSourceRepositoryBranches(request)`

- **OnSuccess**: <code>[ListSourceRepositoryBranchesResponse](src/models/list-source-repository-branches-response.ts)</code>
- **OnError**: throws <code>[Spaces.ListSourceRepositoryBranchesError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.listSourceRepositoryBranches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSourceRepositoryBranchesResponse, Spaces.ListSourceRepositoryBranchesError&gt;</code>, with `result.value` of type <code>[ListSourceRepositoryBranchesResponse](src/models/list-source-repository-branches-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSpaces(request?: Spaces.ListSpacesRequest, options?: RequestOptions): ApiPromise&lt;ListSpacesResponse, Spaces.ListSpacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of spaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.listSpaces();
  // TODO: Handle 'response' of type ListSpacesResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.ListSpacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces.listSpaces().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSpacesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1SpacesRequestListSpaces](src/models/v1-spaces-request-list-spaces.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.listSpaces(request)`

- **OnSuccess**: <code>[ListSpacesResponse](src/models/list-spaces-response.ts)</code>
- **OnError**: throws <code>[Spaces.ListSpacesError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.listSpaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSpacesResponse, Spaces.ListSpacesError&gt;</code>, with `result.value` of type <code>[ListSpacesResponse](src/models/list-spaces-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDevEnvironment(request: Spaces.StartDevEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;StartDevEnvironmentResponse, Spaces.StartDevEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a specified Dev Environment and puts it into an active state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.startDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type StartDevEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.StartDevEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .startDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDevEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment. |
| <code>body?</code> | <code>[V1SpacesProjectsDevEnvironmentsIdStartRequest](src/models/v1-spaces-projects-dev-environments-id-start-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.startDevEnvironment(request)`

- **OnSuccess**: <code>[StartDevEnvironmentResponse](src/models/start-dev-environment-response.ts)</code>
- **OnError**: throws <code>[Spaces.StartDevEnvironmentError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.startDevEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDevEnvironmentResponse, Spaces.StartDevEnvironmentError&gt;</code>, with `result.value` of type <code>[StartDevEnvironmentResponse](src/models/start-dev-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDevEnvironmentSession2(request: Spaces.StartDevEnvironmentSession2Request, options?: RequestOptions): ApiPromise&lt;StartDevEnvironmentSessionResponse, Spaces.StartDevEnvironmentSession2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a session for a specified Dev Environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.startDevEnvironmentSession2({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type StartDevEnvironmentSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.StartDevEnvironmentSession2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .startDevEnvironmentSession2({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDevEnvironmentSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment. |
| <code>body?</code> | <code>[V1SpacesProjectsDevEnvironmentsIdSessionRequest](src/models/v1-spaces-projects-dev-environments-id-session-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.startDevEnvironmentSession2(request)`

- **OnSuccess**: <code>[StartDevEnvironmentSessionResponse](src/models/start-dev-environment-session-response.ts)</code>
- **OnError**: throws <code>[Spaces.StartDevEnvironmentSession2Error](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.startDevEnvironmentSession2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDevEnvironmentSessionResponse, Spaces.StartDevEnvironmentSession2Error&gt;</code>, with `result.value` of type <code>[StartDevEnvironmentSessionResponse](src/models/start-dev-environment-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopDevEnvironment(request: Spaces.StopDevEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;StopDevEnvironmentResponse, Spaces.StopDevEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Pauses a specified Dev Environment and places it in a non-running state. Stopped Dev Environments do not consume compute minutes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.stopDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type StopDevEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.StopDevEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .stopDevEnvironment({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopDevEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.stopDevEnvironment(request)`

- **OnSuccess**: <code>[StopDevEnvironmentResponse](src/models/stop-dev-environment-response.ts)</code>
- **OnError**: throws <code>[Spaces.StopDevEnvironmentError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.stopDevEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopDevEnvironmentResponse, Spaces.StopDevEnvironmentError&gt;</code>, with `result.value` of type <code>[StopDevEnvironmentResponse](src/models/stop-dev-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopDevEnvironmentSession2(request: Spaces.StopDevEnvironmentSession2Request, options?: RequestOptions): ApiPromise&lt;StopDevEnvironmentSessionResponse, Spaces.StopDevEnvironmentSession2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a session for a specified Dev Environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.stopDevEnvironmentSession2({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
    sessionId: "some example string",
  });
  // TODO: Handle 'response' of type StopDevEnvironmentSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.StopDevEnvironmentSession2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .stopDevEnvironmentSession2({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
    sessionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopDevEnvironmentSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment. To obtain this ID, use ListDevEnvironments. |
| <code>sessionId</code> | <code>string</code> | The system-generated unique ID of the Dev Environment session. This ID is returned by StartDevEnvironmentSession. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.stopDevEnvironmentSession2(request)`

- **OnSuccess**: <code>[StopDevEnvironmentSessionResponse](src/models/stop-dev-environment-session-response.ts)</code>
- **OnError**: throws <code>[Spaces.StopDevEnvironmentSession2Error](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.stopDevEnvironmentSession2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopDevEnvironmentSessionResponse, Spaces.StopDevEnvironmentSession2Error&gt;</code>, with `result.value` of type <code>[StopDevEnvironmentSessionResponse](src/models/stop-dev-environment-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDevEnvironment2(request: Spaces.UpdateDevEnvironment2Request, options?: RequestOptions): ApiPromise&lt;UpdateDevEnvironmentResponse, Spaces.UpdateDevEnvironment2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes one or more values for a Dev Environment. Updating certain values of the Dev Environment will cause a restart.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.updateDevEnvironment2({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDevEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.UpdateDevEnvironment2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .updateDevEnvironment2({
    spaceName: "some example string",
    projectName: "some example string",
    id: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDevEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>id</code> | <code>string</code> | The system-generated unique ID of the Dev Environment. |
| <code>body?</code> | <code>[V1SpacesProjectsDevEnvironmentsIdRequest](src/models/v1-spaces-projects-dev-environments-id-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.updateDevEnvironment2(request)`

- **OnSuccess**: <code>[UpdateDevEnvironmentResponse](src/models/update-dev-environment-response.ts)</code>
- **OnError**: throws <code>[Spaces.UpdateDevEnvironment2Error](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.updateDevEnvironment2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDevEnvironmentResponse, Spaces.UpdateDevEnvironment2Error&gt;</code>, with `result.value` of type <code>[UpdateDevEnvironmentResponse](src/models/update-dev-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProject(request: Spaces.UpdateProjectRequest, options?: RequestOptions): ApiPromise&lt;UpdateProjectResponse, Spaces.UpdateProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes one or more values for a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.updateProject({
    spaceName: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type UpdateProjectResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.UpdateProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces
  .updateProject({ spaceName: "some example string", name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateProjectResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>name</code> | <code>string</code> | The name of the project. |
| <code>body?</code> | <code>[V1SpacesProjectsRequestUpdateProject](src/models/v1-spaces-projects-request-update-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.updateProject(request)`

- **OnSuccess**: <code>[UpdateProjectResponse](src/models/update-project-response.ts)</code>
- **OnError**: throws <code>[Spaces.UpdateProjectError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.updateProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateProjectResponse, Spaces.UpdateProjectError&gt;</code>, with `result.value` of type <code>[UpdateProjectResponse](src/models/update-project-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSpace(request: Spaces.UpdateSpaceRequest, options?: RequestOptions): ApiPromise&lt;UpdateSpaceResponse, Spaces.UpdateSpaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes one or more values for a space.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.spaces.updateSpace({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateSpaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Spaces.UpdateSpaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.spaces.updateSpace({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSpaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the space. |
| <code>body?</code> | <code>[V1SpacesRequest](src/models/v1-spaces-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.spaces.updateSpace(request)`

- **OnSuccess**: <code>[UpdateSpaceResponse](src/models/update-space-response.ts)</code>
- **OnError**: throws <code>[Spaces.UpdateSpaceError](src/resources/spaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.spaces.updateSpace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSpaceResponse, Spaces.UpdateSpaceError&gt;</code>, with `result.value` of type <code>[UpdateSpaceResponse](src/models/update-space-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UserDetails

> Source: [UserDetails](src/resources/user-details.ts)

<details>
<summary><code>getUserDetails(request?: UserDetails.GetUserDetailsRequest, options?: RequestOptions): ApiPromise&lt;GetUserDetailsResponse, UserDetails.GetUserDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a user.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.userDetails.getUserDetails();
  // TODO: Handle 'response' of type GetUserDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type UserDetails.GetUserDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userDetails.getUserDetails().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetUserDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id?</code> | <code>string</code> | The system-generated unique ID of the user. |
| <code>userName?</code> | <code>string</code> | The name of the user as displayed in Amazon CodeCatalyst. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userDetails.getUserDetails(request)`

- **OnSuccess**: <code>[GetUserDetailsResponse](src/models/get-user-details-response.ts)</code>
- **OnError**: throws <code>[UserDetails.GetUserDetailsError](src/resources/user-details.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userDetails.getUserDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetUserDetailsResponse, UserDetails.GetUserDetailsError&gt;</code>, with `result.value` of type <code>[GetUserDetailsResponse](src/models/get-user-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Workflowruns

> Source: [Workflowruns](src/resources/workflowruns.ts)

<details>
<summary><code>getWorkflowRun(request: Workflowruns.GetWorkflowRunRequest, options?: RequestOptions): ApiPromise&lt;GetWorkflowRunResponse, Workflowruns.GetWorkflowRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specified run of a workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflowruns.getWorkflowRun({
    spaceName: "some example string",
    id: "some example string",
    projectName: "some example string",
  });
  // TODO: Handle 'response' of type GetWorkflowRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Workflowruns.GetWorkflowRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflowruns
  .getWorkflowRun({
    spaceName: "some example string",
    id: "some example string",
    projectName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWorkflowRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>id</code> | <code>string</code> | The ID of the workflow run. To retrieve a list of workflow run IDs, use ListWorkflowRuns. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflowruns.getWorkflowRun(request)`

- **OnSuccess**: <code>[GetWorkflowRunResponse](src/models/get-workflow-run-response.ts)</code>
- **OnError**: throws <code>[Workflowruns.GetWorkflowRunError](src/resources/workflowruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflowruns.getWorkflowRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWorkflowRunResponse, Workflowruns.GetWorkflowRunError&gt;</code>, with `result.value` of type <code>[GetWorkflowRunResponse](src/models/get-workflow-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkflowRuns(request: Workflowruns.ListWorkflowRunsRequest, options?: RequestOptions): ApiPromise&lt;ListWorkflowRunsResponse, Workflowruns.ListWorkflowRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of workflow runs of a specified workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflowruns.listWorkflowRuns({
    spaceName: "some example string",
    projectName: "some example string",
  });
  // TODO: Handle 'response' of type ListWorkflowRunsResponse
} catch (err) {
  // TODO: Handle 'err' of type Workflowruns.ListWorkflowRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflowruns
  .listWorkflowRuns({ spaceName: "some example string", projectName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkflowRunsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>workflowId?</code> | <code>string</code> | The ID of the workflow. To retrieve a list of workflow IDs, use ListWorkflows. |
| <code>nextToken?</code> | <code>string</code> | A token returned from a call to this API to indicate the next batch of results to return, if any. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to show in a single call to this API. If the number of results is larger than the number you specified, the response will include a NextToken element, which you can use to obtain additional results. |
| <code>body?</code> | <code>[V1SpacesProjectsWorkflowRunsRequestListWorkflowRuns](src/models/v1-spaces-projects-workflow-runs-request-list-workflow-runs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflowruns.listWorkflowRuns(request)`

- **OnSuccess**: <code>[ListWorkflowRunsResponse](src/models/list-workflow-runs-response.ts)</code>
- **OnError**: throws <code>[Workflowruns.ListWorkflowRunsError](src/resources/workflowruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflowruns.listWorkflowRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkflowRunsResponse, Workflowruns.ListWorkflowRunsError&gt;</code>, with `result.value` of type <code>[ListWorkflowRunsResponse](src/models/list-workflow-runs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startWorkflowRun(request: Workflowruns.StartWorkflowRunRequest, options?: RequestOptions): ApiPromise&lt;StartWorkflowRunResponse, Workflowruns.StartWorkflowRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Begins a run of a specified workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflowruns.startWorkflowRun({
    spaceName: "some example string",
    projectName: "some example string",
    workflowId: "some example string",
  });
  // TODO: Handle 'response' of type StartWorkflowRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Workflowruns.StartWorkflowRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflowruns
  .startWorkflowRun({
    spaceName: "some example string",
    projectName: "some example string",
    workflowId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartWorkflowRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spaceName</code> | <code>string</code> | The name of the space. |
| <code>projectName</code> | <code>string</code> | The name of the project in the space. |
| <code>workflowId</code> | <code>string</code> | The system-generated unique ID of the workflow. To retrieve a list of workflow IDs, use ListWorkflows. |
| <code>body?</code> | <code>[V1SpacesProjectsWorkflowRunsRequest](src/models/v1-spaces-projects-workflow-runs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflowruns.startWorkflowRun(request)`

- **OnSuccess**: <code>[StartWorkflowRunResponse](src/models/start-workflow-run-response.ts)</code>
- **OnError**: throws <code>[Workflowruns.StartWorkflowRunError](src/resources/workflowruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflowruns.startWorkflowRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartWorkflowRunResponse, Workflowruns.StartWorkflowRunError&gt;</code>, with `result.value` of type <code>[StartWorkflowRunResponse](src/models/start-workflow-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecatalystError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

