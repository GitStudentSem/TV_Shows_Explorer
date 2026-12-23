import type { ApiErrorCode } from "~/lib/api";

export function getBookingUnavailableTitle(error: ApiErrorCode | null) {
  switch (error) {
    case "not-found":
      return "Сериал не найден";
    case "forbidden":
      return "Покупка билетов сейчас недоступна";
    default:
      return null;
  }
}
