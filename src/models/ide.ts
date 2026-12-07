import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ide = {
  /** A link to the IDE runtime image. */
  runtime?: string;
  /** The name of the IDE. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ideSchema: Schema<Ide> = s.object<Ide>(
  {
    runtime: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
