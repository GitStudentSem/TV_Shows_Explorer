import type { ApiErrorCode } from "@/lib/api";

export function getAnalyticsErrorText(error: ApiErrorCode | null) {
  switch (error) {
    case null:
      return "";
    case "forbidden":
      return "Доступ закрыт. Проверьте ключ аналитики.";
    case "network":
      return "Нет связи с сервером. Проверьте подключение и повторите попытку.";
    default:
      return "Не удалось загрузить данные аналитики. Повторите попытку.";
  }
}
