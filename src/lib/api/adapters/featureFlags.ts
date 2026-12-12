import { request } from "../core/client";

export type FeatureFlags = Readonly<Partial<Record<string, boolean>>>;

interface FeatureFlagsResponse {
  flags: FeatureFlags;
}

let flagsController: AbortController | null = null;

export async function fetchFeatureFlags(): Promise<FeatureFlags> {
  abortFetchFeatureFlags();
  const controller = new AbortController();
  flagsController = controller;

  try {
    const { flags } = await request<FeatureFlagsResponse>(
      "/api/feature-flags",
      {
        signal: controller.signal,
      },
    );
    controller.signal.throwIfAborted();
    return flags;
  } catch (error) {
    controller.signal.throwIfAborted();
    throw error;
  } finally {
    if (flagsController === controller) flagsController = null;
  }
}

export function abortFetchFeatureFlags() {
  flagsController?.abort();
  flagsController = null;
}

interface FeatureFlagUpdate {
  name: string;
  value: boolean;
}

export function putFeatureFlag(
  name: string,
  value: boolean,
): Promise<FeatureFlagUpdate> {
  return request<FeatureFlagUpdate>(
    `/api/feature-flags/${encodeURIComponent(name)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value }),
    },
  );
}
