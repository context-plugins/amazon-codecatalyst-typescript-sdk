import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ideConfigurationSchema, type IdeConfiguration } from "./ide-configuration.js";

export type V1SpacesProjectsDevEnvironmentsIdStartRequest = {
  /**
   * Information about the integrated development environment (IDE) configured for a Dev
   * Environment.
   */
  ides?: IdeConfiguration[];
  /** The Amazon EC2 instace type to use for the Dev Environment. */
  instanceType?: string;
  /**
   * The amount of time the Dev Environment will run without any activity detected before stopping,
   * in minutes. Only whole integers are allowed. Dev Environments consume compute minutes when
   * running.
   */
  inactivityTimeoutMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsDevEnvironmentsIdStartRequestSchema: Schema<V1SpacesProjectsDevEnvironmentsIdStartRequest> =
  s.object<V1SpacesProjectsDevEnvironmentsIdStartRequest>(
    {
      ides: s.optional(s.array(s.lazy(() => ideConfigurationSchema))),
      instanceType: s.optional(s.string()),
      inactivityTimeoutMinutes: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
