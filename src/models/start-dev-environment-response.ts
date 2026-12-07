import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDevEnvironmentResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The system-generated unique ID of the Dev Environment. */
  id: string;
  /** The status of the Dev Environment. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDevEnvironmentResponseSchema: Schema<StartDevEnvironmentResponse> =
  s.object<StartDevEnvironmentResponse>(
    {
      spaceName: s.string(),
      projectName: s.string(),
      id: s.string(),
      status: s.string(),
    },
    { additionalProperties: s.json() },
  );
