import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1AccessTokensRequest = {
  /** The friendly name of the personal access token. */
  name: string;
  /**
   * The date and time the personal access token expires, in coordinated universal time (UTC)
   * timestamp format as specified in RFC 3339.
   */
  expiresTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1AccessTokensRequestSchema: Schema<V1AccessTokensRequest> = s.object<V1AccessTokensRequest>(
  {
    name: s.string(),
    expiresTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
