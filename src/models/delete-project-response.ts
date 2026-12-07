import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProjectResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  name: string;
  /** The friendly name displayed to users of the project in Amazon CodeCatalyst. */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProjectResponseSchema: Schema<DeleteProjectResponse> = s.object<DeleteProjectResponse>(
  {
    spaceName: s.string(),
    name: s.string(),
    displayName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
