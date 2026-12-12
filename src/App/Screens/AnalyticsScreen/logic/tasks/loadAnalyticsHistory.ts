import { fetchAnalyticsHistory, isAbortError, toApiErrorCode } from "@/lib/api";

export async function loadAnalyticsHistory(viewKey: string, subjectId: string) {
  try {
    const events = await fetchAnalyticsHistory(viewKey, subjectId);
    return { error: null, events } as const;
  } catch (error) {
    if (isAbortError(error)) return null;
    return { error: toApiErrorCode(error) } as const;
  }
}
