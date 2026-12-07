<!-- Generated file — do not edit; regenerated with the SDK. -->

# Spaces — operations

Accessor: `client.spaces` · Source: `src/resources/spaces.ts` · 28 operations · Request and error types: namespace `Spaces`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecatalyst`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDevEnvironment2

- **Signature**: `createDevEnvironment2(request: Spaces.CreateDevEnvironment2Request, options?: RequestOptions): ApiPromise<CreateDevEnvironmentResponse, Spaces.CreateDevEnvironment2Error>`
- **Wire**: `PUT /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDevEnvironmentResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.CreateDevEnvironment2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.CreateDevEnvironment2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsDevEnvironmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsDevEnvironmentsRequest` | `v1SpacesProjectsDevEnvironmentsRequestSchema` | `src/models/v1-spaces-projects-dev-environments-request.ts` |
| `CreateDevEnvironmentResponse` | `createDevEnvironmentResponseSchema` | `src/models/create-dev-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createProject

- **Signature**: `createProject(request: Spaces.CreateProjectRequest, options?: RequestOptions): ApiPromise<CreateProjectResponse, Spaces.CreateProjectError>`
- **Wire**: `PUT /v1/spaces/{spaceName}/projects`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProjectResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.CreateProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.CreateProjectRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsRequest` | `v1SpacesProjectsRequestSchema` | `src/models/v1-spaces-projects-request.ts` |
| `CreateProjectResponse` | `createProjectResponseSchema` | `src/models/create-project-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createSourceRepository

