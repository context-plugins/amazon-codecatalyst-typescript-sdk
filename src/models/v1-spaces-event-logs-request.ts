import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SpacesEventLogsRequest = {
  /**
   * The date and time when you want to start retrieving events, in coordinated universal time (UTC)
   * timestamp format as specified in RFC 3339.
   */
  startTime: Date;
  /**
   * The time after which you do not want any events retrieved, in coordinated universal time (UTC)
   * timestamp format as specified in RFC 3339.
   */
  endTime: Date;
  /** The name of the event. */
  eventName?: string;
  /**
   * A token returned from a call to this API to indicate the next batch of results to return, if
   * any.
   */
  nextToken?: string;
  /**
   * The maximum number of results to show in a single call to this API. If the number of results is
   * larger than the number you specified, the response will include a NextToken element, which you
   * can use to obtain additional results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SpacesEventLogsRequestSchema: Schema<V1SpacesEventLogsRequest> =
  s.object<V1SpacesEventLogsRequest>(
    {
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      eventName: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
