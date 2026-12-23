import { bookingStore } from "~/flows/booking/stores/BookingStore";
import { formatSessionTime } from "~/lib/dates";
import type { SelectSeatProps } from "../types/SelectSeatProps";
import { selectSeat } from "./tasks/selectSeat";

export function usePresenter({ onBack, onSelected }: SelectSeatProps) {
  const { hall, session, selection } = bookingStore;

  return {
    sessionTime: session && formatSessionTime(session.startsAt),
    choices:
      hall?.seats.map(({ id, label, available }) => ({
        id,
        label: available ? label : `${label} · недоступно`,
        disabled: !available,
        isSelected: id === selection.seatId,
        onClick: () => {
          if (selectSeat(id)) onSelected();
        },
      })) ?? [],
    onBack,
  };
}
