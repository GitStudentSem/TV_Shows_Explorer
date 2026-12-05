import { parseHtml } from "../core/parseHtml";

export function getTextFromHtml(html: string): string {
  if (html === "") return "";
  return parseHtml(html).body.textContent?.trim() ?? "";
}
