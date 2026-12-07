import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listSourceRepositoriesItemSchema,
  type ListSourceRepositoriesItem,
} from "./list-source-repositories-item.js";

export type ListSourceRepositoriesResponse = {
  /** Information about the source repositories. */
  items?: ListSourceRepositoriesItem[];
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourceRepositoriesResponseSchema: Schema<ListSourceRepositoriesResponse> =
  s.object<ListSourceRepositoriesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => listSourceRepositoriesItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
