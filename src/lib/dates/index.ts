const sessionTime = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZoneName: "short",
});

export function formatSessionTime(startsAt: string): string {
  return sessionTime.format(new Date(startsAt));
}
