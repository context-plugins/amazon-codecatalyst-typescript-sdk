<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 2 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecatalyst`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getWorkflow

- **Signature**: `getWorkflow(request: Operations.GetWorkflowRequest, options?: RequestOptions): ApiPromise<GetWorkflowResponse, Operations.GetWorkflowError>`
- **Wire**: `GET /v1/spaces/{spaceName}/projects/{projectName}/workflows/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWorkflowResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Operations.GetWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetWorkflowRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWorkflowResponse` | `getWorkflowResponseSchema` | `src/models/get-workflow-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listWorkflows

- **Signature**: `listWorkflows(request: Operations.ListWorkflowsRequest, options?: RequestOptions): ApiPromise<ListWorkflowsResponse, Operations.ListWorkflowsError>`
- **Wire**: `POST /v1/spaces/{spaceName}/projects/{projectName}/workflows`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListWorkflowsResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Operations.ListWorkflowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListWorkflowsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `body` | `body` | `V1SpacesProjectsWorkflowsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsWorkflowsRequest` | `v1SpacesProjectsWorkflowsRequestSchema` | `src/models/v1-spaces-projects-workflows-request.ts` |
| `ListWorkflowsResponse` | `listWorkflowsResponseSchema` | `src/models/list-workflows-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

