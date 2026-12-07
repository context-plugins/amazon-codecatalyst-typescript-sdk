<!-- Generated file — do not edit; regenerated with the SDK. -->

# Devenvironments — operations

Accessor: `client.devenvironments` · Source: `src/resources/devenvironments.ts` · 5 operations · Request and error types: namespace `Devenvironments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecatalyst`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDevEnvironment

- **Signature**: `createDevEnvironment(request: Devenvironments.CreateDevEnvironmentRequest, options?: RequestOptions): ApiPromise<CreateDevEnvironmentResponse, Devenvironments.CreateDevEnvironmentError>`
- **Wire**: `PUT /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDevEnvironmentResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Devenvironments.CreateDevEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devenvironments.CreateDevEnvironmentRequest` (3):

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

### deleteDevEnvironment

- **Signature**: `deleteDevEnvironment(request: Devenvironments.DeleteDevEnvironmentRequest, options?: RequestOptions): ApiPromise<DeleteDevEnvironmentResponse, Devenvironments.DeleteDevEnvironmentError>`
- **Wire**: `DELETE /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDevEnvironmentResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Devenvironments.DeleteDevEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devenvironments.DeleteDevEnvironmentRequest` (3):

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

### getDevEnvironment

- **Signature**: `getDevEnvironment(request: Devenvironments.GetDevEnvironmentRequest, options?: RequestOptions): ApiPromise<GetDevEnvironmentResponse, Devenvironments.GetDevEnvironmentError>`
- **Wire**: `GET /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDevEnvironmentResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Devenvironments.GetDevEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devenvironments.GetDevEnvironmentRequest` (3):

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

### listDevEnvironments

- **Signature**: `listDevEnvironments(request: Devenvironments.ListDevEnvironmentsRequest, options?: RequestOptions): ApiPromise<ListDevEnvironmentsResponse, Devenvironments.ListDevEnvironmentsError>`
- **Wire**: `POST /v1/spaces/{spaceName}/devEnvironments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDevEnvironmentsResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Devenvironments.ListDevEnvironmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devenvironments.ListDevEnvironmentsRequest` (2):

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

### updateDevEnvironment

- **Signature**: `updateDevEnvironment(request: Devenvironments.UpdateDevEnvironmentRequest, options?: RequestOptions): ApiPromise<UpdateDevEnvironmentResponse, Devenvironments.UpdateDevEnvironmentError>`
- **Wire**: `PATCH /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDevEnvironmentResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Devenvironments.UpdateDevEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devenvironments.UpdateDevEnvironmentRequest` (4):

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

