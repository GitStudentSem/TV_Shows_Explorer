/** Сессии в памяти процесса: токен → email. Пропадают при перезапуске сервера (9.7). */
const session: Record<string, string> = {};

export function saveSession(token: string, email: string) {
  session[token] = email;
}

export function findSessionEmail(token: string): string | undefined {
  return Object.hasOwn(session, token) ? session[token] : undefined;
}

export function deleteSession(token: string) {
  delete session[token];
}
