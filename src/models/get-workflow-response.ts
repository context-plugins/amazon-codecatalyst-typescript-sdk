import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowDefinitionSchema, type WorkflowDefinition } from "./workflow-definition.js";

export type GetWorkflowResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The ID of the workflow. */
  id: string;
  /** The name of the workflow. */
  name: string;
  /** The name of the source repository where the workflow YAML is stored. */
  sourceRepositoryName?: string;
  /** The name of the branch that contains the workflow YAML. */
  sourceBranchName?: string;
  definition: WorkflowDefinition;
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
  /**
   * The behavior to use when multiple workflows occur at the same time. For more information, see
   * https://docs.aws.amazon.com/codecatalyst/latest/userguide/workflows-configure-runs.html in the
   * Amazon CodeCatalyst User Guide.
   */
  runMode: string;
  /** The status of the workflow. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkflowResponseSchema: Schema<GetWorkflowResponse> = s.object<GetWorkflowResponse>(
  {
    spaceName: s.string(),
    projectName: s.string(),
    id: s.string(),
    name: s.string(),
    sourceRepositoryName: s.optional(s.string()),
    sourceBranchName: s.optional(s.string()),
    definition: workflowDefinitionSchema,
    createdTime: s.dateTime(),
    lastUpdatedTime: s.dateTime(),
    runMode: s.string(),
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
