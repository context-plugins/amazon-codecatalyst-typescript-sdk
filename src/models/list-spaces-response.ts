import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spaceSummarySchema, type SpaceSummary } from "./space-summary.js";

export type ListSpacesResponse = {
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Information about the spaces. */
  items?: SpaceSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSpacesResponseSchema: Schema<ListSpacesResponse> = s.object<ListSpacesResponse>(
  {
    nextToken: s.optional(s.string()),
    items: s.optional(s.array(s.lazy(() => spaceSummarySchema))),
  },
  { additionalProperties: s.json() },
);
