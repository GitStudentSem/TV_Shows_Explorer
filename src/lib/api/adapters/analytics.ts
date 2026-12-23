import { request, tryPostBeacon } from "../core/client";

type ContentChannel = "search" | "favorites";
type Channel = ContentChannel | "login" | "settings" | "analytics";
type SearchLengthRange = "1-3" | "4-8" | "9+";
type EmptyPayload = Record<string, never>;

export function getSearchLengthRange(length: number): SearchLengthRange {
  if (length <= 3) return "1-3";
  if (length <= 8) return "4-8";
  return "9+";
}

export type AnalyticsEvent =
  | { type: "page_viewed"; payload: { channel: Channel } }
  | {
      type: "search_input_changed";
      payload: { lengthRange: SearchLengthRange };
    }
  | { type: "search_cleared"; payload: EmptyPayload }
  | {
      type: "search_started";
      payload: {
        trigger: "debounce" | "submit";
        lengthRange: SearchLengthRange;
      };
    }
  | { type: "genre_changed"; payload: { genre: string | null } }
  | {
      type: "page_changed";
      payload: { channel: ContentChannel; from: number; to: number };
    }
  | {
      type: "favorite_clicked";
      payload: {
        showId: number;
        action: "add" | "remove";
        requiresLogin: boolean;
      };
    }
  | {
      type: "show_opened";
      payload: { showId: number; showName: string; channel: ContentChannel };
    }
  | { type: "load_retried"; payload: { channel: ContentChannel } }
  | { type: "login_submitted"; payload: EmptyPayload };

export type TimedAnalyticsEvent = AnalyticsEvent & { occurredAt: string };

const EVENTS_PATH = "/api/analytics/events";

export async function postAnalyticsEvents(
  events: TimedAnalyticsEvent[],
  token: string | null,
): Promise<void> {
  const body = JSON.stringify(events);
  if (token === null && tryPostBeacon(EVENTS_PATH, body)) return;

  await request<void>(
    EVENTS_PATH,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    },
    { token },
  );
}
