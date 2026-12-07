<!-- Generated file — do not edit; regenerated with the SDK. -->

# Session — operations

Accessor: `client.session` · Source: `src/resources/session.ts` · 4 operations · Request and error types: namespace `Session`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecatalyst`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listDevEnvironmentSessions

- **Signature**: `listDevEnvironmentSessions(request: Session.ListDevEnvironmentSessionsRequest, options?: RequestOptions): ApiPromise<ListDevEnvironmentSessionsResponse, Session.ListDevEnvironmentSessionsError>`
- **Wire**: `POST /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{devEnvironmentId}/sessions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDevEnvironmentSessionsResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Session.ListDevEnvironmentSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Session.ListDevEnvironmentSessionsRequest` (4):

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

### startDevEnvironmentSession

- **Signature**: `startDevEnvironmentSession(request: Session.StartDevEnvironmentSessionRequest, options?: RequestOptions): ApiPromise<StartDevEnvironmentSessionResponse, Session.StartDevEnvironmentSessionError>`
- **Wire**: `PUT /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}/session`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDevEnvironmentSessionResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Session.StartDevEnvironmentSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Session.StartDevEnvironmentSessionRequest` (4):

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

### stopDevEnvironmentSession

- **Signature**: `stopDevEnvironmentSession(request: Session.StopDevEnvironmentSessionRequest, options?: RequestOptions): ApiPromise<StopDevEnvironmentSessionResponse, Session.StopDevEnvironmentSessionError>`
- **Wire**: `DELETE /v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}/session/{sessionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopDevEnvironmentSessionResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Session.StopDevEnvironmentSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Session.StopDevEnvironmentSessionRequest` (4):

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

### verifySession

- **Signature**: `verifySession(options?: RequestOptions): ApiPromise<VerifySessionResponse, Session.VerifySessionError>`
- **Wire**: `GET /session`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `VerifySessionResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `Session.VerifySessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `VerifySessionResponse` | `verifySessionResponseSchema` | `src/models/verify-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

