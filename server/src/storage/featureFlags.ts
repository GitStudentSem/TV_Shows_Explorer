const featureFlags = new Map<string, boolean>([["show-card-redesign", false]]);

export function readFeatureFlags(): Record<string, boolean> {
  return Object.fromEntries(featureFlags);
}

export function readFeatureFlag(name: string): boolean | undefined {
  return featureFlags.get(name);
}

export function writeFeatureFlag(name: string, value: boolean) {
  featureFlags.set(name, value);
}
