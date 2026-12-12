const formatter = new Intl.DateTimeFormat("ru-RU", {
  dateStyle: "short",
  timeStyle: "medium",
});

export function formatAnalyticsTime(occurredAt: string): string {
  return formatter.format(new Date(occurredAt));
}
