import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectListFilter = {
  /** A key that can be used to sort results. */
  key: string;
  /** The values of the key. */
  values: string[];
  /** The operator used to compare the fields. */
  comparisonOperator?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectListFilterSchema: Schema<ProjectListFilter> = s.object<ProjectListFilter>(
  {
    key: s.string(),
    values: s.array(s.string()),
    comparisonOperator: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