- **Signature**: `createSourceRepository(request: Spaces.CreateSourceRepositoryRequest, options?: RequestOptions): ApiPromise<CreateSourceRepositoryResponse, Spaces.CreateSourceRepositoryError>`
- **Wire**: `PUT /v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSourceRepositoryResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.CreateSourceRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.CreateSourceRepositoryRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `name` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsSourceRepositoriesNameRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsSourceRepositoriesNameRequest` | `v1SpacesProjectsSourceRepositoriesNameRequestSchema` | `src/models/v1-spaces-projects-source-repositories-name-request.ts` |
| `CreateSourceRepositoryResponse` | `createSourceRepositoryResponseSchema` | `src/models/create-source-repository-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createSourceRepositoryBranch

- **Signature**: `createSourceRepositoryBranch(request: Spaces.CreateSourceRepositoryBranchRequest, options?: RequestOptions): ApiPromise<CreateSourceRepositoryBranchResponse, Spaces.CreateSourceRepositoryBranchError>`
- **Wire**: `PUT /v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{sourceRepositoryName}/branches/{name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSourceRepositoryBranchResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.CreateSourceRepositoryBranchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.CreateSourceRepositoryBranchRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `sourceRepositoryName` | `path` | `string` | yes |
| `name` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequest` | `v1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequestSchema` | `src/models/v1-spaces-projects-source-repositories-source-repository-name-branches-name-request.ts` |
| `CreateSourceRepositoryBranchResponse` | `createSourceRepositoryBranchResponseSchema` | `src/models/create-source-repository-branch-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteDevEnvironment2

- **Signature**: `deleteDevEnvironment2(request: Spaces.DeleteDevEnvironment2Request, options?: RequestOptions): ApiPromise<DeleteDevEnvironmentResponse, Spaces.DeleteDevEnvironment2Error>`
- **Wire**: `DELETE /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDevEnvironmentResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.DeleteDevEnvironment2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.DeleteDevEnvironment2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDevEnvironmentResponse` | `deleteDevEnvironmentResponseSchema` | `src/models/delete-dev-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteProject

- **Signature**: `deleteProject(request: Spaces.DeleteProjectRequest, options?: RequestOptions): ApiPromise<DeleteProjectResponse, Spaces.DeleteProjectError>`
- **Wire**: `DELETE /v1/spaces/{spaceName}/projects/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteProjectResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.DeleteProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.DeleteProjectRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteProjectResponse` | `deleteProjectResponseSchema` | `src/models/delete-project-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteSourceRepository

- **Signature**: `deleteSourceRepository(request: Spaces.DeleteSourceRepositoryRequest, options?: RequestOptions): ApiPromise<DeleteSourceRepositoryResponse, Spaces.DeleteSourceRepositoryError>`
- **Wire**: `DELETE /v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteSourceRepositoryResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.DeleteSourceRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.DeleteSourceRepositoryRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSourceRepositoryResponse` | `deleteSourceRepositoryResponseSchema` | `src/models/delete-source-repository-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteSpace

- **Signature**: `deleteSpace(request: Spaces.DeleteSpaceRequest, options?: RequestOptions): ApiPromise<DeleteSpaceResponse, Spaces.DeleteSpaceError>`
- **Wire**: `DELETE /v1/spaces/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteSpaceResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.DeleteSpaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.DeleteSpaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSpaceResponse` | `deleteSpaceResponseSchema` | `src/models/delete-space-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDevEnvironment2

- **Signature**: `getDevEnvironment2(request: Spaces.GetDevEnvironment2Request, options?: RequestOptions): ApiPromise<GetDevEnvironmentResponse, Spaces.GetDevEnvironment2Error>`
- **Wire**: `GET /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDevEnvironmentResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.GetDevEnvironment2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.GetDevEnvironment2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDevEnvironmentResponse` | `getDevEnvironmentResponseSchema` | `src/models/get-dev-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getProject

- **Signature**: `getProject(request: Spaces.GetProjectRequest, options?: RequestOptions): ApiPromise<GetProjectResponse, Spaces.GetProjectError>`
- **Wire**: `GET /v1/spaces/{spaceName}/projects/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetProjectResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.GetProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.GetProjectRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetProjectResponse` | `getProjectResponseSchema` | `src/models/get-project-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSourceRepository

- **Signature**: `getSourceRepository(request: Spaces.GetSourceRepositoryRequest, options?: RequestOptions): ApiPromise<GetSourceRepositoryResponse, Spaces.GetSourceRepositoryError>`
- **Wire**: `GET /v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSourceRepositoryResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.GetSourceRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.GetSourceRepositoryRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSourceRepositoryResponse` | `getSourceRepositoryResponseSchema` | `src/models/get-source-repository-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSourceRepositoryCloneUrls

- **Signature**: `getSourceRepositoryCloneUrls(request: Spaces.GetSourceRepositoryCloneUrlsRequest, options?: RequestOptions): ApiPromise<GetSourceRepositoryCloneUrlsResponse, Spaces.GetSourceRepositoryCloneUrlsError>`
- **Wire**: `GET /v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{sourceRepositoryName}/cloneUrls`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSourceRepositoryCloneUrlsResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.GetSourceRepositoryCloneUrlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.GetSourceRepositoryCloneUrlsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `sourceRepositoryName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSourceRepositoryCloneUrlsResponse` | `getSourceRepositoryCloneUrlsResponseSchema` | `src/models/get-source-repository-clone-urls-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSpace

- **Signature**: `getSpace(request: Spaces.GetSpaceRequest, options?: RequestOptions): ApiPromise<GetSpaceResponse, Spaces.GetSpaceError>`
- **Wire**: `GET /v1/spaces/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSpaceResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.GetSpaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.GetSpaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSpaceResponse` | `getSpaceResponseSchema` | `src/models/get-space-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSubscription

- **Signature**: `getSubscription(request: Spaces.GetSubscriptionRequest, options?: RequestOptions): ApiPromise<GetSubscriptionResponse, Spaces.GetSubscriptionError>`
- **Wire**: `GET /v1/spaces/{spaceName}/subscription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSubscriptionResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.GetSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.GetSubscriptionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSubscriptionResponse` | `getSubscriptionResponseSchema` | `src/models/get-subscription-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDevEnvironmentSessions2

- **Signature**: `listDevEnvironmentSessions2(request: Spaces.ListDevEnvironmentSessions2Request, options?: RequestOptions): ApiPromise<ListDevEnvironmentSessionsResponse, Spaces.ListDevEnvironmentSessions2Error>`
- **Wire**: `POST /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{devEnvironmentId}/sessions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDevEnvironmentSessionsResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.ListDevEnvironmentSessions2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.ListDevEnvironmentSessions2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `devEnvironmentId` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequest` | `v1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequestSchema` | `src/models/v1-spaces-projects-dev-environments-dev-environment-id-sessions-request.ts` |
| `ListDevEnvironmentSessionsResponse` | `listDevEnvironmentSessionsResponseSchema` | `src/models/list-dev-environment-sessions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDevEnvironments2

- **Signature**: `listDevEnvironments2(request: Spaces.ListDevEnvironments2Request, options?: RequestOptions): ApiPromise<ListDevEnvironmentsResponse, Spaces.ListDevEnvironments2Error>`
- **Wire**: `POST /v1/spaces/{spaceName}/devEnvironments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDevEnvironmentsResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.ListDevEnvironments2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.ListDevEnvironments2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesDevEnvironmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesDevEnvironmentsRequest` | `v1SpacesDevEnvironmentsRequestSchema` | `src/models/v1-spaces-dev-environments-request.ts` |
| `ListDevEnvironmentsResponse` | `listDevEnvironmentsResponseSchema` | `src/models/list-dev-environments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEventLogs

- **Signature**: `listEventLogs(request: Spaces.ListEventLogsRequest, options?: RequestOptions): ApiPromise<ListEventLogsResponse, Spaces.ListEventLogsError>`
- **Wire**: `POST /v1/spaces/{spaceName}/eventLogs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListEventLogsResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.ListEventLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.ListEventLogsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesEventLogsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesEventLogsRequest` | `v1SpacesEventLogsRequestSchema` | `src/models/v1-spaces-event-logs-request.ts` |
| `ListEventLogsResponse` | `listEventLogsResponseSchema` | `src/models/list-event-logs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listProjects

- **Signature**: `listProjects(request: Spaces.ListProjectsRequest, options?: RequestOptions): ApiPromise<ListProjectsResponse, Spaces.ListProjectsError>`
- **Wire**: `POST /v1/spaces/{spaceName}/projects`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListProjectsResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.ListProjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.ListProjectsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsRequestListProjects` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsRequestListProjects` | `v1SpacesProjectsRequestListProjectsSchema` | `src/models/v1-spaces-projects-request-list-projects.ts` |
| `ListProjectsResponse` | `listProjectsResponseSchema` | `src/models/list-projects-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSourceRepositories

- **Signature**: `listSourceRepositories(request: Spaces.ListSourceRepositoriesRequest, options?: RequestOptions): ApiPromise<ListSourceRepositoriesResponse, Spaces.ListSourceRepositoriesError>`
- **Wire**: `POST /v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSourceRepositoriesResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.ListSourceRepositoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.ListSourceRepositoriesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsSourceRepositoriesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsSourceRepositoriesRequest` | `v1SpacesProjectsSourceRepositoriesRequestSchema` | `src/models/v1-spaces-projects-source-repositories-request.ts` |
| `ListSourceRepositoriesResponse` | `listSourceRepositoriesResponseSchema` | `src/models/list-source-repositories-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSourceRepositoryBranches

- **Signature**: `listSourceRepositoryBranches(request: Spaces.ListSourceRepositoryBranchesRequest, options?: RequestOptions): ApiPromise<ListSourceRepositoryBranchesResponse, Spaces.ListSourceRepositoryBranchesError>`
- **Wire**: `POST /v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{sourceRepositoryName}/branches`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSourceRepositoryBranchesResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.ListSourceRepositoryBranchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.ListSourceRepositoryBranchesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `sourceRepositoryName` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesRequest` | `v1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesRequestSchema` | `src/models/v1-spaces-projects-source-repositories-source-repository-name-branches-request.ts` |
| `ListSourceRepositoryBranchesResponse` | `listSourceRepositoryBranchesResponseSchema` | `src/models/list-source-repository-branches-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSpaces

- **Signature**: `listSpaces(request?: Spaces.ListSpacesRequest, options?: RequestOptions): ApiPromise<ListSpacesResponse, Spaces.ListSpacesError>`
- **Wire**: `POST /v1/spaces`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSpacesResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.ListSpacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.ListSpacesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1SpacesRequestListSpaces` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesRequestListSpaces` | `v1SpacesRequestListSpacesSchema` | `src/models/v1-spaces-request-list-spaces.ts` |
| `ListSpacesResponse` | `listSpacesResponseSchema` | `src/models/list-spaces-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startDevEnvironment

- **Signature**: `startDevEnvironment(request: Spaces.StartDevEnvironmentRequest, options?: RequestOptions): ApiPromise<StartDevEnvironmentResponse, Spaces.StartDevEnvironmentError>`
- **Wire**: `PUT /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDevEnvironmentResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.StartDevEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.StartDevEnvironmentRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsDevEnvironmentsIdStartRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsDevEnvironmentsIdStartRequest` | `v1SpacesProjectsDevEnvironmentsIdStartRequestSchema` | `src/models/v1-spaces-projects-dev-environments-id-start-request.ts` |
| `StartDevEnvironmentResponse` | `startDevEnvironmentResponseSchema` | `src/models/start-dev-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startDevEnvironmentSession2

- **Signature**: `startDevEnvironmentSession2(request: Spaces.StartDevEnvironmentSession2Request, options?: RequestOptions): ApiPromise<StartDevEnvironmentSessionResponse, Spaces.StartDevEnvironmentSession2Error>`
- **Wire**: `PUT /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}/session`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDevEnvironmentSessionResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.StartDevEnvironmentSession2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.StartDevEnvironmentSession2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsDevEnvironmentsIdSessionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsDevEnvironmentsIdSessionRequest` | `v1SpacesProjectsDevEnvironmentsIdSessionRequestSchema` | `src/models/v1-spaces-projects-dev-environments-id-session-request.ts` |
| `StartDevEnvironmentSessionResponse` | `startDevEnvironmentSessionResponseSchema` | `src/models/start-dev-environment-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopDevEnvironment

- **Signature**: `stopDevEnvironment(request: Spaces.StopDevEnvironmentRequest, options?: RequestOptions): ApiPromise<StopDevEnvironmentResponse, Spaces.StopDevEnvironmentError>`
- **Wire**: `PUT /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}/stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopDevEnvironmentResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.StopDevEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.StopDevEnvironmentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopDevEnvironmentResponse` | `stopDevEnvironmentResponseSchema` | `src/models/stop-dev-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopDevEnvironmentSession2

