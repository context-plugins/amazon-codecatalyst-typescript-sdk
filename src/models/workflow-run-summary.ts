import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowRunSummary = {
  /** The system-generated unique ID of the workflow run. */
  id: string;
  /** The system-generated unique ID of the workflow. */
  workflowId: string;
  /** The name of the workflow. */
  workflowName: string;
  /** The status of the workflow run. */
  status: string;
  /** The reasons for the workflow run status. */
  statusReasons?: Record<string, unknown>[];
  /**
   * The date and time the workflow run began, in coordinated universal time (UTC) timestamp format
   * as specified in RFC 3339.
   */
  startTime: Date;
  /**
   * The date and time the workflow run ended, in coordinated universal time (UTC) timestamp format
   * as specified in RFC 3339
   */
  endTime?: Date;
  /**
   * The date and time the workflow was last updated, in coordinated universal time (UTC) timestamp
   * format as specified in RFC 3339
   */
  lastUpdatedTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowRunSummarySchema: Schema<WorkflowRunSummary> = s.object<WorkflowRunSummary>(
  {
    id: s.string(),
    workflowId: s.string(),
    workflowName: s.string(),
    status: s.string(),
    statusReasons: s.optional(s.array(s.record(s.string(), s.unknown()))),
    startTime: s.dateTime(),
    endTime: s.optional(s.dateTime()),
    lastUpdatedTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
