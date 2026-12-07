import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SpacesProjectsWorkflowRunsRequest = {
  /**
   * A user-specified idempotency token. Idempotency ensures that an API request completes only
   * once. With an idempotent request, if the original request completes successfully, the
   * subsequent retries return the result from the original successful request and have no
   * additional effect.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsWorkflowRunsRequestSchema: Schema<V1SpacesProjectsWorkflowRunsRequest> =
  s.object<V1SpacesProjectsWorkflowRunsRequest>(
    {
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
