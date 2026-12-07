import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSourceRepositoryResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The name of the source repository. */
  name: string;
  /** The description of the source repository. */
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

export const getSourceRepositoryResponseSchema: Schema<GetSourceRepositoryResponse> =
  s.object<GetSourceRepositoryResponse>(
    {
      spaceName: s.string(),
      projectName: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      lastUpdatedTime: s.dateTime(),
      createdTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
