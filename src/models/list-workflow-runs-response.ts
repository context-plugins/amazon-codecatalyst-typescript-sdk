import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowRunSummarySchema, type WorkflowRunSummary } from "./workflow-run-summary.js";

export type ListWorkflowRunsResponse = {
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Information about the runs of a workflow. */
  items?: WorkflowRunSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowRunsResponseSchema: Schema<ListWorkflowRunsResponse> =
  s.object<ListWorkflowRunsResponse>(
    {
      nextToken: s.optional(s.string()),
      items: s.optional(s.array(s.lazy(() => workflowRunSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
