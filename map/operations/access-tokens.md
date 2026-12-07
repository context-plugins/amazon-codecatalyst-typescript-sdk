<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessTokens — operations

Accessor: `client.accessTokens` · Source: `src/resources/access-tokens.ts` · 3 operations · Request and error types: namespace `AccessTokens`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecatalyst`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAccessToken

- **Signature**: `createAccessToken(request?: AccessTokens.CreateAccessTokenRequest, options?: RequestOptions): ApiPromise<CreateAccessTokenResponse, AccessTokens.CreateAccessTokenError>`
- **Wire**: `PUT /v1/accessTokens`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAccessTokenResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `AccessTokens.CreateAccessTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessTokens.CreateAccessTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1AccessTokensRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1AccessTokensRequest` | `v1AccessTokensRequestSchema` | `src/models/v1-access-tokens-request.ts` |
| `CreateAccessTokenResponse` | `createAccessTokenResponseSchema` | `src/models/create-access-token-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteAccessToken

- **Signature**: `deleteAccessToken(request: AccessTokens.DeleteAccessTokenRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AccessTokens.DeleteAccessTokenError>`
- **Wire**: `DELETE /v1/accessTokens/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `AccessTokens.DeleteAccessTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessTokens.DeleteAccessTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAccessTokens

- **Signature**: `listAccessTokens(request?: AccessTokens.ListAccessTokensRequest, options?: RequestOptions): ApiPromise<ListAccessTokensResponse, AccessTokens.ListAccessTokensError>`
- **Wire**: `POST /v1/accessTokens`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAccessTokensResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `AccessTokens.ListAccessTokensError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessTokens.ListAccessTokensRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1AccessTokensRequestListAccessTokens` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1AccessTokensRequestListAccessTokens` | `v1AccessTokensRequestListAccessTokensSchema` | `src/models/v1-access-tokens-request-list-access-tokens.ts` |
| `ListAccessTokensResponse` | `listAccessTokensResponseSchema` | `src/models/list-access-tokens-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

