import { readAnalyticsEvents } from "../storage/analytics.ts";
import {
  ANONYMOUS_SUBJECT_ID,
  getAnalyticsSubjectId,
} from "./getAnalyticsSubjectId.ts";

interface AnalyticsSubject {
  id: string;
  label: string;
  eventCount: number;
  lastEventAt: string | null;
}

export function getAnalyticsSubjects(): AnalyticsSubject[] {
  const subjects = new Map<string, AnalyticsSubject>();
  subjects.set(ANONYMOUS_SUBJECT_ID, {
    id: ANONYMOUS_SUBJECT_ID,
    label: "Анонимные пользователи",
    eventCount: 0,
    lastEventAt: null,
  });

  for (const { author, occurredAt } of readAnalyticsEvents()) {
    const id = getAnalyticsSubjectId(author);
    const subject = subjects.get(id);
    if (subject) {
      subject.eventCount += 1;
      if (subject.lastEventAt === null || occurredAt > subject.lastEventAt) {
        subject.lastEventAt = occurredAt;
      }
    } else if (author.kind === "user") {
      subjects.set(id, {
        id,
        label: author.email,
        eventCount: 1,
        lastEventAt: occurredAt,
      });
    }
  }

  return [...subjects.values()];
}
