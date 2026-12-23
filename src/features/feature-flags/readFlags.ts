import { featureFlagsStore } from "./store/FeatureFlagsStore";

export function getFeatureFlagsState() {
  const { flags, initialLoadFailed } = featureFlagsStore;
  return { flags, initialLoadFailed };
}

export function isShowCardRedesignEnabled(): boolean {
  return featureFlagsStore.isShowCardRedesignEnabled;
}

export function readMovieTicketBookingFlag(): boolean | undefined {
  return featureFlagsStore.flags?.["movie-ticket-booking"];
}
