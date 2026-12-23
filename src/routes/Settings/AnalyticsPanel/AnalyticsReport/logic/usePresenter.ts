import { useCallback, useEffect, useState } from "react";
import { abortFetchAnalyticsSubjects } from "~/lib/api";
import { loadAnalyticsSubjects } from "./tasks/loadAnalyticsSubjects";
import { useAnalyticsHistory } from "./useAnalyticsHistory";
import { formatAnalyticsEvent } from "./utils/formatAnalyticsEvent";
import { formatAnalyticsTime } from "./utils/formatAnalyticsTime";
import { getAnalyticsErrorText } from "./utils/getAnalyticsErrorText";

export function usePresenter() {
  const [subjectsResult, setSubjectsResult] =
    useState<Awaited<ReturnType<typeof loadAnalyticsSubjects>>>(null);
  const { selection, selectSubject, retryHistory } = useAnalyticsHistory();

  const retrySubjects = useCallback(async () => {
    setSubjectsResult(null);
    const result = await loadAnalyticsSubjects();
    if (result !== null) setSubjectsResult(result);
  }, []);
  useEffect(() => {
    void retrySubjects();
    return abortFetchAnalyticsSubjects;
  }, [retrySubjects]);

  const hasSubjects = subjectsResult?.error === null;
  const subjects = hasSubjects ? subjectsResult.subjects : [];
  const isLoadingHistory = selection?.status === "loading";
  const historyErrorText = getAnalyticsErrorText(
    selection?.status === "error" ? selection.error : null,
  );
  const events = selection?.status === "ready" ? selection.events : [];
  let historyStatusText = "";
  if (!selection) {
    historyStatusText = "Выберите участника, чтобы посмотреть историю.";
  } else if (isLoadingHistory) {
    historyStatusText = "Загружаем историю…";
  } else if (selection.status === "ready" && events.length === 0) {
    historyStatusText = "В этой группе пока нет событий.";
  }

  return {
    hasSubjects,
    isLoadingSubjects: subjectsResult === null,
    subjectsErrorText: getAnalyticsErrorText(subjectsResult?.error ?? null),
    retrySubjects,
    subjects: subjects.map(({ id, label, eventCount }) => ({
      id,
      label,
      eventCountText: `Событий — ${eventCount}`,
      isSelected: id === selection?.subjectId,
      handleClick: () => selectSubject(id),
    })),
    historyStatusText,
    historyErrorText,
    retryHistory,
    hasEvents: events.length > 0,
    events: events.map((event) => ({
      id: event.id,
      occurredAt: event.occurredAt,
      time: formatAnalyticsTime(event.occurredAt),
      text: formatAnalyticsEvent(event),
    })),
  };
}
