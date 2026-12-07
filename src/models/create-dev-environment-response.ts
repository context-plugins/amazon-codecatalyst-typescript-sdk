import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDevEnvironmentResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The system-generated unique ID of the Dev Environment. */
  id: string;
  /**
   * The name of the connection used to connect to Amazon VPC used when the Dev Environment was
   * created, if any.
   */
  vpcConnectionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDevEnvironmentResponseSchema: Schema<CreateDevEnvironmentResponse> =
  s.object<CreateDevEnvironmentResponse>(
    {
      spaceName: s.string(),
      projectName: s.string(),
      id: s.string(),
      vpcConnectionName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
