import { request } from "../core/client";
import type { AnalyticsEvent } from "./analytics";

const SUBJECTS_PATH = "/api/analytics/subjects";

export interface AnalyticsSubject {
  id: string;
  label: string;
  eventCount: number;
  lastEventAt: string | null;
}

type ShowPayload = { showId: number; showName: string };
type EmptyPayload = Record<string, never>;

type ServerAnalyticsEvent =
  | { type: "favorite_added"; payload: ShowPayload }
  | { type: "favorite_removed"; payload: ShowPayload }
  | { type: "login_succeeded"; payload: EmptyPayload }
  | { type: "logout_succeeded"; payload: EmptyPayload }
  | { type: "feature_flag_changed"; payload: { name: string; value: boolean } };

export type AnalyticsHistoryEvent = (AnalyticsEvent | ServerAnalyticsEvent) & {
  id: number;
  occurredAt: string;
};

let subjectsController: AbortController | null = null;

export async function fetchAnalyticsSubjects(): Promise<AnalyticsSubject[]> {
  abortFetchAnalyticsSubjects();
  const controller = new AbortController();
  subjectsController = controller;

  try {
    const { subjects } = await request<{ subjects: AnalyticsSubject[] }>(
      SUBJECTS_PATH,
      { signal: controller.signal },
    );
    controller.signal.throwIfAborted();
    return subjects;
  } catch (error) {
    controller.signal.throwIfAborted();
    throw error;
  } finally {
    if (subjectsController === controller) subjectsController = null;
  }
}

export function abortFetchAnalyticsSubjects() {
  subjectsController?.abort();
  subjectsController = null;
}

let historyController: AbortController | null = null;

export async function fetchAnalyticsHistory(
  subjectId: string,
): Promise<AnalyticsHistoryEvent[]> {
  abortFetchAnalyticsHistory();
  const controller = new AbortController();
  historyController = controller;

  try {
    const { events } = await request<{ events: AnalyticsHistoryEvent[] }>(
      `${SUBJECTS_PATH}/${encodeURIComponent(subjectId)}/events`,
      { signal: controller.signal },
    );
    controller.signal.throwIfAborted();
    return events;
  } catch (error) {
    controller.signal.throwIfAborted();
    throw error;
  } finally {
    if (historyController === controller) historyController = null;
  }
}

export function abortFetchAnalyticsHistory() {
  historyController?.abort();
  historyController = null;
}
