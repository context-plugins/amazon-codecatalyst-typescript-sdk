import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectInformation = {
  /** The name of the project in the space. */
  name?: string;
  /** The system-generated unique ID of the project. */
  projectId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectInformationSchema: Schema<ProjectInformation> = s.object<ProjectInformation>(
  {
    name: s.optional(s.string()),
    projectId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
