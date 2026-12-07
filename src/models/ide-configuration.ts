import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdeConfiguration = {
  /** A link to the IDE runtime image. This parameter is not required for VSCode. */
  runtime?: string;
  /** The name of the IDE. Valid values include Cloud9, IntelliJ, PyCharm, GoLand, and VSCode. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ideConfigurationSchema: Schema<IdeConfiguration> = s.object<IdeConfiguration>(
  {
    runtime: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
