import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequest = {
  /** The commit ID in an existing branch from which you want to create the new branch. */
  headCommitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequestSchema: Schema<V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequest> =
  s.object<V1SpacesProjectsSourceRepositoriesSourceRepositoryNameBranchesNameRequest>(
    {
      headCommitId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
