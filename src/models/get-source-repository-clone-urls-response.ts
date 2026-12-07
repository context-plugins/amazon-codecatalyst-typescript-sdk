import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSourceRepositoryCloneUrlsResponse = {
  /** The HTTPS URL to use when cloning the source repository. */
  https: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSourceRepositoryCloneUrlsResponseSchema: Schema<GetSourceRepositoryCloneUrlsResponse> =
  s.object<GetSourceRepositoryCloneUrlsResponse>(
    {
      https: s.string(),
    },
    { additionalProperties: s.json() },
  );
