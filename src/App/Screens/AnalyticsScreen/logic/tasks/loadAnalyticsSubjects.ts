import { fetchAnalyticsSubjects, toApiErrorCode } from "@/lib/api";

export async function loadAnalyticsSubjects(viewKey: string) {
  try {
    const subjects = await fetchAnalyticsSubjects(viewKey);
    return { error: null, subjects } as const;
  } catch (error) {
    return { error: toApiErrorCode(error) } as const;
  }
}
