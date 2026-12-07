import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectSummarySchema, type ProjectSummary } from "./project-summary.js";

export type ListProjectsResponse = {
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Information about the projects. */
  items?: ProjectSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProjectsResponseSchema: Schema<ListProjectsResponse> = s.object<ListProjectsResponse>(
  {
    nextToken: s.optional(s.string()),
    items: s.optional(s.array(s.lazy(() => projectSummarySchema))),
  },
  { additionalProperties: s.json() },
);
