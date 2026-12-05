import { makeAutoObservable, observableRef } from "mobx";
import type { FeatureFlags } from "../api/featureFlags";

export class FeatureFlagsStore {
  flags: FeatureFlags | null = null;
  initialLoadFailed = false;

  constructor() {
    makeAutoObservable(this, { flags: observableRef }, { autoBind: true });
  }

  get isShowCardRedesignEnabled(): boolean {
    return this.flags?.["show-card-redesign"] ?? false;
  }

  setFlags(flags: FeatureFlags) {
    this.flags = flags;
  }

  markInitialLoadFailed() {
    this.initialLoadFailed = true;
  }
}

export const featureFlagsStore = new FeatureFlagsStore();
