import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSpaceResponse = {
  /** The name of the space. */
  name: string;
  /** The Amazon Web Services Region where the space exists. */
  regionName: string;
  /** The friendly name of the space displayed to users. */
  displayName?: string;
  /** The description of the space. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSpaceResponseSchema: Schema<GetSpaceResponse> = s.object<GetSpaceResponse>(
  {
    name: s.string(),
    regionName: s.string(),
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
