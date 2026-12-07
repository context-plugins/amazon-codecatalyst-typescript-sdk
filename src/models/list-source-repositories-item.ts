import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSourceRepositoriesItem = {
  /** The system-generated unique ID of the source repository. */
  id: string;
  /** The name of the source repository. */
  name: string;
  /** The description of the repository, if any. */
  description?: string;
  /**
   * The time the source repository was last updated, in coordinated universal time (UTC) timestamp
   * format as specified in RFC 3339.
   */
  lastUpdatedTime: Date;
  /**
   * The time the source repository was created, in coordinated universal time (UTC) timestamp
   * format as specified in RFC 3339.
   */
  createdTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourceRepositoriesItemSchema: Schema<ListSourceRepositoriesItem> =
  s.object<ListSourceRepositoriesItem>(
    {
      id: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      lastUpdatedTime: s.dateTime(),
      createdTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
