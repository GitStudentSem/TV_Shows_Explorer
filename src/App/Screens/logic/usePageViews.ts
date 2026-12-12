import { useEffect, useRef } from "react";
import { createPath, type Location } from "react-router";
import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";
import type { Channel } from "./useChannels";

type PageView = { channel: Channel; occurredAt: number };

export function usePageViews(
  channel: Channel,
  location: Location,
  isCheckingSession: boolean,
) {
  // Для прямых переходов по hash без ключа в history React Router отдаёт "default".
  const entry =
    location.key === "default" ? createPath(location) : location.key;
  const previousEntry = useRef<string>(undefined);
  const pending = useRef<PageView[]>([]);

  useEffect(() => {
    if (previousEntry.current !== entry) {
      previousEntry.current = entry;
      pending.current.push({ channel, occurredAt: Date.now() });
    }
    if (isCheckingSession) return;

    const views = pending.current;
    pending.current = [];
    for (const view of views) {
      void recordAnalyticsEvent(
        { type: "page_viewed", payload: { channel: view.channel } },
        view.occurredAt,
      );
    }
  }, [channel, entry, isCheckingSession]);
}
