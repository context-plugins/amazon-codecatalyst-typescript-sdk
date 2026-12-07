import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressSchema, type EmailAddress } from "./email-address.js";

export type GetUserDetailsResponse = {
  /** The system-generated unique ID of the user. */
  userId?: string;
  /** The name of the user as displayed in Amazon CodeCatalyst. */
  userName?: string;
  /** The friendly name displayed for the user in Amazon CodeCatalyst. */
  displayName?: string;
  primaryEmail?: EmailAddress;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUserDetailsResponseSchema: Schema<GetUserDetailsResponse> = s.object<GetUserDetailsResponse>(
  {
    userId: s.optional(s.string()),
    userName: s.optional(s.string()),
    displayName: s.optional(s.string()),
    primaryEmail: s.optional(s.lazy(() => emailAddressSchema)),
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
