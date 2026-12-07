import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSpaceResponse = {
  /** The name of the space. */
  name?: string;
  /** The friendly name of the space displayed to users in Amazon CodeCatalyst. */
  displayName?: string;
  /** The description of the space. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSpaceResponseSchema: Schema<UpdateSpaceResponse> = s.object<UpdateSpaceResponse>(
  {
    name: s.optional(s.string()),
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
