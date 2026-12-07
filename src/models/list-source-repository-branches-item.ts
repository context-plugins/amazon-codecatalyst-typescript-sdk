import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSourceRepositoryBranchesItem = {
  /** The Git reference name of the branch. */
  ref?: string;
  /** The name of the branch. */
  name?: string;
  /**
   * The time the branch was last updated, in coordinated universal time (UTC) timestamp format as
   * specified in RFC 3339.
   */
  lastUpdatedTime?: Date;
  /**
   * The commit ID of the tip of the branch at the time of the request, also known as the head
   * commit.
   */
  headCommitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourceRepositoryBranchesItemSchema: Schema<ListSourceRepositoryBranchesItem> =
  s.object<ListSourceRepositoryBranchesItem>(
    {
      ref: s.optional(s.string()),
      name: s.optional(s.string()),
      lastUpdatedTime: s.optional(s.dateTime()),
      headCommitId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
