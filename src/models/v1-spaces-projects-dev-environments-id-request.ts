import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ideConfigurationSchema, type IdeConfiguration } from "./ide-configuration.js";

export type V1SpacesProjectsDevEnvironmentsIdRequest = {
  /**
   * The user-specified alias for the Dev Environment. Changing this value will not cause a restart.
   */
  alias?: string;
  /**
   * Information about the integrated development environment (IDE) configured for a Dev
   * Environment.
   */
  ides?: IdeConfiguration[];
  /**
   * The Amazon EC2 instace type to use for the Dev Environment. Changing this value will cause a
   * restart of the Dev Environment if it is running.
   */
  instanceType?: string;
  /**
   * The amount of time the Dev Environment will run without any activity detected before stopping,
   * in minutes. Only whole integers are allowed. Dev Environments consume compute minutes when
   * running. Changing this value will cause a restart of the Dev Environment if it is running.
   */
  inactivityTimeoutMinutes?: number;
  /**
   * A user-specified idempotency token. Idempotency ensures that an API request completes only
   * once. With an idempotent request, if the original request completes successfully, the
   * subsequent retries return the result from the original successful request and have no
   * additional effect.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsDevEnvironmentsIdRequestSchema: Schema<V1SpacesProjectsDevEnvironmentsIdRequest> =
  s.object<V1SpacesProjectsDevEnvironmentsIdRequest>(
    {
      alias: s.optional(s.string()),
      ides: s.optional(s.array(s.lazy(() => ideConfigurationSchema))),
      instanceType: s.optional(s.string()),
      inactivityTimeoutMinutes: s.optional(s.int()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
