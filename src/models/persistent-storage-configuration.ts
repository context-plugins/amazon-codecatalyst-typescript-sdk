import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PersistentStorageConfiguration = {
  /**
   * The size of the persistent storage in gigabytes (specifically GiB). Valid values for storage
   * are based on memory sizes in 16GB increments. Valid values are 16, 32, and 64.
   */
  sizeInGiB: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const persistentStorageConfigurationSchema: Schema<PersistentStorageConfiguration> =
  s.object<PersistentStorageConfiguration>(
    {
      sizeInGiB: s.int(),
    },
    { additionalProperties: s.json() },
  );
