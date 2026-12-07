import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowDefinitionSummary = {
  /**
   * The path to the workflow definition file stored in the source repository for the project,
   * including the file name.
   */
  path: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowDefinitionSummarySchema: Schema<WorkflowDefinitionSummary> =
  s.object<WorkflowDefinitionSummary>(
    {
      path: s.string(),
    },
    { additionalProperties: s.json() },
  );
