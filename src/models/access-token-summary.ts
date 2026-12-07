import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessTokenSummary = {
  /** The system-generated ID of the personal access token. */
  id: string;
  /** The friendly name of the personal access token. */
  name: string;
  /**
   * The date and time when the personal access token will expire, in coordinated universal time
   * (UTC) timestamp format as specified in RFC 3339.
   */
  expiresTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessTokenSummarySchema: Schema<AccessTokenSummary> = s.object<AccessTokenSummary>(
  {
    id: s.string(),
    name: s.string(),
    expiresTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
