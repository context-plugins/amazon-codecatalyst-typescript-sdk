import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RepositoryInput = {
  /** The name of the source repository. */
  repositoryName: string;
  /** The name of the branch in a source repository. */
  branchName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryInputSchema: Schema<RepositoryInput> = s.object<RepositoryInput>(
  {
    repositoryName: s.string(),
    branchName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
