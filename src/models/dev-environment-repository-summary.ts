import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DevEnvironmentRepositorySummary = {
  /** The name of the source repository. */
  repositoryName: string;
  /** The name of the branch in a source repository cloned into the Dev Environment. */
  branchName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const devEnvironmentRepositorySummarySchema: Schema<DevEnvironmentRepositorySummary> =
  s.object<DevEnvironmentRepositorySummary>(
    {
      repositoryName: s.string(),
      branchName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
