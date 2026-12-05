import { useEffect } from "react";
import { abortFetchFeatureFlags } from "@/api/featureFlags";
import { usePageVisibility } from "@/lib/page-visibility";
import { loadFeatureFlags } from "./tasks/loadFeatureFlags";

const POLL_INTERVAL_MS = 5000;

export function useFeatureFlagsSync() {
  const isPageVisible = usePageVisibility();

  useEffect(() => {
    if (!isPageVisible) return;

    let isActive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function poll() {
      await loadFeatureFlags();
      if (isActive) timer = setTimeout(poll, POLL_INTERVAL_MS);
    }

    void poll();

    return () => {
      isActive = false;
      clearTimeout(timer);
      abortFetchFeatureFlags();
    };
  }, [isPageVisible]);
}
