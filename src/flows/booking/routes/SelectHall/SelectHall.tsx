import { observer } from "mobx-react-lite";
import { BookingChoices } from "~/flows/booking/components/BookingChoices/BookingChoices";
import { usePresenter } from "./logic/usePresenter";
import type { SelectHallProps } from "./types/SelectHallProps";

export const SelectHall = observer(function SelectHall(props: SelectHallProps) {
  const { showName, choices } = usePresenter(props);

  return (
    <>
      <p>{showName}</p>
      <BookingChoices choices={choices} />
    </>
  );
});
