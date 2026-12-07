import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetWorkflowRunResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The ID of the workflow run. */
  id: string;
  /** The ID of the workflow. */
  workflowId: string;
  /** The status of the workflow run. */
  status: string;
  /** Information about the reasons for the status of the workflow run. */
  statusReasons?: Record<string, unknown>[];
  /**
   * The date and time the workflow run began, in coordinated universal time (UTC) timestamp format
   * as specified in RFC 3339
   */
  startTime: Date;
  /**
   * The date and time the workflow run ended, in coordinated universal time (UTC) timestamp format
   * as specified in RFC 3339.
   */
  endTime?: Date;
  /**
   * The date and time the workflow run status was last updated, in coordinated universal time (UTC)
   * timestamp format as specified in RFC 3339
   */
  lastUpdatedTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkflowRunResponseSchema: Schema<GetWorkflowRunResponse> = s.object<GetWorkflowRunResponse>(
  {
    spaceName: s.string(),
    projectName: s.string(),
    id: s.string(),
    workflowId: s.string(),
    status: s.string(),
    statusReasons: s.optional(s.array(s.record(s.string(), s.unknown()))),
    startTime: s.dateTime(),
    endTime: s.optional(s.dateTime()),
    lastUpdatedTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
