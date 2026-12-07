import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventLogEntrySchema, type EventLogEntry } from "./event-log-entry.js";

export type ListEventLogsResponse = {
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /** Information about each event retrieved in the list. */
  items: EventLogEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventLogsResponseSchema: Schema<ListEventLogsResponse> = s.object<ListEventLogsResponse>(
  {
    nextToken: s.optional(s.string()),
    items: s.array(s.lazy(() => eventLogEntrySchema)),
  },
  { additionalProperties: s.json() },
);
