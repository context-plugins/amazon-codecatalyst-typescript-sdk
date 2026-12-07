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
  deleteDevEnvironmentResponseSchema,
  type DeleteDevEnvironmentResponse,
} from "../models/delete-dev-environment-response.js";
import {
  getDevEnvironmentResponseSchema,
  type GetDevEnvironmentResponse,
} from "../models/get-dev-environment-response.js";
import {
  listDevEnvironmentsResponseSchema,
  type ListDevEnvironmentsResponse,
} from "../models/list-dev-environments-response.js";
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
  updateDevEnvironmentResponseSchema,
  type UpdateDevEnvironmentResponse,
} from "../models/update-dev-environment-response.js";
import {
  v1SpacesDevEnvironmentsRequestSchema,
  type V1SpacesDevEnvironmentsRequest,
} from "../models/v1-spaces-dev-environments-request.js";
import {
  v1SpacesProjectsDevEnvironmentsIdRequestSchema,
  type V1SpacesProjectsDevEnvironmentsIdRequest,
} from "../models/v1-spaces-projects-dev-environments-id-request.js";
import {
  v1SpacesProjectsDevEnvironmentsRequestSchema,
  type V1SpacesProjectsDevEnvironmentsRequest,
} from "../models/v1-spaces-projects-dev-environments-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Devenvironments {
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
   * @throws {@link Devenvironments.CreateDevEnvironmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDevEnvironment(
    request: Devenvironments.CreateDevEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDevEnvironmentResponse, Devenvironments.CreateDevEnvironmentError> {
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
        errorFactory: Devenvironments.CreateDevEnvironmentError,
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
   * @throws {@link Devenvironments.DeleteDevEnvironmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDevEnvironment(
    request: Devenvironments.DeleteDevEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDevEnvironmentResponse, Devenvironments.DeleteDevEnvironmentError> {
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
        errorFactory: Devenvironments.DeleteDevEnvironmentError,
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
   * @throws {@link Devenvironments.GetDevEnvironmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDevEnvironment(
    request: Devenvironments.GetDevEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDevEnvironmentResponse, Devenvironments.GetDevEnvironmentError> {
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
        errorFactory: Devenvironments.GetDevEnvironmentError,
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
   * @throws {@link Devenvironments.ListDevEnvironmentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDevEnvironments(
    request: Devenvironments.ListDevEnvironmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDevEnvironmentsResponse, Devenvironments.ListDevEnvironmentsError> {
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
        errorFactory: Devenvironments.ListDevEnvironmentsError,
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
   * @throws {@link Devenvironments.UpdateDevEnvironmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDevEnvironment(
    request: Devenvironments.UpdateDevEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDevEnvironmentResponse, Devenvironments.UpdateDevEnvironmentError> {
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
        errorFactory: Devenvironments.UpdateDevEnvironmentError,
      },
      options,
    );
  }
}

export namespace Devenvironments {
  export type CreateDevEnvironmentRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    body?: V1SpacesProjectsDevEnvironmentsRequest;
  };

  export class CreateDevEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDevEnvironmentError> = [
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

  export type DeleteDevEnvironmentRequest = {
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

  export class DeleteDevEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDevEnvironmentError> = [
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

  export type GetDevEnvironmentRequest = {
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

  export class GetDevEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDevEnvironmentError> = [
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

  export type ListDevEnvironmentsRequest = {
    /** The name of the space. */
    spaceName: string;
    body?: V1SpacesDevEnvironmentsRequest;
  };

  export class ListDevEnvironmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDevEnvironmentsError> = [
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

  export type UpdateDevEnvironmentRequest = {
    /** The name of the space. */
    spaceName: string;
    /** The name of the project in the space. */
    projectName: string;
    /** The system-generated unique ID of the Dev Environment. */
    id: string;
    body?: V1SpacesProjectsDevEnvironmentsIdRequest;
  };

  export class UpdateDevEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDevEnvironmentError> = [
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
