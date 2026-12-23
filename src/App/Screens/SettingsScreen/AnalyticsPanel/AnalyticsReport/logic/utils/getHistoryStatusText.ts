import type { Selection } from "../useAnalyticsHistory";

export function getHistoryStatusText(selection: Selection | null): string {
  if (!selection) return "Выберите участника, чтобы посмотреть историю.";
  if (selection.status === "loading") return "Загружаем историю…";
  if (selection.status === "ready" && selection.events.length === 0) {
    return "В этой группе пока нет событий.";
  }
  return "";
}
