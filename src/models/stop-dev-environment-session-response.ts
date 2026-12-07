import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopDevEnvironmentSessionResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The system-generated unique ID of the Dev Environment. */
  id: string;
  /** The system-generated unique ID of the Dev Environment session. */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopDevEnvironmentSessionResponseSchema: Schema<StopDevEnvironmentSessionResponse> =
  s.object<StopDevEnvironmentSessionResponse>(
    {
      spaceName: s.string(),
      projectName: s.string(),
      id: s.string(),
      sessionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
