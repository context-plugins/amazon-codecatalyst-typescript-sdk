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
  getWorkflowRunResponseSchema,
  type GetWorkflowRunResponse,
} from "../models/get-workflow-run-response.js";
import {
  listWorkflowRunsResponseSchema,
  type ListWorkflowRunsResponse,
} from "../models/list-workflow-runs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startWorkflowRunResponseSchema,
  type StartWorkflowRunResponse,
} from "../models/start-workflow-run-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  v1SpacesProjectsWorkflowRunsRequestListWorkflowRunsSchema,
  type V1SpacesProjectsWorkflowRunsRequestListWorkflowRuns,
} from "../models/v1-spaces-projects-workflow-runs-request-list-workflow-runs.js";
import {
  v1SpacesProjectsWorkflowRunsRequestSchema,
  type V1SpacesProjectsWorkflowRunsRequest,
} from "../models/v1-spaces-projects-workflow-runs-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Workflowruns {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Workflow Run
   *
   * @remarks
   * Returns information about a specified run of a workflow.
   *
   * @returns Success
   *
   * @throws {@link Workflowruns.GetWorkflowRunError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getWorkflowRun(
    request: Workflowruns.GetWorkflowRunRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWorkflowRunResponse, Workflowruns.GetWorkflowRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects/{projectName}/workflowRuns/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWorkflowRunResponseSchema },
        errorFactory: Workflowruns.GetWorkflowRunError,
      },
      options,
    );
  }

  /**
   * List Workflow Runs
   *
   * @remarks
   * Retrieves a list of workflow runs of a specified workflow.
   *
   * @returns Success
   *
   * @throws {@link Workflowruns.ListWorkflowRunsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkflowRuns(
    request: Workflowruns.ListWorkflowRunsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListWorkflowRunsResponse, Workflowruns.ListWorkflowRunsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects/{projectName}/workflowRuns"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
        ],
        query: [
          { name: "workflowId", value: request.workflowId, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsWorkflowRunsRequestListWorkflowRunsSchema)),
        },
      },
      {
        success: { kind: "json", schema: listWorkflowRunsResponseSchema },
        errorFactory: Workflowruns.ListWorkflowRunsError,
      },
      options,
    );
  }

  /**
   * Start Workflow Run
   *
   * @remarks
   * Begins a run of a specified workflow.
   *
   * @returns Success
   *
   * @throws {@link Workflowruns.StartWorkflowRunError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startWorkflowRun(
    request: Workflowruns.StartWorkflowRunRequest,
    options?: RequestOptions,
  ): ApiPromise<StartWorkflowRunResponse, Workflowruns.StartWorkflowRunError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects/{projectName}/workflowRuns"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
        ],
        query: [{ name: "workflowId", value: request.workflowId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsWorkflowRunsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startWorkflowRunResponseSchema },
        errorFactory: Workflowruns.StartWorkflowRunError,
      },
      options,
    );
  }
}

export namespace Workflowruns {
  export type GetWorkflowRunRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The ID of the workflow run. To retrieve a list of workflow run IDs, use ListWorkflowRuns. */
    id: string;
    /** The name of the project in the space. */
    projectName: string;
  };

  export class GetWorkflowRunError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkflowRunError> = [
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

  export type ListWorkflowRunsRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The ID of the workflow. To retrieve a list of workflow IDs, use ListWorkflows. */
    workflowId?: string;
    /**
     * A token returned from a call to this API to indicate the next batch of results to return, if
     * any.
     */
    nextToken?: string;
    /**
     * The maximum number of results to show in a single call to this API. If the number of results
     * is larger than the number you specified, the response will include a NextToken element, which
     * you can use to obtain additional results.
     */
    maxResults?: number;
    body?: V1SpacesProjectsWorkflowRunsRequestListWorkflowRuns;
  };

  export class ListWorkflowRunsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkflowRunsError> = [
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

  export type StartWorkflowRunRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /**
     * The system-generated unique ID of the workflow. To retrieve a list of workflow IDs, use
     * ListWorkflows.
     */
    workflowId: string;
    body?: V1SpacesProjectsWorkflowRunsRequest;
  };

  export class StartWorkflowRunError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartWorkflowRunError> = [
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
