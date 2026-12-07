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
import { getWorkflowResponseSchema, type GetWorkflowResponse } from "../models/get-workflow-response.js";
import {
  listWorkflowsResponseSchema,
  type ListWorkflowsResponse,
} from "../models/list-workflows-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  v1SpacesProjectsWorkflowsRequestSchema,
  type V1SpacesProjectsWorkflowsRequest,
} from "../models/v1-spaces-projects-workflows-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Workflow
   *
   * @remarks
   * Returns information about a workflow.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetWorkflowError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getWorkflow(
    request: Operations.GetWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWorkflowResponse, Operations.GetWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects/{projectName}/workflows/{id}"),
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
        success: { kind: "json", schema: getWorkflowResponseSchema },
        errorFactory: Operations.GetWorkflowError,
      },
      options,
    );
  }

  /**
   * List Workflows
   *
   * @remarks
   * Retrieves a list of workflows in a specified project.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListWorkflowsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkflows(
    request: Operations.ListWorkflowsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListWorkflowsResponse, Operations.ListWorkflowsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/spaces/{spaceName}/projects/{projectName}/workflows"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "spaceName", value: request.spaceName, schema: s.string() },
          { name: "projectName", value: request.projectName, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SpacesProjectsWorkflowsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listWorkflowsResponseSchema },
        errorFactory: Operations.ListWorkflowsError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type GetWorkflowRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The ID of the workflow. To rerieve a list of workflow IDs, use ListWorkflows. */
    id: string;
    /** The name of the project in the space. */
    projectName: string;
  };

  export class GetWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkflowError> = [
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

  export type ListWorkflowsRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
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
    body?: V1SpacesProjectsWorkflowsRequest;
  };

  export class ListWorkflowsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkflowsError> = [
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
