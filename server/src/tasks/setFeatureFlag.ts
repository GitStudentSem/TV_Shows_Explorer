import { hasFeatureFlag, writeFeatureFlag } from "../storage/featureFlags.ts";

type SetFeatureFlagResult =
  | { error: null; name: string; value: boolean }
  | { error: "unknown-flag" };

export function setFeatureFlag(
  name: string,
  value: boolean,
): SetFeatureFlagResult {
  if (!hasFeatureFlag(name)) return { error: "unknown-flag" };

  writeFeatureFlag(name, value);
  return { error: null, name, value };
}
