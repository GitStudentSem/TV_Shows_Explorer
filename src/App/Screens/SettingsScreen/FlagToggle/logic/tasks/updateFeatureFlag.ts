import {
  type ApiErrorCode,
  hasToken,
  putFeatureFlag,
  toApiErrorCode,
} from "@/lib/api";
import { featureFlagsStore } from "@/stores/FeatureFlagsStore";
import { userStore } from "@/stores/UserStore";
import { endSession } from "@/tasks/endSession";

export async function updateFeatureFlag(
  name: string,
  value: boolean,
): Promise<{ error: ApiErrorCode | null }> {
  try {
    const saved = await putFeatureFlag(name, value);
    featureFlagsStore.setFlags({
      ...featureFlagsStore.flags,
      [saved.name]: saved.value,
    });
    return { error: null };
  } catch (error) {
    const code = toApiErrorCode(error);
    if (code === "unauthorized" && userStore.isAuthorized && !hasToken()) {
      endSession();
    }
    return { error: code };
  }
}
