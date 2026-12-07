import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  executeCommandSessionConfigurationSchema,
  type ExecuteCommandSessionConfiguration,
} from "./execute-command-session-configuration.js";

export type DevEnvironmentSessionConfiguration = {
  /** The type of the session. */
  sessionType: string;
  executeCommandSessionConfiguration?: ExecuteCommandSessionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const devEnvironmentSessionConfigurationSchema: Schema<DevEnvironmentSessionConfiguration> =
  s.object<DevEnvironmentSessionConfiguration>(
    {
      sessionType: s.string(),
      executeCommandSessionConfiguration: s.optional(s.lazy(() => executeCommandSessionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
