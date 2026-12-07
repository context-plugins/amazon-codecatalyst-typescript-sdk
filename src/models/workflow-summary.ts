import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workflowDefinitionSummarySchema,
  type WorkflowDefinitionSummary,
} from "./workflow-definition-summary.js";

export type WorkflowSummary = {
  /** The system-generated unique ID of a workflow. */
  id: string;
  /** The name of the workflow. */
  name: string;
  /** The name of the source repository where the workflow definition file is stored. */
  sourceRepositoryName: string;
  /**
   * The name of the branch of the source repository where the workflow definition file is stored.
   */
  sourceBranchName: string;
  definition: WorkflowDefinitionSummary;
  /**
   * The date and time the workflow was created, in coordinated universal time (UTC) timestamp
   * format as specified in RFC 3339
   */
  createdTime: Date;
  /**
   * The date and time the workflow was last updated, in coordinated universal time (UTC) timestamp
   * format as specified in RFC 3339
   */
  lastUpdatedTime: Date;
  /** The run mode of the workflow. */
  runMode: string;
  /** The status of the workflow. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowSummarySchema: Schema<WorkflowSummary> = s.object<WorkflowSummary>(
  {
    id: s.string(),
    name: s.string(),
    sourceRepositoryName: s.string(),
    sourceBranchName: s.string(),
    definition: workflowDefinitionSummarySchema,
    createdTime: s.dateTime(),
    lastUpdatedTime: s.dateTime(),
    runMode: s.string(),
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
