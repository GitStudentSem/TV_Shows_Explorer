import type { ClientAnalyticsEvent } from "../storage/analytics.ts";

const MAX_EVENT_AGE_MS = 24 * 60 * 60 * 1_000;
const MAX_CLOCK_SKEW_MS = 5 * 60 * 1_000;
const CONTENT_CHANNELS = ["search", "favorites"];
const CHANNELS = [...CONTENT_CHANNELS, "login", "settings", "analytics"];
const SEARCH_LENGTH_RANGES = ["1-3", "4-8", "9+"];

type FieldValidator = (value: unknown) => boolean;
type ClientPayloadRules = {
  [Event in ClientAnalyticsEvent as Event["type"]]: {
    [Field in keyof Event["payload"]]: FieldValidator;
  };
};

function isOneOf(value: unknown, allowed: readonly string[]): boolean {
  return typeof value === "string" && allowed.includes(value);
}

function isPositiveInteger(value: unknown): boolean {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const isContentChannel: FieldValidator = (value) =>
  isOneOf(value, CONTENT_CHANNELS);
const isLengthRange: FieldValidator = (value) =>
  isOneOf(value, SEARCH_LENGTH_RANGES);

const clientPayloadRules = {
  page_viewed: { channel: (value) => isOneOf(value, CHANNELS) },
  search_input_changed: { lengthRange: isLengthRange },
  search_cleared: {},
  search_started: {
    trigger: (value) => isOneOf(value, ["debounce", "submit"]),
    lengthRange: isLengthRange,
  },
  genre_changed: {
    genre: (value) =>
      value === null ||
      (typeof value === "string" &&
        /^\p{L}[\p{L}\p{N} &'/-]{0,63}$/u.test(value)),
  },
  page_changed: {
    channel: isContentChannel,
    from: isPositiveInteger,
    to: isPositiveInteger,
  },
  favorite_clicked: {
    showId: isPositiveInteger,
    action: (value) => isOneOf(value, ["add", "remove"]),
    requiresLogin: (value) => typeof value === "boolean",
  },
  show_opened: {
    showId: isPositiveInteger,
    showName: (value) =>
      typeof value === "string" &&
      value.length <= 512 &&
      value.trim().length > 0,
    channel: isContentChannel,
  },
  load_retried: { channel: isContentChannel },
  login_submitted: {},
} satisfies ClientPayloadRules;

function isClientType(value: unknown): value is ClientAnalyticsEvent["type"] {
  return typeof value === "string" && Object.hasOwn(clientPayloadRules, value);
}

function matchesPayload(
  value: unknown,
  rules: Record<string, FieldValidator>,
): boolean {
  if (!isRecord(value)) return false;
  const fields = Object.entries(rules);
  return (
    Object.keys(value).length === fields.length &&
    fields.every(
      ([key, validate]) => Object.hasOwn(value, key) && validate(value[key]),
    )
  );
}

function isClientEvent(
  body: unknown,
): body is ClientAnalyticsEvent & { occurredAt: unknown } {
  return (
    isRecord(body) &&
    Object.keys(body).length === 3 &&
    ["type", "payload", "occurredAt"].every((key) =>
      Object.hasOwn(body, key),
    ) &&
    isClientType(body.type) &&
    matchesPayload(body.payload, clientPayloadRules[body.type])
  );
}

function parseOccurredAt(value: unknown, now: number): string | null {
  if (typeof value !== "string") return null;
  const time = Date.parse(value);
  if (!(time >= now - MAX_EVENT_AGE_MS && time <= now + MAX_CLOCK_SKEW_MS))
    return null;

  const iso = new Date(time).toISOString();
  return value === iso || value === iso.replace(".000Z", "Z") ? iso : null;
}

export function parseClientAnalyticsEvent(
  body: unknown,
  now: number,
): (ClientAnalyticsEvent & { occurredAt: string }) | null {
  if (!isClientEvent(body)) return null;

  const occurredAt = parseOccurredAt(body.occurredAt, now);
  return occurredAt === null ? null : { ...body, occurredAt };
}
