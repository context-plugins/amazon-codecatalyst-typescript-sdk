<!-- Generated file — do not edit; regenerated with the SDK. -->

# Workflowruns — operations

Accessor: `client.workflowruns` · Source: `src/resources/workflowruns.ts` · 3 operations · Request and error types: namespace `Workflowruns`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecatalyst`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getWorkflowRun

- **Signature**: `getWorkflowRun(request: Workflowruns.GetWorkflowRunRequest, options?: RequestOptions): ApiPromise<GetWorkflowRunResponse, Workflowruns.GetWorkflowRunError>`
- **Wire**: `GET /v1/spaces/{spaceName}/projects/{projectName}/workflowRuns/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWorkflowRunResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Workflowruns.GetWorkflowRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflowruns.GetWorkflowRunRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWorkflowRunResponse` | `getWorkflowRunResponseSchema` | `src/models/get-workflow-run-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listWorkflowRuns

- **Signature**: `listWorkflowRuns(request: Workflowruns.ListWorkflowRunsRequest, options?: RequestOptions): ApiPromise<ListWorkflowRunsResponse, Workflowruns.ListWorkflowRunsError>`
- **Wire**: `POST /v1/spaces/{spaceName}/projects/{projectName}/workflowRuns`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListWorkflowRunsResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Workflowruns.ListWorkflowRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflowruns.ListWorkflowRunsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `workflowId` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `body` | `body` | `V1SpacesProjectsWorkflowRunsRequestListWorkflowRuns` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsWorkflowRunsRequestListWorkflowRuns` | `v1SpacesProjectsWorkflowRunsRequestListWorkflowRunsSchema` | `src/models/v1-spaces-projects-workflow-runs-request-list-workflow-runs.ts` |
| `ListWorkflowRunsResponse` | `listWorkflowRunsResponseSchema` | `src/models/list-workflow-runs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startWorkflowRun

- **Signature**: `startWorkflowRun(request: Workflowruns.StartWorkflowRunRequest, options?: RequestOptions): ApiPromise<StartWorkflowRunResponse, Workflowruns.StartWorkflowRunError>`
- **Wire**: `PUT /v1/spaces/{spaceName}/projects/{projectName}/workflowRuns`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartWorkflowRunResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Workflowruns.StartWorkflowRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflowruns.StartWorkflowRunRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `workflowId` | `query` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsWorkflowRunsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsWorkflowRunsRequest` | `v1SpacesProjectsWorkflowRunsRequestSchema` | `src/models/v1-spaces-projects-workflow-runs-request.ts` |
| `StartWorkflowRunResponse` | `startWorkflowRunResponseSchema` | `src/models/start-workflow-run-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

