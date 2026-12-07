import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listSourceRepositoryBranchesItemSchema,
  type ListSourceRepositoryBranchesItem,
} from "./list-source-repository-branches-item.js";

export type ListSourceRepositoryBranchesResponse = {
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Information about the source branches. */
  items: ListSourceRepositoryBranchesItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourceRepositoryBranchesResponseSchema: Schema<ListSourceRepositoryBranchesResponse> =
  s.object<ListSourceRepositoryBranchesResponse>(
    {
      nextToken: s.optional(s.string()),
      items: s.array(s.lazy(() => listSourceRepositoryBranchesItemSchema)),
    },
    { additionalProperties: s.json() },
  );
