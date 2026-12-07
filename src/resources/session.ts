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
  listDevEnvironmentSessionsResponseSchema,
  type ListDevEnvironmentSessionsResponse,
} from "../models/list-dev-environment-sessions-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startDevEnvironmentSessionResponseSchema,
  type StartDevEnvironmentSessionResponse,
} from "../models/start-dev-environment-session-response.js";
import {
  stopDevEnvironmentSessionResponseSchema,
  type StopDevEnvironmentSessionResponse,
} from "../models/stop-dev-environment-session-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  v1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequestSchema,
  type V1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequest,
} from "../models/v1-spaces-projects-dev-environments-dev-environment-id-sessions-request.js";
import {
  v1SpacesProjectsDevEnvironmentsIdSessionRequestSchema,
  type V1SpacesProjectsDevEnvironmentsIdSessionRequest,
} from "../models/v1-spaces-projects-dev-environments-id-session-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  verifySessionResponseSchema,
  type VerifySessionResponse,
} from "../models/verify-session-response.js";
import type { Servers } from "../servers.js";

export class Session {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Dev Environment Sessions
   *
   * @remarks
   * Retrieves a list of active sessions for a Dev Environment in a project.
   *
   * @returns Success
   *
   * @throws {@link Session.ListDevEnvironmentSessionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDevEnvironmentSessions(
    request: Session.ListDevEnvironmentSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDevEnvironmentSessionsResponse, Session.ListDevEnvironmentSessionsError> {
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
        errorFactory: Session.ListDevEnvironmentSessionsError,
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
   * @throws {@link Session.StartDevEnvironmentSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDevEnvironmentSession(
    request: Session.StartDevEnvironmentSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<StartDevEnvironmentSessionResponse, Session.StartDevEnvironmentSessionError> {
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
        errorFactory: Session.StartDevEnvironmentSessionError,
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
   * @throws {@link Session.StopDevEnvironmentSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopDevEnvironmentSession(
    request: Session.StopDevEnvironmentSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<StopDevEnvironmentSessionResponse, Session.StopDevEnvironmentSessionError> {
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
        errorFactory: Session.StopDevEnvironmentSessionError,
      },
      options,
    );
  }

  /**
   * Verify Session
   *
   * @remarks
   * Verifies whether the calling user has a valid Amazon CodeCatalyst login and session. If
   * successful, this returns the ID of the user in Amazon CodeCatalyst.
   *
   * @returns Success
   *
   * @throws {@link Session.VerifySessionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  verifySession(options?: RequestOptions): ApiPromise<VerifySessionResponse, Session.VerifySessionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/session"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: verifySessionResponseSchema },
        errorFactory: Session.VerifySessionError,
      },
      options,
    );
  }
}

export namespace Session {
  export type ListDevEnvironmentSessionsRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The system-generated unique ID of the Dev Environment. */
    devEnvironmentId: string;
    body?: V1SpacesProjectsDevEnvironmentsDevEnvironmentIdSessionsRequest;
  };

  export class ListDevEnvironmentSessionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDevEnvironmentSessionsError> = [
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

  export type StartDevEnvironmentSessionRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The system-generated unique ID of the Dev Environment. */
    id: string;
    body?: V1SpacesProjectsDevEnvironmentsIdSessionRequest;
  };

  export class StartDevEnvironmentSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDevEnvironmentSessionError> = [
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

  export type StopDevEnvironmentSessionRequest = {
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

  export class StopDevEnvironmentSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopDevEnvironmentSessionError> = [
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

  export class VerifySessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<VerifySessionError> = [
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
