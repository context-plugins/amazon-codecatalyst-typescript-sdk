import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SpacesRequest = {
  /** The description of the space. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesRequestSchema: Schema<V1SpacesRequest> = s.object<V1SpacesRequest>(
  {
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
