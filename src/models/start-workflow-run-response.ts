import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartWorkflowRunResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The system-generated unique ID of the workflow run. */
  id: string;
  /** The system-generated unique ID of the workflow. */
  workflowId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startWorkflowRunResponseSchema: Schema<StartWorkflowRunResponse> =
  s.object<StartWorkflowRunResponse>(
    {
      spaceName: s.string(),
      projectName: s.string(),
      id: s.string(),
      workflowId: s.string(),
    },
    { additionalProperties: s.json() },
  );
