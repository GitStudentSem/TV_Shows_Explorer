import type { ApiErrorCode } from "@/lib/api";

export function getAnalyticsErrorText(error: ApiErrorCode | null) {
  switch (error) {
    case null:
      return "";
    case "network":
      return "Нет связи с сервером. Проверьте подключение и повторите попытку.";
    default:
      return "Не удалось загрузить данные аналитики. Повторите попытку.";
  }
}
