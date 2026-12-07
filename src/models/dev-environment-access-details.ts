import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DevEnvironmentAccessDetails = {
  /** The URL used to send commands to and from the Dev Environment. */
  streamUrl: string;
  /**
   * An encrypted token value that contains session and caller information used to authenticate the
   * connection.
   */
  tokenValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const devEnvironmentAccessDetailsSchema: Schema<DevEnvironmentAccessDetails> =
  s.object<DevEnvironmentAccessDetails>(
    {
      streamUrl: s.string(),
      tokenValue: s.string(),
    },
    { additionalProperties: s.json() },
  );
