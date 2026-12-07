import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DevEnvironmentSessionSummary = {
  /** The name of the space. */
  spaceName: string;
  /** The name of the project in the space. */
  projectName: string;
  /** The system-generated unique ID of the Dev Environment. */
  devEnvironmentId: string;
  /**
   * The date and time the session started, in coordinated universal time (UTC) timestamp format as
   * specified in RFC 3339
   */
  startedTime: Date;
  /** The system-generated unique ID of the Dev Environment session. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const devEnvironmentSessionSummarySchema: Schema<DevEnvironmentSessionSummary> =
  s.object<DevEnvironmentSessionSummary>(
    {
      spaceName: s.string(),
      projectName: s.string(),
      devEnvironmentId: s.string(),
      startedTime: s.dateTime(),
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
