import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createDevEnvironmentResponseSchema,
  type CreateDevEnvironmentResponse,
} from "../models/create-dev-environment-response.js";
import {
  createProjectResponseSchema,
  type CreateProjectResponse,
} from "../models/create-project-response.js";
import {
  createSourceRepositoryBranchResponseSchema,
  type CreateSourceRepositoryBranchResponse,
} from "../models/create-source-repository-branch-response.js";
import {
  createSourceRepositoryResponseSchema,
  type CreateSourceRepositoryResponse,
} from "../models/create-source-repository-response.js";
import {
  deleteDevEnvironmentResponseSchema,
  type DeleteDevEnvironmentResponse,
} from "../models/delete-dev-environment-response.js";
import {
  deleteProjectResponseSchema,
  type DeleteProjectResponse,
} from "../models/delete-project-response.js";
import {
  deleteSourceRepositoryResponseSchema,
  type DeleteSourceRepositoryResponse,
} from "../models/delete-source-repository-response.js";
import { deleteSpaceResponseSchema, type DeleteSpaceResponse } from "../models/delete-space-response.js";
import {
  getDevEnvironmentResponseSchema,
  type GetDevEnvironmentResponse,
} from "../models/get-dev-environment-response.js";
import { getProjectResponseSchema, type GetProjectResponse } from "../models/get-project-response.js";
import {
  getSourceRepositoryCloneUrlsResponseSchema,
  type GetSourceRepositoryCloneUrlsResponse,
} from "../models/get-source-repository-clone-urls-response.js";
import {
  getSourceRepositoryResponseSchema,
  type GetSourceRepositoryResponse,
} from "../models/get-source-repository-response.js";
import { getSpaceResponseSchema, type GetSpaceResponse } from "../models/get-space-response.js";
import {
  getSubscriptionResponseSchema,
  type GetSubscriptionResponse,
} from "../models/get-subscription-response.js";
import {
  listDevEnvironmentSessionsResponseSchema,
  type ListDevEnvironmentSessionsResponse,
} from "../models/list-dev-environment-sessions-response.js";
import {
  listDevEnvironmentsResponseSchema,
  type ListDevEnvironmentsResponse,
} from "../models/list-dev-environments-response.js";
import {
  listEventLogsResponseSchema,
  type ListEventLogsResponse,
} from "../models/list-event-logs-response.js";
import { listProjectsResponseSchema, type ListProjectsResponse } from "../models/list-projects-response.js";
import {
  listSourceRepositoriesResponseSchema,
  type ListSourceRepositoriesResponse,
} from "../models/list-source-repositories-response.js";
import {
  listSourceRepositoryBranchesResponseSchema,
  type ListSourceRepositoryBranchesResponse,
} from "../models/list-source-repository-branches-response.js";
import { listSpacesResponseSchema, type ListSpacesResponse } from "../models/list-spaces-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startDevEnvironmentResponseSchema,
  type StartDevEnvironmentResponse,
} from "../models/start-dev-environment-response.js";
import {
  startDevEnvironmentSessionResponseSchema,
  type StartDevEnvironmentSessionResponse,
} from "../models/start-dev-environment-session-response.js";
import {
  stopDevEnvironmentResponseSchema,
  type StopDevEnvironmentResponse,
} from "../models/stop-dev-environment-response.js";
import {
  stopDevEnvironmentSessionResponseSchema,
  type StopDevEnvironmentSessionResponse,
} from "../models/stop-dev-environment-session-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateDevEnvironmentResponseSchema,
  type UpdateDevEnvironmentResponse,
} from "../models/update-dev-environment-response.js";
import {
  updateProjectResponseSchema,
  type UpdateProjectResponse,
} from "../models/update-project-response.js";
import { updateSpaceResponseSchema, type UpdateSpaceResponse } from "../models/update-space-response.js";
import {
  v1SpacesDevEnvironmentsRequestSchema,
  type V1SpacesDevEnvironmentsRequest,
} from "../models/v1-spaces-dev-environments-request.js";
import {
  v1SpacesEventLogsRequestSchema,
  type V1SpacesEventLogsRequest,
} from "../models/v1-spaces-event-logs-request.js";
import {
  v1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequestSchema,
  type V1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequest,
} from "../models/v1-spaces-projects-dev-environments-dev-environment-id-sessions-request.js";
import {
  v1SpacesProjectsDevEnvironmentsIdRequestSchema,
  type V1SpacesProjectsDevEnvironmentsIdRequest,
} from "../models/v1-spaces-projects-dev-environments-id-request.js";
import {
  v1SpacesProjectsDevEnvironmentsIdSessionRequestSchema,
  type V1SpacesProjectsDevEnvironmentsIdSessionRequest,
} from "../models/v1-spaces-projects-dev-environments-id-session-request.js";
import {
  v1SpacesProjectsDevEnvironmentsIdStartRequestSchema,
  type V1SpacesProjectsDevEnvironmentsIdStartRequest,
} from "../models/v1-spaces-projects-dev-environments-id-start-request.js";
import {
  v1SpacesProjectsDevEnvironmentsRequestSchema,
  type V1SpacesProjectsDevEnvironmentsRequest,
} from "../models/v1-spaces-projects-dev-environments-request.js";
import {
  v1SpacesProjectsRequestListProjectsSchema,
  type V1SpacesProjectsRequestListProjects,
} from "../models/v1-spaces-projects-request-list-projects.js";
import {
  v1SpacesProjectsRequestUpdateProjectSchema,
  type V1SpacesProjectsRequestUpdateProject,
} from "../models/v1-spaces-projects-request-update-project.js";
import {
  v1SpacesProjectsRequestSchema,
  type V1SpacesProjectsRequest,
} from "../models/v1-spaces-projects-request.js";
import {
  v1SpacesProjectsSourceRepositoriesNameRequestSchema,
  type V1SpacesProjectsSourceRepositoriesNameRequest,
} from "../models/v1-spaces-projects-source-repositories-name-request.js";
import {
  v1SpacesProjectsSourceRepositoriesRequestSchema,
  type V1SpacesProjectsSourceRepositoriesRequest,
} from "../models/v1-spaces-projects-source-repositories-request.js";
import {
  v1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequestSchema,
  type V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequest,
} from "../models/v1-spaces-projects-source-repositories-source-repository-name-branches-name-request.js";
import {
  v1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesRequestSchema,
  type V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesRequest,
} from "../models/v1-spaces-projects-source-repositories-source-repository-name-branches-request.js";
import {
  v1SpacesRequestListSpacesSchema,
  type V1SpacesRequestListSpaces,
} from "../models/v1-spaces-request-list-spaces.js";
import { v1SpacesRequestSchema, type V1SpacesRequest } from "../models/v1-spaces-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Spaces {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dev Environment
   *
   * @remarks
   * Creates a Dev Environment in Amazon CodeCatalyst, a cloud-based development environment that
   * you can use to quickly work on the code stored in the source repositories of your project. When
   * created in the Amazon CodeCatalyst console, by default a Dev Environment is configured to have
   * a 2 core processor, 4GB of RAM, and 16GB of persistent storage. None of these defaults apply to
   * a Dev Environment created programmatically.
   *
   * @returns Success
   *
   * @throws {@link Spaces.CreateDevEnvironment2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDevEnvironment2(
    request: Spaces.CreateDevEnvironment2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateDevEnvironmentResponse, Spaces.CreateDevEnvironment2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects/{projectName}/devEnvironments"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsDevEnvironmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDevEnvironmentResponseSchema },
        errorFactory: Spaces.CreateDevEnvironment2Error,
      },
      options,
    );
  }

  /**
   * Create Project
   *
   * @remarks
   * Creates a project in a specified space.
   *
   * @returns Success
   *
   * @throws {@link Spaces.CreateProjectError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProject(
    request: Spaces.CreateProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateProjectResponse, Spaces.CreateProjectError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "spaceName", value: request.spaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProjectResponseSchema },
        errorFactory: Spaces.CreateProjectError,
      },
      options,
    );
  }

  /**
   * Create Source Repository
   *
   * @remarks
   * Creates an empty Git-based source repository in a specified project. The repository is created
   * with an initial empty commit with a default branch named main.
   *
   * @returns Success
   *
   * @throws {@link Spaces.CreateSourceRepositoryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSourceRepository(
    request: Spaces.CreateSourceRepositoryRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSourceRepositoryResponse, Spaces.CreateSourceRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{name}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsSourceRepositoriesNameRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSourceRepositoryResponseSchema },
        errorFactory: Spaces.CreateSourceRepositoryError,
      },
      options,
    );
  }

  /**
   * Create Source Repository Branch
   *
   * @remarks
   * Creates a branch in a specified source repository in Amazon CodeCatalyst. This API only creates
   * a branch in a source repository hosted in Amazon CodeCatalyst. You cannot use this API to
   * create a branch in a linked repository.
   *
   * @returns Success
   *
   * @throws {@link Spaces.CreateSourceRepositoryBranchError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSourceRepositoryBranch(
    request: Spaces.CreateSourceRepositoryBranchRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSourceRepositoryBranchResponse, Spaces.CreateSourceRepositoryBranchError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{sourceRepositoryName}/branches/{name}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "sourceRepositoryName", value: request.sourceRepositoryName, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => v1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: createSourceRepositoryBranchResponseSchema },
        errorFactory: Spaces.CreateSourceRepositoryBranchError,
      },
      options,
    );
  }

  /**
   * Delete Dev Environment
   *
   * @remarks
   * Deletes a Dev Environment.
   *
   * @returns Success
   *
   * @throws {@link Spaces.DeleteDevEnvironment2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDevEnvironment2(
    request: Spaces.DeleteDevEnvironment2Request,
    options?: RequestOptions,
  ): ApiPromise<DeleteDevEnvironmentResponse, Spaces.DeleteDevEnvironment2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDevEnvironmentResponseSchema },
        errorFactory: Spaces.DeleteDevEnvironment2Error,
      },
      options,
    );
  }

  /**
   * Delete Project
   *
   * @remarks
   * Deletes a project in a space.
   *
   * @returns Success
   *
   * @throws {@link Spaces.DeleteProjectError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProject(
    request: Spaces.DeleteProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteProjectResponse, Spaces.DeleteProjectError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteProjectResponseSchema },
        errorFactory: Spaces.DeleteProjectError,
      },
      options,
    );
  }

  /**
   * Delete Source Repository
   *
   * @remarks
   * Deletes a source repository in Amazon CodeCatalyst. You cannot use this API to delete a linked
   * repository. It can only be used to delete a Amazon CodeCatalyst source repository.
   *
   * @returns Success
   *
   * @throws {@link Spaces.DeleteSourceRepositoryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSourceRepository(
    request: Spaces.DeleteSourceRepositoryRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteSourceRepositoryResponse, Spaces.DeleteSourceRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{name}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteSourceRepositoryResponseSchema },
        errorFactory: Spaces.DeleteSourceRepositoryError,
      },
      options,
    );
  }

  /**
   * Delete Space
   *
   * @remarks
   * Deletes a space. Deleting a space cannot be undone. Additionally, since space names must be
   * unique across Amazon CodeCatalyst, you cannot reuse names of deleted spaces.
   *
   * @returns Success
   *
   * @throws {@link Spaces.DeleteSpaceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSpace(
    request: Spaces.DeleteSpaceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteSpaceResponse, Spaces.DeleteSpaceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/spaces/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteSpaceResponseSchema },
        errorFactory: Spaces.DeleteSpaceError,
      },
      options,
    );
  }

  /**
   * Get Dev Environment
   *
   * @remarks
   * Returns information about a Dev Environment for a source repository in a project. Dev
   * Environments are specific to the user who creates them.
   *
   * @returns Success
   *
   * @throws {@link Spaces.GetDevEnvironment2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDevEnvironment2(
    request: Spaces.GetDevEnvironment2Request,
    options?: RequestOptions,
  ): ApiPromise<GetDevEnvironmentResponse, Spaces.GetDevEnvironment2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDevEnvironmentResponseSchema },
        errorFactory: Spaces.GetDevEnvironment2Error,
      },
      options,
    );
  }

  /**
   * Get Project
   *
   * @remarks
   * Returns information about a project.
   *
   * @returns Success
   *
   * @throws {@link Spaces.GetProjectError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getProject(
    request: Spaces.GetProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<GetProjectResponse, Spaces.GetProjectError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getProjectResponseSchema },
        errorFactory: Spaces.GetProjectError,
      },
      options,
    );
  }

  /**
   * Get Source Repository
   *
   * @remarks
   * Returns information about a source repository.
   *
   * @returns Success
   *
   * @throws {@link Spaces.GetSourceRepositoryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSourceRepository(
    request: Spaces.GetSourceRepositoryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSourceRepositoryResponse, Spaces.GetSourceRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{name}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSourceRepositoryResponseSchema },
        errorFactory: Spaces.GetSourceRepositoryError,
      },
      options,
    );
  }

  /**
   * Get Source Repository Clone Urls
   *
   * @remarks
   * Returns information about the URLs that can be used with a Git client to clone a source
   * repository.
   *
   * @returns Success
   *
   * @throws {@link Spaces.GetSourceRepositoryCloneUrlsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSourceRepositoryCloneUrls(
    request: Spaces.GetSourceRepositoryCloneUrlsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSourceRepositoryCloneUrlsResponse, Spaces.GetSourceRepositoryCloneUrlsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{sourceRepositoryName}/cloneUrls",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "sourceRepositoryName", value: request.sourceRepositoryName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSourceRepositoryCloneUrlsResponseSchema },
        errorFactory: Spaces.GetSourceRepositoryCloneUrlsError,
      },
      options,
    );
  }

  /**
   * Get Space
   *
   * @remarks
   * Returns information about an space.
   *
   * @returns Success
   *
   * @throws {@link Spaces.GetSpaceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSpace(
    request: Spaces.GetSpaceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSpaceResponse, Spaces.GetSpaceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/spaces/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSpaceResponseSchema },
        errorFactory: Spaces.GetSpaceError,
      },
      options,
    );
  }

  /**
   * Get Subscription
   *
   * @remarks
   * Returns information about the Amazon Web Services account used for billing purposes and the
   * billing plan for the space.
   *
   * @returns Success
   *
   * @throws {@link Spaces.GetSubscriptionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSubscription(
    request: Spaces.GetSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSubscriptionResponse, Spaces.GetSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/subscription"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "spaceName", value: request.spaceName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSubscriptionResponseSchema },
        errorFactory: Spaces.GetSubscriptionError,
      },
      options,
    );
  }

  /**
   * List Dev Environment Sessions
   *
   * @remarks
   * Retrieves a list of active sessions for a Dev Environment in a project.
   *
   * @returns Success
   *
   * @throws {@link Spaces.ListDevEnvironmentSessions2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDevEnvironmentSessions2(
    request: Spaces.ListDevEnvironmentSessions2Request,
    options?: RequestOptions,
  ): ApiPromise<ListDevEnvironmentSessionsResponse, Spaces.ListDevEnvironmentSessions2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{devEnvironmentId}/sessions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "devEnvironmentId", value: request.devEnvironmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => v1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: listDevEnvironmentSessionsResponseSchema },
        errorFactory: Spaces.ListDevEnvironmentSessions2Error,
      },
      options,
    );
  }

  /**
   * List Dev Environments
   *
   * @remarks
   * Retrieves a list of Dev Environments in a project.
   *
   * @returns Success
   *
   * @throws {@link Spaces.ListDevEnvironments2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDevEnvironments2(
    request: Spaces.ListDevEnvironments2Request,
    options?: RequestOptions,
  ): ApiPromise<ListDevEnvironmentsResponse, Spaces.ListDevEnvironments2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/devEnvironments"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "spaceName", value: request.spaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesDevEnvironmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDevEnvironmentsResponseSchema },
        errorFactory: Spaces.ListDevEnvironments2Error,
      },
      options,
    );
  }

  /**
   * List Event Logs
   *
   * @remarks
   * Retrieves a list of events that occurred during a specific time in a space. You can use these
   * events to audit user and system activity in a space. For more information, see Monitoring in
   * the Amazon CodeCatalyst User Guide. ListEventLogs guarantees events for the last 30 days in a
   * given space. You can also view and retrieve a list of management events over the last 90 days
   * for Amazon CodeCatalyst in the CloudTrail console by viewing Event history, or by creating a
   * trail to create and maintain a record of events that extends past 90 days. For more
   * information, see Working with CloudTrail Event History and Working with CloudTrail trails.
   *
   * @returns Success
   *
   * @throws {@link Spaces.ListEventLogsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEventLogs(
    request: Spaces.ListEventLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEventLogsResponse, Spaces.ListEventLogsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/eventLogs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "spaceName", value: request.spaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesEventLogsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listEventLogsResponseSchema },
        errorFactory: Spaces.ListEventLogsError,
      },
      options,
    );
  }

  /**
   * List Projects
   *
   * @remarks
   * Retrieves a list of projects.
   *
   * @returns Success
   *
   * @throws {@link Spaces.ListProjectsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProjects(
    request: Spaces.ListProjectsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProjectsResponse, Spaces.ListProjectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "spaceName", value: request.spaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsRequestListProjectsSchema)),
        },
      },
      {
        success: { kind: "json", schema: listProjectsResponseSchema },
        errorFactory: Spaces.ListProjectsError,
      },
      options,
    );
  }

  /**
   * List Source Repositories
   *
   * @remarks
   * Retrieves a list of source repositories in a project.
   *
   * @returns Success
   *
   * @throws {@link Spaces.ListSourceRepositoriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSourceRepositories(
    request: Spaces.ListSourceRepositoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSourceRepositoriesResponse, Spaces.ListSourceRepositoriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsSourceRepositoriesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listSourceRepositoriesResponseSchema },
        errorFactory: Spaces.ListSourceRepositoriesError,
      },
      options,
    );
  }

  /**
   * List Source Repository Branches
   *
   * @remarks
   * Retrieves a list of branches in a specified source repository.
   *
   * @returns Success
   *
   * @throws {@link Spaces.ListSourceRepositoryBranchesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSourceRepositoryBranches(
    request: Spaces.ListSourceRepositoryBranchesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSourceRepositoryBranchesResponse, Spaces.ListSourceRepositoryBranchesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/sourceRepositories/{sourceRepositoryName}/branches",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "sourceRepositoryName", value: request.sourceRepositoryName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => v1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: listSourceRepositoryBranchesResponseSchema },
        errorFactory: Spaces.ListSourceRepositoryBranchesError,
      },
      options,
    );
  }

  /**
   * List Spaces
   *
   * @remarks
   * Retrieves a list of spaces.
   *
   * @returns Success
   *
   * @throws {@link Spaces.ListSpacesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSpaces(
    request: Spaces.ListSpacesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSpacesResponse, Spaces.ListSpacesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/spaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesRequestListSpacesSchema)),
        },
      },
      {
        success: { kind: "json", schema: listSpacesResponseSchema },
        errorFactory: Spaces.ListSpacesError,
      },
      options,
    );
  }

  /**
   * Start Dev Environment
   *
   * @remarks
   * Starts a specified Dev Environment and puts it into an active state.
   *
   * @returns Success
   *
   * @throws {@link Spaces.StartDevEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDevEnvironment(
    request: Spaces.StartDevEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<StartDevEnvironmentResponse, Spaces.StartDevEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}/start",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsDevEnvironmentsIdStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startDevEnvironmentResponseSchema },
        errorFactory: Spaces.StartDevEnvironmentError,
      },
      options,
    );
  }

  /**
   * Start Dev Environment Session
   *
   * @remarks
   * Starts a session for a specified Dev Environment.
   *
   * @returns Success
   *
   * @throws {@link Spaces.StartDevEnvironmentSession2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDevEnvironmentSession2(
    request: Spaces.StartDevEnvironmentSession2Request,
    options?: RequestOptions,
  ): ApiPromise<StartDevEnvironmentSessionResponse, Spaces.StartDevEnvironmentSession2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}/session",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsDevEnvironmentsIdSessionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startDevEnvironmentSessionResponseSchema },
        errorFactory: Spaces.StartDevEnvironmentSession2Error,
      },
      options,
    );
  }

  /**
   * Stop Dev Environment
   *
   * @remarks
   * Pauses a specified Dev Environment and places it in a non-running state. Stopped Dev
   * Environments do not consume compute minutes.
   *
   * @returns Success
   *
   * @throws {@link Spaces.StopDevEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopDevEnvironment(
    request: Spaces.StopDevEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<StopDevEnvironmentResponse, Spaces.StopDevEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}/stop",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopDevEnvironmentResponseSchema },
        errorFactory: Spaces.StopDevEnvironmentError,
      },
      options,
    );
  }

  /**
   * Stop Dev Environment Session
   *
   * @remarks
   * Stops a session for a specified Dev Environment.
   *
   * @returns Success
   *
   * @throws {@link Spaces.StopDevEnvironmentSession2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopDevEnvironmentSession2(
    request: Spaces.StopDevEnvironmentSession2Request,
    options?: RequestOptions,
  ): ApiPromise<StopDevEnvironmentSessionResponse, Spaces.StopDevEnvironmentSession2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}/session/{sessionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
          { name: "sessionId", value: request.sessionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopDevEnvironmentSessionResponseSchema },
        errorFactory: Spaces.StopDevEnvironmentSession2Error,
      },
      options,
    );
  }

  /**
   * Update Dev Environment
   *
   * @remarks
   * Changes one or more values for a Dev Environment. Updating certain values of the Dev
   * Environment will cause a restart.
   *
   * @returns Success
   *
   * @throws {@link Spaces.UpdateDevEnvironment2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDevEnvironment2(
    request: Spaces.UpdateDevEnvironment2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateDevEnvironmentResponse, Spaces.UpdateDevEnvironment2Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v1/spaces/{spaceName}/projects/{projectName}/devEnvironments/{id}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsDevEnvironmentsIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDevEnvironmentResponseSchema },
        errorFactory: Spaces.UpdateDevEnvironment2Error,
      },
      options,
    );
  }

  /**
   * Update Project
   *
   * @remarks
   * Changes one or more values for a project.
   *
   * @returns Success
   *
   * @throws {@link Spaces.UpdateProjectError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProject(
    request: Spaces.UpdateProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateProjectResponse, Spaces.UpdateProjectError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsRequestUpdateProjectSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateProjectResponseSchema },
        errorFactory: Spaces.UpdateProjectError,
      },
      options,
    );
  }

  /**
   * Update Space
   *
   * @remarks
   * Changes one or more values for a space.
   *
   * @returns Success
   *
   * @throws {@link Spaces.UpdateSpaceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSpace(
    request: Spaces.UpdateSpaceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSpaceResponse, Spaces.UpdateSpaceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v1/spaces/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => v1SpacesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: updateSpaceResponseSchema },
        errorFactory: Spaces.UpdateSpaceError,
      },
      options,
    );
  }
}

export namespace Spaces {
  export type CreateDevEnvironment2Request = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    body?: V1SpacesProjectsDevEnvironmentsRequest;
  };

  export class CreateDevEnvironment2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDevEnvironment2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateProjectRequest = {
    /** The name of the space. */
    spaceName: string;
    body?: V1SpacesProjectsRequest;
  };

  export class CreateProjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProjectError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateSourceRepositoryRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /**
     * The name of the source repository. For more information about name requirements, see Quotas
     * for source repositories.
     */
    name: string;
    body?: V1SpacesProjectsSourceRepositoriesNameRequest;
  };

  export class CreateSourceRepositoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSourceRepositoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateSourceRepositoryBranchRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The name of the repository where you want to create a branch. */
    sourceRepositoryName: string;
    /** The name for the branch you're creating. */
    name: string;
    body?: V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequest;
  };

  export class CreateSourceRepositoryBranchError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSourceRepositoryBranchError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteDevEnvironment2Request = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /**
     * The system-generated unique ID of the Dev Environment you want to delete. To retrieve a list
     * of Dev Environment IDs, use ListDevEnvironments.
     */
    id: string;
  };

  export class DeleteDevEnvironment2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDevEnvironment2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteProjectRequest = {
    /** The name of the space. */
    spaceName: string;
    /**
     * The name of the project in the space. To retrieve a list of project names, use ListProjects.
     */
    name: string;
  };

  export class DeleteProjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProjectError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteSourceRepositoryRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The name of the source repository. */
    name: string;
  };

  export class DeleteSourceRepositoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSourceRepositoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteSpaceRequest = {
    /** The name of the space. To retrieve a list of space names, use ListSpaces. */
    name: string;
  };

  export class DeleteSpaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSpaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetDevEnvironment2Request = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /**
     * The system-generated unique ID of the Dev Environment for which you want to view information.
     * To retrieve a list of Dev Environment IDs, use ListDevEnvironments.
     */
    id: string;
  };

  export class GetDevEnvironment2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDevEnvironment2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetProjectRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    name: string;
  };

  export class GetProjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProjectError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetSourceRepositoryRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The name of the source repository. */
    name: string;
  };

  export class GetSourceRepositoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSourceRepositoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetSourceRepositoryCloneUrlsRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The name of the source repository. */
    sourceRepositoryName: string;
  };

  export class GetSourceRepositoryCloneUrlsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSourceRepositoryCloneUrlsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetSpaceRequest = {
    /** The name of the space. */
    name: string;
  };

  export class GetSpaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSpaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetSubscriptionRequest = {
    /** The name of the space. */
    spaceName: string;
  };

  export class GetSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSubscriptionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListDevEnvironmentSessions2Request = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The system-generated unique ID of the Dev Environment. */
    devEnvironmentId: string;
    body?: V1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequest;
  };

  export class ListDevEnvironmentSessions2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDevEnvironmentSessions2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListDevEnvironments2Request = {
    /** The name of the space. */
    spaceName: string;
    body?: V1SpacesDevEnvironmentsRequest;
  };

  export class ListDevEnvironments2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDevEnvironments2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListEventLogsRequest = {
    /** The name of the space. */
    spaceName: string;
    body?: V1SpacesEventLogsRequest;
  };

  export class ListEventLogsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventLogsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListProjectsRequest = {
    /** The name of the space. */
    spaceName: string;
    body?: V1SpacesProjectsRequestListProjects;
  };

  export class ListProjectsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProjectsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListSourceRepositoriesRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    body?: V1SpacesProjectsSourceRepositoriesRequest;
  };

  export class ListSourceRepositoriesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSourceRepositoriesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListSourceRepositoryBranchesRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The name of the source repository. */
    sourceRepositoryName: string;
    body?: V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesRequest;
  };

  export class ListSourceRepositoryBranchesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSourceRepositoryBranchesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListSpacesRequest = {
    body?: V1SpacesRequestListSpaces;
  };

  export class ListSpacesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSpacesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartDevEnvironmentRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The system-generated unique ID of the Dev Environment. */
    id: string;
    body?: V1SpacesProjectsDevEnvironmentsIdStartRequest;
  };

  export class StartDevEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDevEnvironmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartDevEnvironmentSession2Request = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The system-generated unique ID of the Dev Environment. */
    id: string;
    body?: V1SpacesProjectsDevEnvironmentsIdSessionRequest;
  };

  export class StartDevEnvironmentSession2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDevEnvironmentSession2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StopDevEnvironmentRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The system-generated unique ID of the Dev Environment. */
    id: string;
  };

  export class StopDevEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopDevEnvironmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StopDevEnvironmentSession2Request = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /**
     * The system-generated unique ID of the Dev Environment. To obtain this ID, use
     * ListDevEnvironments.
     */
    id: string;
    /**
     * The system-generated unique ID of the Dev Environment session. This ID is returned by
     * StartDevEnvironmentSession.
     */
    sessionId: string;
  };

  export class StopDevEnvironmentSession2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopDevEnvironmentSession2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateDevEnvironment2Request = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The system-generated unique ID of the Dev Environment. */
    id: string;
    body?: V1SpacesProjectsDevEnvironmentsIdRequest;
  };

  export class UpdateDevEnvironment2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDevEnvironment2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateProjectRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project. */
    name: string;
    body?: V1SpacesProjectsRequestUpdateProject;
  };

  export class UpdateProjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProjectError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateSpaceRequest = {
    /** The name of the space. */
    name: string;
    body?: V1SpacesRequest;
  };

  export class UpdateSpaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSpaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
