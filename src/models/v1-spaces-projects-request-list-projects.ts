import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectListFilterSchema, type ProjectListFilter } from "./project-list-filter.js";

export type V1SpacesProjectsRequestListProjects = {
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /**
   * The maximum number of results to show in a single call to this API. If the number of results is
   * larger than the number you specified, the response will include a NextToken element, which you
   * can use to obtain additional results.
   */
  maxResults?: number;
  /** Information about filters to apply to narrow the results returned in the list. */
  filters?: ProjectListFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsRequestListProjectsSchema: Schema<V1SpacesProjectsRequestListProjects> =
  s.object<V1SpacesProjectsRequestListProjects>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => projectListFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
