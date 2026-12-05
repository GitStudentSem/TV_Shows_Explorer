import { type ApiErrorCode, isAbortError, toApiErrorCode } from "@/api/client";
import { fetchFeatureFlags } from "@/api/featureFlags";
import { featureFlagsStore } from "@/stores/FeatureFlagsStore";

export interface LoadFeatureFlagsResult {
  error: ApiErrorCode | null;
}

export async function loadFeatureFlags(): Promise<LoadFeatureFlagsResult> {
  const previousFlags = featureFlagsStore.flags;
  try {
    const flags = await fetchFeatureFlags();
    // A confirmed edit may have updated the store while this poll was in flight.
    if (featureFlagsStore.flags !== previousFlags) return { error: null };

    const entries = Object.entries(flags);
    if (
      previousFlags === null ||
      entries.length !== Object.keys(previousFlags).length ||
      entries.some(([name, value]) => previousFlags[name] !== value)
    ) {
      featureFlagsStore.setFlags(flags);
    }
    return { error: null };
  } catch (error) {
    if (isAbortError(error)) return { error: null };
    if (featureFlagsStore.flags === null)
      featureFlagsStore.markInitialLoadFailed();
    return { error: toApiErrorCode(error) };
  }
}
