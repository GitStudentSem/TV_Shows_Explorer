import type { ApiErrorCode } from "~/lib/api";

const ERROR_TEXT: Record<ApiErrorCode, string> = {
  network:
    "Не удалось связаться с сервером. Проверьте интернет и попробуйте снова.",
  "rate-limit":
    "Слишком много запросов. Подождите несколько секунд и попробуйте снова.",
  server: "Сервер вернул ошибку. Попробуйте ещё раз.",
  forbidden: "Сервер отказал в доступе.",
  "not-found": "Запрошенные данные не найдены.",
  unauthorized: "Сессия истекла. Войдите снова.",
  "bad-request": "Сервер не понял запрос. Попробуйте ещё раз.",
};

export function getErrorText(code: ApiErrorCode | null): string {
  return code ? ERROR_TEXT[code] : "";
}
