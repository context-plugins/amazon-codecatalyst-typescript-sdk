import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SpacesProjectsSourceRepositoriesNameRequest = {
  /** The description of the source repository. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsSourceRepositoriesNameRequestSchema: Schema<V1SpacesProjectsSourceRepositoriesNameRequest> =
  s.object<V1SpacesProjectsSourceRepositoriesNameRequest>(
    {
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
