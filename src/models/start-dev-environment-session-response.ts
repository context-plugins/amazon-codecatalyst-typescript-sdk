import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  devEnvironmentAccessDetailsSchema,
  type DevEnvironmentAccessDetails,
} from "./dev-environment-access-details.js";

export type StartDevEnvironmentSessionResponse = {
  accessDetails: DevEnvironmentAccessDetails;
  /** The system-generated unique ID of the Dev Environment session. */
  sessionId?: string;
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The system-generated unique ID of the Dev Environment. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDevEnvironmentSessionResponseSchema: Schema<StartDevEnvironmentSessionResponse> =
  s.object<StartDevEnvironmentSessionResponse>(
    {
      accessDetails: devEnvironmentAccessDetailsSchema,
      sessionId: s.optional(s.string()),
      spaceName: s.string(),
      projectName: s.string(),
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
