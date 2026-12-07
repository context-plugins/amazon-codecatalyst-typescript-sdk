import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserIdentity = {
  /**
   * The role assigned to the user in a Amazon CodeCatalyst space or project when the event
   * occurred.
   */
  userType: string;
  /** The ID of the Amazon CodeCatalyst service principal. */
  principalId: string;
  /** The display name of the user in Amazon CodeCatalyst. */
  userName?: string;
  /** The Amazon Web Services account number of the user in Amazon Web Services, if any. */
  awsAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIdentitySchema: Schema<UserIdentity> = s.object<UserIdentity>(
  {
    userType: s.string(),
    principalId: s.string(),
    userName: s.optional(s.string()),
    awsAccountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
