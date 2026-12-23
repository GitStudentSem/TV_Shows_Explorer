import { observer } from "mobx-react-lite";
import { Loading } from "~/components/Loading/Loading";
import { LoginPrompt } from "~/components/LoginPrompt/LoginPrompt";
import { OffAir } from "~/components/OffAir/OffAir";
import { SelectHall } from "~/flows/booking/routes/SelectHall/SelectHall";
import { TvButton } from "~/ui-kit/TvButton/TvButton";
import { usePresenter } from "./logic/usePresenter";
import type { BookingFlowProps } from "./types/BookingFlowProps";

export const BookingFlow = observer(function BookingFlow(
  props: BookingFlowProps,
) {
  const {
    isLoading,
    isUnavailable,
    isGuest,
    hallPath,
    showId,
    hallKey,
    returnToCatalog,
  } = usePresenter(props);

  if (isLoading) return <Loading />;
  if (isUnavailable) {
    return (
      <OffAir title="Покупка билетов сейчас недоступна" role="status">
        <TvButton onClick={returnToCatalog}>К каталогу</TvButton>
      </OffAir>
    );
  }
  if (isGuest) {
    return <LoginPrompt title="Войдите, чтобы купить билет" from={hallPath} />;
  }

  return (
    <SelectHall
      key={hallKey}
      showId={showId}
      onReturnToCatalog={returnToCatalog}
    />
  );
});
