import type { ApiErrorCode } from "~/lib/api";

export function getPurchaseErrorText(
  error: ApiErrorCode | null,
): string | null {
  switch (error) {
    case null:
      return null;
    case "network":
      return "Нет связи с сервером. Проверьте интернет и повторите подтверждение.";
    case "bad-request":
      return "Варианты оформления изменились. Обновите варианты.";
    case "forbidden":
      return "Покупка билетов сейчас недоступна.";
    case "not-found":
      return "Сериал больше недоступен.";
    default:
      return "Не удалось оформить билет. Попробуйте ещё раз.";
  }
}
