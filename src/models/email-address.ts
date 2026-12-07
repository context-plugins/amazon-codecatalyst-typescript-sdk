import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailAddress = {
  /** The email address. */
  email?: string;
  /** Whether the email address has been verified. */
  verified?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailAddressSchema: Schema<EmailAddress> = s.object<EmailAddress>(
  {
    email: s.optional(s.string()),
    verified: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
