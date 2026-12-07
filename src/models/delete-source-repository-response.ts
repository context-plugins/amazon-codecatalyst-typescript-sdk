import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSourceRepositoryResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The name of the repository. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSourceRepositoryResponseSchema: Schema<DeleteSourceRepositoryResponse> =
  s.object<DeleteSourceRepositoryResponse>(
    {
      spaceName: s.string(),
      projectName: s.string(),
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
