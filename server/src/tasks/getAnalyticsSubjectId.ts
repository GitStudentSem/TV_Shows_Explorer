import { createHmac, randomBytes } from "node:crypto";
import type { AnalyticsRecord } from "../storage/analytics.ts";

export const ANONYMOUS_SUBJECT_ID = "anonymous";
const subjectIdKey = randomBytes(32);

export function getAnalyticsSubjectId(
  author: AnalyticsRecord["author"],
): string {
  if (author.kind === "anonymous") return ANONYMOUS_SUBJECT_ID;

  return createHmac("sha256", subjectIdKey)
    .update(author.email)
    .digest("base64url");
}
