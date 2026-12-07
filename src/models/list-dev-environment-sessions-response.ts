import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  devEnvironmentSessionSummarySchema,
  type DevEnvironmentSessionSummary,
} from "./dev-environment-session-summary.js";

export type ListDevEnvironmentSessionsResponse = {
  /** Information about each session retrieved in the list. */
  items: DevEnvironmentSessionSummary[];
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDevEnvironmentSessionsResponseSchema: Schema<ListDevEnvironmentSessionsResponse> =
  s.object<ListDevEnvironmentSessionsResponse>(
    {
      items: s.array(s.lazy(() => devEnvironmentSessionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
