import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifySessionResponse = {
  /** The system-generated unique ID of the user in Amazon CodeCatalyst. */
  identity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifySessionResponseSchema: Schema<VerifySessionResponse> = s.object<VerifySessionResponse>(
  {
    identity: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
