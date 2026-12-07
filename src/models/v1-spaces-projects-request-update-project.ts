import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SpacesProjectsRequestUpdateProject = {
  /** The description of the project. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsRequestUpdateProjectSchema: Schema<V1SpacesProjectsRequestUpdateProject> =
  s.object<V1SpacesProjectsRequestUpdateProject>(
    {
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
