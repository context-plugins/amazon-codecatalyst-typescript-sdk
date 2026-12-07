export { AmazonCodecatalystClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AccessTokens } from "./resources/access-tokens.js";
export { Devenvironments } from "./resources/devenvironments.js";
export { Operations } from "./resources/operations.js";
export { Session } from "./resources/session.js";
export { Spaces } from "./resources/spaces.js";
export { UserDetails } from "./resources/user-details.js";
export { Workflowruns } from "./resources/workflowruns.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { accessTokenSummarySchema, type AccessTokenSummary } from "./models/access-token-summary.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export {
  createAccessTokenResponseSchema,
  type CreateAccessTokenResponse,
} from "./models/create-access-token-response.js";
export {
  createDevEnvironmentResponseSchema,
  type CreateDevEnvironmentResponse,
} from "./models/create-dev-environment-response.js";
export { createProjectResponseSchema, type CreateProjectResponse } from "./models/create-project-response.js";
export {
  createSourceRepositoryBranchResponseSchema,
  type CreateSourceRepositoryBranchResponse,
} from "./models/create-source-repository-branch-response.js";
export {
  createSourceRepositoryResponseSchema,
  type CreateSourceRepositoryResponse,
} from "./models/create-source-repository-response.js";
export {
  deleteDevEnvironmentResponseSchema,
  type DeleteDevEnvironmentResponse,
} from "./models/delete-dev-environment-response.js";
export { deleteProjectResponseSchema, type DeleteProjectResponse } from "./models/delete-project-response.js";
export {
  deleteSourceRepositoryResponseSchema,
  type DeleteSourceRepositoryResponse,
} from "./models/delete-source-repository-response.js";
export { deleteSpaceResponseSchema, type DeleteSpaceResponse } from "./models/delete-space-response.js";
export {
  devEnvironmentAccessDetailsSchema,
  type DevEnvironmentAccessDetails,
} from "./models/dev-environment-access-details.js";
export {
  devEnvironmentRepositorySummarySchema,
  type DevEnvironmentRepositorySummary,
} from "./models/dev-environment-repository-summary.js";
export {
  devEnvironmentSessionConfigurationSchema,
  type DevEnvironmentSessionConfiguration,
} from "./models/dev-environment-session-configuration.js";
export {
  devEnvironmentSessionSummarySchema,
  type DevEnvironmentSessionSummary,
} from "./models/dev-environment-session-summary.js";
export { devEnvironmentSummarySchema, type DevEnvironmentSummary } from "./models/dev-environment-summary.js";
export { emailAddressSchema, type EmailAddress } from "./models/email-address.js";
export { eventLogEntrySchema, type EventLogEntry } from "./models/event-log-entry.js";
export { eventPayloadSchema, type EventPayload } from "./models/event-payload.js";
export {
  executeCommandSessionConfigurationSchema,
  type ExecuteCommandSessionConfiguration,
} from "./models/execute-command-session-configuration.js";
export { filterSchema, type Filter } from "./models/filter.js";
export {
  getDevEnvironmentResponseSchema,
  type GetDevEnvironmentResponse,
} from "./models/get-dev-environment-response.js";
export { getProjectResponseSchema, type GetProjectResponse } from "./models/get-project-response.js";
export {
  getSourceRepositoryCloneUrlsResponseSchema,
  type GetSourceRepositoryCloneUrlsResponse,
} from "./models/get-source-repository-clone-urls-response.js";
export {
  getSourceRepositoryResponseSchema,
  type GetSourceRepositoryResponse,
} from "./models/get-source-repository-response.js";
export { getSpaceResponseSchema, type GetSpaceResponse } from "./models/get-space-response.js";
export {
  getSubscriptionResponseSchema,
  type GetSubscriptionResponse,
} from "./models/get-subscription-response.js";
export {
  getUserDetailsResponseSchema,
  type GetUserDetailsResponse,
} from "./models/get-user-details-response.js";
export { getWorkflowResponseSchema, type GetWorkflowResponse } from "./models/get-workflow-response.js";
export {
  getWorkflowRunResponseSchema,
  type GetWorkflowRunResponse,
} from "./models/get-workflow-run-response.js";
export { ideSchema, type Ide } from "./models/ide.js";
export { ideConfigurationSchema, type IdeConfiguration } from "./models/ide-configuration.js";
export {
  listAccessTokensResponseSchema,
  type ListAccessTokensResponse,
} from "./models/list-access-tokens-response.js";
export {
  listDevEnvironmentSessionsResponseSchema,
  type ListDevEnvironmentSessionsResponse,
} from "./models/list-dev-environment-sessions-response.js";
export {
  listDevEnvironmentsResponseSchema,
  type ListDevEnvironmentsResponse,
} from "./models/list-dev-environments-response.js";
export {
  listEventLogsResponseSchema,
  type ListEventLogsResponse,
} from "./models/list-event-logs-response.js";
export { listProjectsResponseSchema, type ListProjectsResponse } from "./models/list-projects-response.js";
export {
  listSourceRepositoriesItemSchema,
  type ListSourceRepositoriesItem,
} from "./models/list-source-repositories-item.js";
export {
  listSourceRepositoriesResponseSchema,
  type ListSourceRepositoriesResponse,
} from "./models/list-source-repositories-response.js";
export {
  listSourceRepositoryBranchesItemSchema,
  type ListSourceRepositoryBranchesItem,
} from "./models/list-source-repository-branches-item.js";
export {
  listSourceRepositoryBranchesResponseSchema,
  type ListSourceRepositoryBranchesResponse,
} from "./models/list-source-repository-branches-response.js";
export { listSpacesResponseSchema, type ListSpacesResponse } from "./models/list-spaces-response.js";
export {
  listWorkflowRunsResponseSchema,
  type ListWorkflowRunsResponse,
} from "./models/list-workflow-runs-response.js";
export { listWorkflowsResponseSchema, type ListWorkflowsResponse } from "./models/list-workflows-response.js";
export { persistentStorageSchema, type PersistentStorage } from "./models/persistent-storage.js";
export {
  persistentStorageConfigurationSchema,
  type PersistentStorageConfiguration,
} from "./models/persistent-storage-configuration.js";
export { projectInformationSchema, type ProjectInformation } from "./models/project-information.js";
export { projectListFilterSchema, type ProjectListFilter } from "./models/project-list-filter.js";
export { projectSummarySchema, type ProjectSummary } from "./models/project-summary.js";
export { repositoryInputSchema, type RepositoryInput } from "./models/repository-input.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { spaceSummarySchema, type SpaceSummary } from "./models/space-summary.js";
export {
  startDevEnvironmentResponseSchema,
  type StartDevEnvironmentResponse,
} from "./models/start-dev-environment-response.js";
export {
  startDevEnvironmentSessionResponseSchema,
  type StartDevEnvironmentSessionResponse,
} from "./models/start-dev-environment-session-response.js";
export {
  startWorkflowRunResponseSchema,
  type StartWorkflowRunResponse,
} from "./models/start-workflow-run-response.js";
export {
  stopDevEnvironmentResponseSchema,
  type StopDevEnvironmentResponse,
} from "./models/stop-dev-environment-response.js";
export {
  stopDevEnvironmentSessionResponseSchema,
  type StopDevEnvironmentSessionResponse,
} from "./models/stop-dev-environment-session-response.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export {
  updateDevEnvironmentResponseSchema,
  type UpdateDevEnvironmentResponse,
} from "./models/update-dev-environment-response.js";
export { updateProjectResponseSchema, type UpdateProjectResponse } from "./models/update-project-response.js";
export { updateSpaceResponseSchema, type UpdateSpaceResponse } from "./models/update-space-response.js";
export { userIdentitySchema, type UserIdentity } from "./models/user-identity.js";
export {
  v1AccessTokensRequestSchema,
  type V1AccessTokensRequest,
} from "./models/v1-access-tokens-request.js";
export {
  v1AccessTokensRequestListAccessTokensSchema,
  type V1AccessTokensRequestListAccessTokens,
} from "./models/v1-access-tokens-request-list-access-tokens.js";
export {
  v1SpacesDevEnvironmentsRequestSchema,
  type V1SpacesDevEnvironmentsRequest,
} from "./models/v1-spaces-dev-environments-request.js";
export {
  v1SpacesEventLogsRequestSchema,
  type V1SpacesEventLogsRequest,
} from "./models/v1-spaces-event-logs-request.js";
export {
  v1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequestSchema,
  type V1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequest,
} from "./models/v1-spaces-projects-dev-environments-dev-environment-id-sessions-request.js";
export {
  v1SpacesProjectsDevEnvironmentsIdRequestSchema,
  type V1SpacesProjectsDevEnvironmentsIdRequest,
} from "./models/v1-spaces-projects-dev-environments-id-request.js";
export {
  v1SpacesProjectsDevEnvironmentsIdSessionRequestSchema,
  type V1SpacesProjectsDevEnvironmentsIdSessionRequest,
} from "./models/v1-spaces-projects-dev-environments-id-session-request.js";
export {
  v1SpacesProjectsDevEnvironmentsIdStartRequestSchema,
  type V1SpacesProjectsDevEnvironmentsIdStartRequest,
} from "./models/v1-spaces-projects-dev-environments-id-start-request.js";
export {
  v1SpacesProjectsDevEnvironmentsRequestSchema,
  type V1SpacesProjectsDevEnvironmentsRequest,
} from "./models/v1-spaces-projects-dev-environments-request.js";
export {
  v1SpacesProjectsRequestSchema,
  type V1SpacesProjectsRequest,
} from "./models/v1-spaces-projects-request.js";
export {
  v1SpacesProjectsRequestListProjectsSchema,
  type V1SpacesProjectsRequestListProjects,
} from "./models/v1-spaces-projects-request-list-projects.js";
export {
  v1SpacesProjectsRequestUpdateProjectSchema,
  type V1SpacesProjectsRequestUpdateProject,
} from "./models/v1-spaces-projects-request-update-project.js";
export {
  v1SpacesProjectsSourceRepositoriesNameRequestSchema,
  type V1SpacesProjectsSourceRepositoriesNameRequest,
} from "./models/v1-spaces-projects-source-repositories-name-request.js";
export {
  v1SpacesProjectsSourceRepositoriesRequestSchema,
  type V1SpacesProjectsSourceRepositoriesRequest,
} from "./models/v1-spaces-projects-source-repositories-request.js";
export {
  v1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequestSchema,
  type V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequest,
} from "./models/v1-spaces-projects-source-repositories-source-repository-name-branches-name-request.js";
export {
  v1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesRequestSchema,
  type V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesRequest,
} from "./models/v1-spaces-projects-source-repositories-source-repository-name-branches-request.js";
export {
  v1SpacesProjectsWorkflowRunsRequestSchema,
  type V1SpacesProjectsWorkflowRunsRequest,
} from "./models/v1-spaces-projects-workflow-runs-request.js";
export {
  v1SpacesProjectsWorkflowRunsRequestListWorkflowRunsSchema,
  type V1SpacesProjectsWorkflowRunsRequestListWorkflowRuns,
} from "./models/v1-spaces-projects-workflow-runs-request-list-workflow-runs.js";
export {
  v1SpacesProjectsWorkflowsRequestSchema,
  type V1SpacesProjectsWorkflowsRequest,
} from "./models/v1-spaces-projects-workflows-request.js";
export { v1SpacesRequestSchema, type V1SpacesRequest } from "./models/v1-spaces-request.js";
export {
  v1SpacesRequestListSpacesSchema,
  type V1SpacesRequestListSpaces,
} from "./models/v1-spaces-request-list-spaces.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export { verifySessionResponseSchema, type VerifySessionResponse } from "./models/verify-session-response.js";
export { workflowDefinitionSchema, type WorkflowDefinition } from "./models/workflow-definition.js";
export {
  workflowDefinitionSummarySchema,
  type WorkflowDefinitionSummary,
} from "./models/workflow-definition-summary.js";
export { workflowRunSummarySchema, type WorkflowRunSummary } from "./models/workflow-run-summary.js";
export { workflowSummarySchema, type WorkflowSummary } from "./models/workflow-summary.js";

export {
  CoreError as AmazonCodecatalystError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
