import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAccessTokenResponse = {
  /** The secret value of the personal access token. */
  secret: string;
  /** The friendly name of the personal access token. */
  name: string;
  /**
   * The date and time the personal access token expires, in coordinated universal time (UTC)
   * timestamp format as specified in RFC 3339. If not specified, the default is one year from
   * creation.
   */
  expiresTime: Date;
  /** The system-generated unique ID of the access token. */
  accessTokenId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAccessTokenResponseSchema: Schema<CreateAccessTokenResponse> =
  s.object<CreateAccessTokenResponse>(
    {
      secret: s.string(),
      name: s.string(),
      expiresTime: s.dateTime(),
      accessTokenId: s.string(),
    },
    { additionalProperties: s.json() },
  );
