import { deleteSession } from "../storage/session.ts";
import { authenticate } from "./authenticate.ts";
import { recordAnalyticsEvent } from "./recordAnalyticsEvent.ts";

/** Завершить сессию. Неизвестный токен — не ошибка: результат тот же. */
export function logout(token: string) {
  const email = authenticate(token);
  if (email === null) return;

  deleteSession(token);
  recordAnalyticsEvent({
    source: "server",
    authorEmail: email,
    event: { type: "logout_succeeded", payload: {} },
  });
}
