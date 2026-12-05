import type { Show } from "@/api/shows";
import { getTextFromHtml } from "@/lib/html-text";

export function getPlainText(html: string | null): string {
  return html === null ? "" : getTextFromHtml(html);
}

/** Даты приходят в формате "YYYY-MM-DD". */
function getYear(date: string): string {
  return date.slice(0, 4);
}

function getYears({ premiered, ended, status }: Show): string | null {
  if (!premiered) return null;

  const start = getYear(premiered);
  if (!ended) return status === "Running" ? `${start}–…` : start;

  const end = getYear(ended);
  return end === start ? start : `${start}–${end}`;
}

/** Строка вида "2011–2019 · HBO · English". */
export function getMeta(show: Show): string {
  const channel = show.network?.name ?? show.webChannel?.name;
  return [getYears(show), channel, show.language].filter(Boolean).join(" · ");
}
