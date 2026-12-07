import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSpaceResponse = {
  /** The name of the space. */
  name: string;
  /** The friendly name of the space displayed to users of the space in Amazon CodeCatalyst. */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSpaceResponseSchema: Schema<DeleteSpaceResponse> = s.object<DeleteSpaceResponse>(
  {
    name: s.string(),
    displayName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
