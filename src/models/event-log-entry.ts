import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventPayloadSchema, type EventPayload } from "./event-payload.js";
import { projectInformationSchema, type ProjectInformation } from "./project-information.js";
import { userIdentitySchema, type UserIdentity } from "./user-identity.js";

export type EventLogEntry = {
  /** The system-generated unique ID of the event. */
  id: string;
  /** The name of the event. */
  eventName: string;
  /** The type of the event. */
  eventType: string;
  /** The category for the event. */
  eventCategory: string;
  /** The source of the event. */
  eventSource: string;
  /**
   * The time the event took place, in coordinated universal time (UTC) timestamp format as
   * specified in RFC 3339.
   */
  eventTime: Date;
  /** The type of the event. */
  operationType: string;
  userIdentity: UserIdentity;
  projectInformation?: ProjectInformation;
  /** The system-generated unique ID of the request. */
  requestId?: string;
  requestPayload?: EventPayload;
  responsePayload?: EventPayload;
  /** The code of the error, if any. */
  errorCode?: string;
  /** The IP address of the user whose actions are recorded in the event. */
  sourceIpAddress?: string;
  /** The user agent whose actions are recorded in the event. */
  userAgent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventLogEntrySchema: Schema<EventLogEntry> = s.object<EventLogEntry>(
  {
    id: s.string(),
    eventName: s.string(),
    eventType: s.string(),
    eventCategory: s.string(),
    eventSource: s.string(),
    eventTime: s.dateTime(),
    operationType: s.string(),
    userIdentity: userIdentitySchema,
    projectInformation: s.optional(s.lazy(() => projectInformationSchema)),
    requestId: s.optional(s.string()),
    requestPayload: s.optional(s.lazy(() => eventPayloadSchema)),
    responsePayload: s.optional(s.lazy(() => eventPayloadSchema)),
    errorCode: s.optional(s.string()),
    sourceIpAddress: s.optional(s.string()),
    userAgent: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
