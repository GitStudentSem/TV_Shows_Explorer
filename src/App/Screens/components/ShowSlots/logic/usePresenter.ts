import { featureFlagsStore } from "@/stores/FeatureFlagsStore";
import type { ShowCardProps } from "../ShowCard/types/ShowCardProps";
import type { ShowSlotsProps } from "../types/ShowSlotsProps";

/** Столько сериалов на экране. Совпадает с PAGE_SIZE на сервере. */
const SLOT_COUNT = 3;

export function usePresenter({ shows, channel }: ShowSlotsProps) {
  const cardVariant: ShowCardProps["variant"] =
    featureFlagsStore.isShowCardRedesignEnabled ? "tv-guide" : "classic";

  const cards =
    shows?.map((show) => ({ show, variant: cardVariant, channel })) ?? [];
  const emptyCount = Math.max(SLOT_COUNT - cards.length, 0);

  return {
    cards,
    emptySlotKeys: Array.from(
      { length: emptyCount },
      (_, index) => `empty-${SLOT_COUNT - emptyCount + index}`,
    ),
  };
}