- **Signature**: `stopDevEnvironmentSession2(request: Spaces.StopDevEnvironmentSession2Request, options?: RequestOptions): ApiPromise<StopDevEnvironmentSessionResponse, Spaces.StopDevEnvironmentSession2Error>`
- **Wire**: `DELETE /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}/session/{sessionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopDevEnvironmentSessionResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.StopDevEnvironmentSession2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.StopDevEnvironmentSession2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `sessionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopDevEnvironmentSessionResponse` | `stopDevEnvironmentSessionResponseSchema` | `src/models/stop-dev-environment-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateDevEnvironment2

- **Signature**: `updateDevEnvironment2(request: Spaces.UpdateDevEnvironment2Request, options?: RequestOptions): ApiPromise<UpdateDevEnvironmentResponse, Spaces.UpdateDevEnvironment2Error>`
- **Wire**: `PATCH /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDevEnvironmentResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.UpdateDevEnvironment2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.UpdateDevEnvironment2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `projectName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsDevEnvironmentsIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsDevEnvironmentsIdRequest` | `v1SpacesProjectsDevEnvironmentsIdRequestSchema` | `src/models/v1-spaces-projects-dev-environments-id-request.ts` |
| `UpdateDevEnvironmentResponse` | `updateDevEnvironmentResponseSchema` | `src/models/update-dev-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateProject

