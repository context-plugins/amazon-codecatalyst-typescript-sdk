import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecuteCommandSessionConfiguration = {
  /** The command used at the beginning of the SSH session to a Dev Environment. */
  command: string;
  /** An array of arguments containing arguments and members. */
  arguments?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeCommandSessionConfigurationSchema: Schema<ExecuteCommandSessionConfiguration> =
  s.object<ExecuteCommandSessionConfiguration>(
    {
      command: s.string(),
      arguments: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
