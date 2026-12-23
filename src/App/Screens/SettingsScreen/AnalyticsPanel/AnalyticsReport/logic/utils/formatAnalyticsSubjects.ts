import type { AnalyticsSubject } from "@/lib/api";

export function formatAnalyticsSubjects(subjects: AnalyticsSubject[]) {
  return subjects.map(({ id, label, eventCount }) => ({
    id,
    label,
    eventCountText: `Событий — ${eventCount}`,
  }));
}

export function getAnalyticsSubjectRows(
  subjects: ReturnType<typeof formatAnalyticsSubjects>,
  selectedSubjectId: string | undefined,
  selectSubject: (subjectId: string) => void,
) {
  return subjects.map((subject) => ({
    ...subject,
    isSelected: subject.id === selectedSubjectId,
    handleClick: () => selectSubject(subject.id),
  }));
}
