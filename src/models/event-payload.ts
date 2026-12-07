import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventPayload = {
  /** The type of content in the event payload. */
  contentType?: string;
  /** The data included in the event payload. */
  data?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventPayloadSchema: Schema<EventPayload> = s.object<EventPayload>(
  {
    contentType: s.optional(s.string()),
    data: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
