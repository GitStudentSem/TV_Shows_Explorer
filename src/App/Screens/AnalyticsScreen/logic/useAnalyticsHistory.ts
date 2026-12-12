import { useEffect, useState } from "react";
import {
  type AnalyticsHistoryEvent,
  type ApiErrorCode,
  abortFetchAnalyticsHistory,
} from "@/lib/api";
import { loadAnalyticsHistory } from "./tasks/loadAnalyticsHistory";

type Selection = { subjectId: string } & (
  | { status: "loading" }
  | { status: "ready"; events: AnalyticsHistoryEvent[] }
  | { status: "error"; error: ApiErrorCode }
);

export function useAnalyticsHistory(
  viewKey: string,
  onAccessDenied: () => void,
) {
  const [selection, setSelection] = useState<Selection | null>(null);
  useEffect(() => abortFetchAnalyticsHistory, []);

  async function loadHistory(subjectId: string) {
    setSelection({ subjectId, status: "loading" });
    const result = await loadAnalyticsHistory(viewKey, subjectId);
    if (result === null) return;

    if (result.error === "forbidden") {
      setSelection(null);
      onAccessDenied();
    } else if (result.error) {
      setSelection({ subjectId, status: "error", error: result.error });
    } else {
      setSelection({ subjectId, status: "ready", events: result.events });
    }
  }

  return {
    selection,
    selectSubject: (subjectId: string) => {
      if (subjectId !== selection?.subjectId) void loadHistory(subjectId);
    },
    retryHistory: () => {
      if (selection?.status === "error") void loadHistory(selection.subjectId);
    },
  };
}
