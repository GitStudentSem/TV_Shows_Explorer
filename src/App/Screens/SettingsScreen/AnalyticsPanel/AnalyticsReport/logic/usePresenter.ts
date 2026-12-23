import { useCallback, useEffect, useMemo, useState } from "react";
import { type ApiErrorCode, abortFetchAnalyticsSubjects } from "@/lib/api";
import { loadAnalyticsSubjects } from "./tasks/loadAnalyticsSubjects";
import { useAnalyticsHistory } from "./useAnalyticsHistory";
import { formatAnalyticsEvent } from "./utils/formatAnalyticsEvent";
import {
  formatAnalyticsSubjects,
  getAnalyticsSubjectRows,
} from "./utils/formatAnalyticsSubjects";
import { formatAnalyticsTime } from "./utils/formatAnalyticsTime";
import { getAnalyticsErrorText } from "./utils/getAnalyticsErrorText";
import { getHistoryStatusText } from "./utils/getHistoryStatusText";

type SubjectsResult =
  | { error: null; subjects: ReturnType<typeof formatAnalyticsSubjects> }
  | { error: ApiErrorCode }
  | null;

export function usePresenter() {
  const [subjectsResult, setSubjectsResult] = useState<SubjectsResult>(null);
  const { selection, selectSubject, retryHistory } = useAnalyticsHistory();

  const retrySubjects = useCallback(async () => {
    setSubjectsResult(null);
    const result = await loadAnalyticsSubjects();
    if (result === null) return;
    setSubjectsResult(
      result.error === null
        ? { error: null, subjects: formatAnalyticsSubjects(result.subjects) }
        : result,
    );
  }, []);
  useEffect(() => {
    void retrySubjects();
    return abortFetchAnalyticsSubjects;
  }, [retrySubjects]);

  const hasSubjects = subjectsResult?.error === null;
  const selectedSubjectId = selection?.subjectId;
  const subjects = useMemo(
    () =>
      getAnalyticsSubjectRows(
        subjectsResult?.error === null ? subjectsResult.subjects : [],
        selectedSubjectId,
        selectSubject,
      ),
    [subjectsResult, selectedSubjectId, selectSubject],
  );
  const historyErrorText = getAnalyticsErrorText(
    selection?.status === "error" ? selection.error : null,
  );
  const events = selection?.status === "ready" ? selection.events : [];
  return {
    hasSubjects,
    isLoadingSubjects: subjectsResult === null,
    subjectsErrorText: getAnalyticsErrorText(subjectsResult?.error ?? null),
    retrySubjects,
    subjects,
    historyStatusText: getHistoryStatusText(selection),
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
