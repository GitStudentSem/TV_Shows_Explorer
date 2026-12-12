import {
  type AnalyticsEvent,
  type ApiErrorCode,
  postAnalyticsEvent,
  toApiErrorCode,
} from "../lib/api";
import { userStore } from "../stores/UserStore";

export async function recordAnalyticsEvent(
  event: AnalyticsEvent,
  occurredAt = Date.now(),
): Promise<{ error: ApiErrorCode | null }> {
  const author = userStore.status === "guest" ? "guest" : "session";
  try {
    await postAnalyticsEvent(event, occurredAt, author);
    return { error: null };
  } catch (error) {
    return { error: toApiErrorCode(error) };
  }
}
