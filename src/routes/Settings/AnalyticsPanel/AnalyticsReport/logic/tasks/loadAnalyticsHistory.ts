import {
  fetchAnalyticsHistory,
  hasToken,
  isAbortError,
  toApiErrorCode,
} from "~/lib/api";
import { endSession } from "~/tasks/endSession";

export async function loadAnalyticsHistory(subjectId: string) {
  try {
    const events = await fetchAnalyticsHistory(subjectId);
    return { error: null, events } as const;
  } catch (error) {
    if (isAbortError(error)) return null;
    const code = toApiErrorCode(error);
    if (code === "unauthorized" && !hasToken()) endSession();
    return { error: code } as const;
  }
}
