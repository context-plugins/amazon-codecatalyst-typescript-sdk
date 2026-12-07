import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SpacesRequestListSpaces = {
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesRequestListSpacesSchema: Schema<V1SpacesRequestListSpaces> =
  s.object<V1SpacesRequestListSpaces>(
    {
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
