import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SpacesProjectsRequest = {
  /** The friendly name of the project that will be displayed to users. */
  displayName: string;
  /**
   * The description of the project. This description will be displayed to all users of the project.
   * We recommend providing a brief description of the project and its intended purpose.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsRequestSchema: Schema<V1SpacesProjectsRequest> =
  s.object<V1SpacesProjectsRequest>(
    {
      displayName: s.string(),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
