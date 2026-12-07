import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessTokenSummarySchema, type AccessTokenSummary } from "./access-token-summary.js";

export type ListAccessTokensResponse = {
  /** A list of personal access tokens (PATs) associated with the calling user identity. */
  items: AccessTokenSummary[];
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccessTokensResponseSchema: Schema<ListAccessTokensResponse> =
  s.object<ListAccessTokensResponse>(
    {
      items: s.array(s.lazy(() => accessTokenSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