- **Signature**: `updateProject(request: Spaces.UpdateProjectRequest, options?: RequestOptions): ApiPromise<UpdateProjectResponse, Spaces.UpdateProjectError>`
- **Wire**: `PATCH /v1/spaces/{spaceName}/projects/{name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateProjectResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.UpdateProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.UpdateProjectRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `spaceName` | `path` | `string` | yes |
| `name` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesProjectsRequestUpdateProject` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesProjectsRequestUpdateProject` | `v1SpacesProjectsRequestUpdateProjectSchema` | `src/models/v1-spaces-projects-request-update-project.ts` |
| `UpdateProjectResponse` | `updateProjectResponseSchema` | `src/models/update-project-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateSpace

- **Signature**: `updateSpace(request: Spaces.UpdateSpaceRequest, options?: RequestOptions): ApiPromise<UpdateSpaceResponse, Spaces.UpdateSpaceError>`
- **Wire**: `PATCH /v1/spaces/{name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSpaceResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Spaces.UpdateSpaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Spaces.UpdateSpaceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `body` | `body` | `V1SpacesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SpacesRequest` | `v1SpacesRequestSchema` | `src/models/v1-spaces-request.ts` |
| `UpdateSpaceResponse` | `updateSpaceResponseSchema` | `src/models/update-space-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

