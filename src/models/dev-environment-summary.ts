import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  devEnvironmentRepositorySummarySchema,
  type DevEnvironmentRepositorySummary,
} from "./dev-environment-repository-summary.js";
import { ideSchema, type Ide } from "./ide.js";
import { persistentStorageSchema, type PersistentStorage } from "./persistent-storage.js";

export type DevEnvironmentSummary = {
  /** The name of the space. */
  spaceName?: string;
  /** The name of the project in the space. */
  projectName?: string;
  /** The system-generated unique ID for the Dev Environment. */
  id: string;
  /**
   * The time when the Dev Environment was last updated, in coordinated universal time (UTC)
   * timestamp format as specified in RFC 3339.
   */
  lastUpdatedTime: Date;
  /** The system-generated unique ID of the user who created the Dev Environment. */
  creatorId: string;
  /** The status of the Dev Environment. */
  status: string;
  /** The reason for the status. */
  statusReason?: string;
  /**
   * Information about the repositories that will be cloned into the Dev Environment. If no rvalue
   * is specified, no repository is cloned.
   */
  repositories: DevEnvironmentRepositorySummary[];
  /** The user-specified alias for the Dev Environment. */
  alias?: string;
  /**
   * Information about the integrated development environment (IDE) configured for a Dev
   * Environment.
   */
  ides?: Ide[];
  /** The Amazon EC2 instace type used for the Dev Environment. */
  instanceType: string;
  /**
   * The amount of time the Dev Environment will run without any activity detected before stopping,
   * in minutes. Dev Environments consume compute minutes when running.
   */
  inactivityTimeoutMinutes: number;
  persistentStorage: PersistentStorage;
  /**
   * The name of the connection used to connect to Amazon VPC used when the Dev Environment was
   * created, if any.
   */
  vpcConnectionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const devEnvironmentSummarySchema: Schema<DevEnvironmentSummary> = s.object<DevEnvironmentSummary>(
  {
    spaceName: s.optional(s.string()),
    projectName: s.optional(s.string()),
    id: s.string(),
    lastUpdatedTime: s.dateTime(),
    creatorId: s.string(),
    status: s.string(),
    statusReason: s.optional(s.string()),
    repositories: s.array(s.lazy(() => devEnvironmentRepositorySummarySchema)),
    alias: s.optional(s.string()),
    ides: s.optional(s.array(s.lazy(() => ideSchema))),
    instanceType: s.string(),
    inactivityTimeoutMinutes: s.int(),
    persistentStorage: persistentStorageSchema,
    vpcConnectionName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
