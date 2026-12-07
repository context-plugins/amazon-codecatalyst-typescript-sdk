import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SpacesProjectsWorkflowRunsRequestListWorkflowRuns = {
  /** Information used to sort the items in the returned list. */
  sortBy?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsWorkflowRunsRequestListWorkflowRunsSchema: Schema<V1SpacesProjectsWorkflowRunsRequestListWorkflowRuns> =
  s.object<V1SpacesProjectsWorkflowRunsRequestListWorkflowRuns>(
    {
      sortBy: s.optional(s.array(s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
