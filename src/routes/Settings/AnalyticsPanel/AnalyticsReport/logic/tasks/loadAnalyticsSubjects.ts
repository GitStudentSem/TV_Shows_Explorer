import {
  fetchAnalyticsSubjects,
  hasToken,
  isAbortError,
  toApiErrorCode,
} from "~/lib/api";
import { endSession } from "~/tasks/endSession";

export async function loadAnalyticsSubjects() {
  try {
    const subjects = await fetchAnalyticsSubjects();
    return { error: null, subjects } as const;
  } catch (error) {
    if (isAbortError(error)) return null;
    const code = toApiErrorCode(error);
    if (code === "unauthorized" && !hasToken()) endSession();
    return { error: code } as const;
  }
}
