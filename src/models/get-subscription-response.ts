import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSubscriptionResponse = {
  /** The type of the billing plan for the space. */
  subscriptionType?: string;
  /** The display name of the Amazon Web Services account used for billing for the space. */
  awsAccountName?: string;
  /**
   * The type of the billing plan that the space will be changed to at the start of the next billing
   * cycle. This applies only to changes that reduce the functionality available for the space.
   * Billing plan changes that increase functionality are applied immediately. For more information,
   * see Pricing.
   */
  pendingSubscriptionType?: string;
  /**
   * The day and time the pending change will be applied to the space, in coordinated universal time
   * (UTC) timestamp format as specified in RFC 3339.
   */
  pendingSubscriptionStartTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSubscriptionResponseSchema: Schema<GetSubscriptionResponse> =
  s.object<GetSubscriptionResponse>(
    {
      subscriptionType: s.optional(s.string()),
      awsAccountName: s.optional(s.string()),
      pendingSubscriptionType: s.optional(s.string()),
      pendingSubscriptionStartTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
