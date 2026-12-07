import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateProjectResponse = {
  /** The name of the space. */
  spaceName?: string;
  /** The name of the project. */
  name?: string;
  /** The friendly name of the project displayed to users in Amazon CodeCatalyst. */
  displayName?: string;
  /** The description of the project. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProjectResponseSchema: Schema<UpdateProjectResponse> = s.object<UpdateProjectResponse>(
  {
    spaceName: s.optional(s.string()),
    name: s.optional(s.string()),
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
