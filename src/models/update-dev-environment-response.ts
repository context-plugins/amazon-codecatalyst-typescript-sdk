import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ideConfigurationSchema, type IdeConfiguration } from "./ide-configuration.js";

export type UpdateDevEnvironmentResponse = {
  /** The system-generated unique ID of the Dev Environment. */
  id: string;
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The user-specified alias for the Dev Environment. */
  alias?: string;
  /**
   * Information about the integrated development environment (IDE) configured for the Dev
   * Environment.
   */
  ides?: IdeConfiguration[];
  /** The Amazon EC2 instace type to use for the Dev Environment. */
  instanceType?: string;
  /**
   * The amount of time the Dev Environment will run without any activity detected before stopping,
   * in minutes.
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

export const updateDevEnvironmentResponseSchema: Schema<UpdateDevEnvironmentResponse> =
  s.object<UpdateDevEnvironmentResponse>(
    {
      id: s.string(),
      spaceName: s.string(),
      projectName: s.string(),
      alias: s.optional(s.string()),
      ides: s.optional(s.array(s.lazy(() => ideConfigurationSchema))),
      instanceType: s.optional(s.string()),
      inactivityTimeoutMinutes: s.optional(s.int()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
