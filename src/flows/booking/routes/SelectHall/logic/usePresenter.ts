import { bookingStore } from "~/flows/booking/stores/BookingStore";
import type { SelectHallProps } from "../types/SelectHallProps";
import { selectHall } from "./tasks/selectHall";

export function usePresenter({ onSelected }: SelectHallProps) {
  return {
    showName: bookingStore.options?.show.name,
    choices: bookingStore.halls.map(({ id, name }) => ({
      id,
      label: name,
      isSelected: id === bookingStore.selection.hallId,
      onClick: () => {
        if (selectHall(id)) onSelected();
      },
    })),
  };
}
