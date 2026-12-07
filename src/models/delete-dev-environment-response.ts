import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDevEnvironmentResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The system-generated unique ID of the deleted Dev Environment. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDevEnvironmentResponseSchema: Schema<DeleteDevEnvironmentResponse> =
  s.object<DeleteDevEnvironmentResponse>(
    {
      spaceName: s.string(),
      projectName: s.string(),
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
