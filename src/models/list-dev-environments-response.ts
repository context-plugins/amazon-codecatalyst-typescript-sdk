import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { devEnvironmentSummarySchema, type DevEnvironmentSummary } from "./dev-environment-summary.js";

export type ListDevEnvironmentsResponse = {
  /** Information about the Dev Environments in a project. */
  items: DevEnvironmentSummary[];
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDevEnvironmentsResponseSchema: Schema<ListDevEnvironmentsResponse> =
  s.object<ListDevEnvironmentsResponse>(
    {
      items: s.array(s.lazy(() => devEnvironmentSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
