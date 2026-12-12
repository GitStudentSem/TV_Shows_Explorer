import { type ChangeEvent, type FormEvent, useState } from "react";
import type { AnalyticsSubject, ApiErrorCode } from "@/lib/api";
import { loadAnalyticsSubjects } from "./tasks/loadAnalyticsSubjects";
import { useAnalyticsHistory } from "./useAnalyticsHistory";
import { formatAnalyticsEvent } from "./utils/formatAnalyticsEvent";
import { formatAnalyticsTime } from "./utils/formatAnalyticsTime";
import { getAnalyticsErrorText } from "./utils/getAnalyticsErrorText";

export function usePresenter() {
  const [viewKey, setViewKey] = useState("");
  const [subjects, setSubjects] = useState<AnalyticsSubject[] | null>(null);
  const [subjectsError, setSubjectsError] = useState<ApiErrorCode | null>(null);
  const [isLoadingSubjects, setIsLoadingSubjects] = useState(false);
  const { selection, selectSubject, retryHistory } = useAnalyticsHistory(
    viewKey.trim(),
    () => {
      setViewKey("");
      setSubjects(null);
      setSubjectsError("forbidden");
    },
  );

  function handleKeyChange(event: ChangeEvent<HTMLInputElement>) {
    setViewKey(event.target.value);
    setSubjectsError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const key = viewKey.trim();
    if (isLoadingSubjects || !key) return;

    setIsLoadingSubjects(true);
    setSubjectsError(null);
    const result = await loadAnalyticsSubjects(key);
    setIsLoadingSubjects(false);
    if (result.error) setSubjectsError(result.error);
    else setSubjects(result.subjects);
  }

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
    hasAccess: subjects !== null,
    viewKey,
    handleKeyChange,
    handleSubmit,
    isLoadingSubjects,
    isSubmitDisabled: isLoadingSubjects || !viewKey.trim(),
    submitLabel:
      subjectsError && subjectsError !== "forbidden" ? "Повторить" : "Открыть",
    subjectsErrorText: getAnalyticsErrorText(subjectsError),
    subjects: (subjects ?? []).map(({ id, label, eventCount }) => ({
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
