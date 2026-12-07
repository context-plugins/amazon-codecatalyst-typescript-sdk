import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowSummarySchema, type WorkflowSummary } from "./workflow-summary.js";

export type ListWorkflowsResponse = {
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Information about the workflows in a project. */
  items?: WorkflowSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowsResponseSchema: Schema<ListWorkflowsResponse> = s.object<ListWorkflowsResponse>(
  {
    nextToken: s.optional(s.string()),
    items: s.optional(s.array(s.lazy(() => workflowSummarySchema))),
  },
  { additionalProperties: s.json() },
);
