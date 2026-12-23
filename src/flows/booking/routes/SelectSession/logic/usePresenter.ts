import { bookingStore } from "~/flows/booking/stores/BookingStore";
import { formatSessionTime } from "~/lib/dates";
import type { SelectSessionProps } from "../types/SelectSessionProps";
import { selectSession } from "./tasks/selectSession";

export function usePresenter({ onBack, onSelected }: SelectSessionProps) {
  const { hall, selection } = bookingStore;

  return {
    hallName: hall?.name,
    choices:
      hall?.sessions.map(({ id, startsAt }) => ({
        id,
        label: formatSessionTime(startsAt),
        isSelected: id === selection.sessionId,
        onClick: () => {
          if (selectSession(id)) onSelected();
        },
      })) ?? [],
    onBack,
  };
}
