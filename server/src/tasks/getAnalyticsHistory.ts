import { readAnalyticsEvents } from "../storage/analytics.ts";
import {
  ANONYMOUS_SUBJECT_ID,
  getAnalyticsSubjectId,
} from "./getAnalyticsSubjectId.ts";

export function getAnalyticsHistory(subjectId: string) {
  const events = readAnalyticsEvents()
    .filter(({ author }) => getAnalyticsSubjectId(author) === subjectId)
    .sort((a, b) => a.occurredAt.localeCompare(b.occurredAt) || a.id - b.id)
    .map(({ author: _author, ...event }) => event);

  if (events.length === 0 && subjectId !== ANONYMOUS_SUBJECT_ID) {
    return { error: "not-found" } as const;
  }
  return { error: null, events };
}
