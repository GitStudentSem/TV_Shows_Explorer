import { readFeatureFlags } from "../storage/featureFlags.ts";

export function getFeatureFlags(): Record<string, boolean> {
  return readFeatureFlags();
}
