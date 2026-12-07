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
  createAccessTokenResponseSchema,
  type CreateAccessTokenResponse,
} from "../models/create-access-token-response.js";
import {
  listAccessTokensResponseSchema,
  type ListAccessTokensResponse,
} from "../models/list-access-tokens-response.js";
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
  v1AccessTokensRequestListAccessTokensSchema,
  type V1AccessTokensRequestListAccessTokens,
} from "../models/v1-access-tokens-request-list-access-tokens.js";
import {
  v1AccessTokensRequestSchema,
  type V1AccessTokensRequest,
} from "../models/v1-access-tokens-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AccessTokens {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Access Token
   *
   * @remarks
   * Creates a personal access token (PAT) for the current user. A personal access token (PAT) is
   * similar to a password. It is associated with your user identity for use across all spaces and
   * projects in Amazon CodeCatalyst. You use PATs to access CodeCatalyst from resources that
   * include integrated development environments (IDEs) and Git-based source repositories. PATs
   * represent you in Amazon CodeCatalyst and you can manage them in your user settings.For more
   * information, see Managing personal access tokens in Amazon CodeCatalyst.
   *
   * @returns Success
   *
   * @throws {@link AccessTokens.CreateAccessTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAccessToken(
    request: AccessTokens.CreateAccessTokenRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAccessTokenResponse, AccessTokens.CreateAccessTokenError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/accessTokens"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1AccessTokensRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAccessTokenResponseSchema },
        errorFactory: AccessTokens.CreateAccessTokenError,
      },
      options,
    );
  }

  /**
   * Delete Access Token
   *
   * @remarks
   * Deletes a specified personal access token (PAT). A personal access token can only be deleted by
   * the user who created it.
   *
   * @returns Success
   *
   * @throws {@link AccessTokens.DeleteAccessTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAccessToken(
    request: AccessTokens.DeleteAccessTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AccessTokens.DeleteAccessTokenError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/accessTokens/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AccessTokens.DeleteAccessTokenError,
      },
      options,
    );
  }

  /**
   * List Access Tokens
   *
   * @remarks
   * Lists all personal access tokens (PATs) associated with the user who calls the API. You can
   * only list PATs associated with your Amazon Web Services Builder ID.
   *
   * @returns Success
   *
   * @throws {@link AccessTokens.ListAccessTokensError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecatalystError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccessTokens(
    request: AccessTokens.ListAccessTokensRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAccessTokensResponse, AccessTokens.ListAccessTokensError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/accessTokens"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1AccessTokensRequestListAccessTokensSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAccessTokensResponseSchema },
        errorFactory: AccessTokens.ListAccessTokensError,
      },
      options,
    );
  }
}

export namespace AccessTokens {
  export type CreateAccessTokenRequest = {
    body?: V1AccessTokensRequest;
  };

  export class CreateAccessTokenError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAccessTokenError> = [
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

  export type DeleteAccessTokenRequest = {
    /**
     * The ID of the personal access token to delete. You can find the IDs of all PATs associated
     * with your Amazon Web Services Builder ID in a space by calling ListAccessTokens.
     */
    id: string;
  };

  export class DeleteAccessTokenError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessTokenError> = [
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

  export type ListAccessTokensRequest = {
    body?: V1AccessTokensRequestListAccessTokens;
  };

  export class ListAccessTokensError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccessTokensError> = [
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
