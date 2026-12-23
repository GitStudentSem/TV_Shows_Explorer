export const CONTENT_CHANNELS = ["search", "favorites"] as const;
export const PAGE_VIEW_CHANNELS = [
  ...CONTENT_CHANNELS,
  "login",
  "settings",
  "analytics",
  "booking",
  "upcoming-shows",
] as const;

type ContentChannel = (typeof CONTENT_CHANNELS)[number];
type Channel = (typeof PAGE_VIEW_CHANNELS)[number];
type SearchLengthRange = "1-3" | "4-8" | "9+";
type EmptyPayload = Record<string, never>;
type ShowPayload = { showId: number; showName: string };

export type ClientAnalyticsEvent =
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
  | { type: "show_opened"; payload: ShowPayload & { channel: ContentChannel } }
  | { type: "load_retried"; payload: { channel: ContentChannel } }
  | { type: "login_submitted"; payload: EmptyPayload };

export type ServerAnalyticsEvent =
  | { type: "favorite_added"; payload: ShowPayload }
  | { type: "favorite_removed"; payload: ShowPayload }
  | { type: "login_succeeded"; payload: EmptyPayload }
  | { type: "logout_succeeded"; payload: EmptyPayload }
  | { type: "feature_flag_changed"; payload: { name: string; value: boolean } };

type AnalyticsAuthor = { kind: "anonymous" } | { kind: "user"; email: string };

type AnalyticsRecordInput = (ClientAnalyticsEvent | ServerAnalyticsEvent) & {
  occurredAt: string;
  author: AnalyticsAuthor;
};

export type AnalyticsRecord = AnalyticsRecordInput & { id: number };

const events = new Map<number, AnalyticsRecord>();
let nextId = 1;

export function appendAnalyticsEvent(event: AnalyticsRecordInput): number {
  const id = nextId++;
  events.set(id, { ...event, id });
  return events.size;
}

export function readAnalyticsEvents(): AnalyticsRecord[] {
  return [...events.values()];
}

export function removeOldestAnalyticsEvent() {
  const oldest = events.keys().next();
  if (!oldest.done) events.delete(oldest.value);
}
