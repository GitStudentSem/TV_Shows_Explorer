import { readFeatureFlag, writeFeatureFlag } from "../storage/featureFlags.ts";
import { recordAnalyticsEvent } from "./recordAnalyticsEvent.ts";

type SetFeatureFlagResult =
  | { error: null; name: string; value: boolean }
  | { error: "unknown-flag" };

export function setFeatureFlag(
  email: string,
  name: string,
  value: boolean,
): SetFeatureFlagResult {
  const previousValue = readFeatureFlag(name);
  if (previousValue === undefined) return { error: "unknown-flag" };

  if (value !== previousValue) {
    writeFeatureFlag(name, value);
    recordAnalyticsEvent({
      source: "server",
      authorEmail: email,
      event: { type: "feature_flag_changed", payload: { name, value } },
    });
  }
  return { error: null, name, value };
}
