import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectSummary = {
  /** The name of the project in the space. */
  name: string;
  /** The friendly name displayed to users of the project in Amazon CodeCatalyst. */
  displayName?: string;
  /** The description of the project. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectSummarySchema: Schema<ProjectSummary> = s.object<ProjectSummary>(
  {
    name: s.string(),
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
