import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ideConfigurationSchema, type IdeConfiguration } from "./ide-configuration.js";
import {
  persistentStorageConfigurationSchema,
  type PersistentStorageConfiguration,
} from "./persistent-storage-configuration.js";
import { repositoryInputSchema, type RepositoryInput } from "./repository-input.js";

export type V1SpacesProjectsDevEnvironmentsRequest = {
  /** The source repository that contains the branch to clone into the Dev Environment. */
  repositories?: RepositoryInput[];
  /**
   * A user-specified idempotency token. Idempotency ensures that an API request completes only
   * once. With an idempotent request, if the original request completes successfully, the
   * subsequent retries return the result from the original successful request and have no
   * additional effect.
   */
  clientToken?: string;
  /** The user-defined alias for a Dev Environment. */
  alias?: string;
  /**
   * Information about the integrated development environment (IDE) configured for a Dev
   * Environment. An IDE is required to create a Dev Environment. For Dev Environment creation, this
   * field contains configuration information and must be provided.
   */
  ides?: IdeConfiguration[];
  /** The Amazon EC2 instace type to use for the Dev Environment. */
  instanceType: string;
  /**
   * The amount of time the Dev Environment will run without any activity detected before stopping,
   * in minutes. Only whole integers are allowed. Dev Environments consume compute minutes when
   * running.
   */
  inactivityTimeoutMinutes?: number;
  persistentStorage: PersistentStorageConfiguration;
  /** The name of the connection that will be used to connect to Amazon VPC, if any. */
  vpcConnectionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesProjectsDevEnvironmentsRequestSchema: Schema<V1SpacesProjectsDevEnvironmentsRequest> =
  s.object<V1SpacesProjectsDevEnvironmentsRequest>(
    {
      repositories: s.optional(s.array(s.lazy(() => repositoryInputSchema))),
      clientToken: s.optional(s.string()),
      alias: s.optional(s.string()),
      ides: s.optional(s.array(s.lazy(() => ideConfigurationSchema))),
      instanceType: s.string(),
      inactivityTimeoutMinutes: s.optional(s.int()),
      persistentStorage: persistentStorageConfigurationSchema,
      vpcConnectionName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
