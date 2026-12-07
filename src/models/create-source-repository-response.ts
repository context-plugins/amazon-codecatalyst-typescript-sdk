import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSourceRepositoryResponse = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The name of the source repository. */
  name: string;
  /** The description of the source repository. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSourceRepositoryResponseSchema: Schema<CreateSourceRepositoryResponse> =
  s.object<CreateSourceRepositoryResponse>(
    {
      spaceName: s.string(),
      projectName: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
