import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  devEnvironmentSessionConfigurationSchema,
  type DevEnvironmentSessionConfiguration,
} from "./dev-environment-session-configuration.js";

export type V1SpacesProjectsDevEnvironmentsIdSessionRequest = {
  sessionConfiguration: DevEnvironmentSessionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsDevEnvironmentsIdSessionRequestSchema: Schema<V1SpacesProjectsDevEnvironmentsIdSessionRequest> =
  s.object<V1SpacesProjectsDevEnvironmentsIdSessionRequest>(
    {
      sessionConfiguration: devEnvironmentSessionConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
