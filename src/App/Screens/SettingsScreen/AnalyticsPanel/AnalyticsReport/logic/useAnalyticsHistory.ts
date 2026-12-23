import { useCallback, useEffect, useState } from "react";
import {
  type AnalyticsHistoryEvent,
  type ApiErrorCode,
  abortFetchAnalyticsHistory,
} from "@/lib/api";
import { loadAnalyticsHistory } from "./tasks/loadAnalyticsHistory";

export type Selection = { subjectId: string } & (
  | { status: "loading" }
  | { status: "ready"; events: AnalyticsHistoryEvent[] }
  | { status: "error"; error: ApiErrorCode }
);

export function useAnalyticsHistory() {
  const [selection, setSelection] = useState<Selection | null>(null);
  useEffect(() => abortFetchAnalyticsHistory, []);

  const loadHistory = useCallback(async (subjectId: string) => {
    setSelection({ subjectId, status: "loading" });
    const result = await loadAnalyticsHistory(subjectId);
    if (result === null) return;

    if (result.error) {
      setSelection({ subjectId, status: "error", error: result.error });
    } else {
      setSelection({ subjectId, status: "ready", events: result.events });
    }
  }, []);
  const selectedSubjectId = selection?.subjectId;
  const selectSubject = useCallback(
    (subjectId: string) => {
      if (subjectId !== selectedSubjectId) void loadHistory(subjectId);
    },
    [loadHistory, selectedSubjectId],
  );

  return {
    selection,
    selectSubject,
    retryHistory: () => {
      if (selection?.status === "error") void loadHistory(selection.subjectId);
    },
  };
}
