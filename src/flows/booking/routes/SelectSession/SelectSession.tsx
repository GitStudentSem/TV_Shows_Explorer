import { observer } from "mobx-react-lite";
import { BookingChoices } from "~/flows/booking/components/BookingChoices/BookingChoices";
import { TvButton } from "~/ui-kit/TvButton/TvButton";
import { usePresenter } from "./logic/usePresenter";
import type { SelectSessionProps } from "./types/SelectSessionProps";

export const SelectSession = observer(function SelectSession(
  props: SelectSessionProps,
) {
  const { hallName, choices, onBack } = usePresenter(props);

  return (
    <>
      <p>{hallName}</p>
      <TvButton onClick={onBack}>К выбору зала</TvButton>
      <BookingChoices choices={choices} />
    </>
  );
});
