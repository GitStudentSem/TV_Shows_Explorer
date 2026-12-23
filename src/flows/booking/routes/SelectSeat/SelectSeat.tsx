import { observer } from "mobx-react-lite";
import { BookingChoices } from "~/flows/booking/components/BookingChoices/BookingChoices";
import { TvButton } from "~/ui-kit/TvButton/TvButton";
import { usePresenter } from "./logic/usePresenter";
import type { SelectSeatProps } from "./types/SelectSeatProps";

export const SelectSeat = observer(function SelectSeat(props: SelectSeatProps) {
  const { sessionTime, choices, onBack } = usePresenter(props);

  return (
    <>
      <p>{sessionTime}</p>
      <TvButton onClick={onBack}>К выбору сеанса</TvButton>
      <BookingChoices choices={choices} />
    </>
  );
});
