<!-- Generated file — do not edit; regenerated with the SDK. -->

# UserDetails — operations

Accessor: `client.userDetails` · Source: `src/resources/user-details.ts` · 1 operation · Request and error types: namespace `UserDetails`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecatalyst`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getUserDetails

- **Signature**: `getUserDetails(request?: UserDetails.GetUserDetailsRequest, options?: RequestOptions): ApiPromise<GetUserDetailsResponse, UserDetails.GetUserDetailsError>`
- **Wire**: `GET /userDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetUserDetailsResponse`
- **Error**: `AmazonCodecatalystError` with `kind: "api"`, an instance of `UserDetails.GetUserDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserDetails.GetUserDetailsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `query` | `string` | no |
| `userName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetUserDetailsResponse` | `getUserDetailsResponseSchema` | `src/models/get-user-details-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

