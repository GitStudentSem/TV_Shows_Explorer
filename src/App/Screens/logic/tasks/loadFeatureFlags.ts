import { type ApiErrorCode, isAbortError, toApiErrorCode } from "@/api/client";
import { fetchFeatureFlags } from "@/api/featureFlags";
import { featureFlagsStore } from "@/stores/FeatureFlagsStore";

export interface LoadFeatureFlagsResult {
  error: ApiErrorCode | null;
}

export async function loadFeatureFlags(): Promise<LoadFeatureFlagsResult> {
  try {
    const flags = await fetchFeatureFlags();
    const currentFlags = featureFlagsStore.flags;
    const entries = Object.entries(flags);

    if (
      entries.length !== Object.keys(currentFlags).length ||
      entries.some(([name, value]) => currentFlags[name] !== value)
    ) {
      featureFlagsStore.setFlags(flags);
    }
    return { error: null };
  } catch (error) {
    if (isAbortError(error)) return { error: null };
    return { error: toApiErrorCode(error) };
  }
}
