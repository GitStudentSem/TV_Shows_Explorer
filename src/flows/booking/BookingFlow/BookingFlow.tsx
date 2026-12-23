import { observer } from "mobx-react-lite";
import { Loading } from "~/components/Loading/Loading";
import { LoginPrompt } from "~/components/LoginPrompt/LoginPrompt";
import { NoSignal } from "~/components/NoSignal/NoSignal";
import { OffAir } from "~/components/OffAir/OffAir";
import { BookingSummary } from "~/flows/booking/routes/BookingSummary/BookingSummary";
import { SelectHall } from "~/flows/booking/routes/SelectHall/SelectHall";
import { SelectSeat } from "~/flows/booking/routes/SelectSeat/SelectSeat";
import { SelectSession } from "~/flows/booking/routes/SelectSession/SelectSession";
import { TvButton } from "~/ui-kit/TvButton/TvButton";
import styles from "./BookingFlow.module.css";
import { usePresenter } from "./logic/usePresenter";
import type { BookingFlowProps } from "./types/BookingFlowProps";

export const BookingFlow = observer(function BookingFlow(
  props: BookingFlowProps,
) {
  const {
    isAccessLoading,
    isGuest,
    isLoading,
    unavailableTitle,
    isEmpty,
    error,
    activeStep,
    headingRef,
    title,
    hallPath,
    showId,
    returnToCatalog,
    isFlowCurrent,
    refresh,
    goToHall,
    goToSession,
    goToSeat,
    goToSummary,
  } = usePresenter(props);

  if (isAccessLoading) return <Loading />;
  if (unavailableTitle) {
    return (
      <OffAir title={unavailableTitle} role="status">
        <TvButton onClick={returnToCatalog}>К каталогу</TvButton>
      </OffAir>
    );
  }
  if (isGuest) {
    return <LoginPrompt title="Войдите, чтобы купить билет" from={hallPath} />;
  }
  if (isLoading) return <Loading />;
  if (error) return <NoSignal error={error} onRetry={refresh} />;
  if (isEmpty) {
    return (
      <OffAir title="Нет доступных вариантов" role="status">
        <TvButton onClick={returnToCatalog}>К каталогу</TvButton>
      </OffAir>
    );
  }

  return (
    <section className={styles.screen} aria-labelledby="booking-title">
      <h2 id="booking-title" ref={headingRef} tabIndex={-1}>
        {title}
      </h2>
      {activeStep === "hall" && <SelectHall onSelected={goToSession} />}
      {activeStep === "session" && (
        <SelectSession onBack={goToHall} onSelected={goToSeat} />
      )}
      {activeStep === "seat" && (
        <SelectSeat onBack={goToSession} onSelected={goToSummary} />
      )}
      {activeStep === "summary" && (
        <BookingSummary
          showId={showId}
          isFlowCurrent={isFlowCurrent}
          onBack={goToSeat}
          onRefresh={refresh}
        />
      )}
    </section>
  );
});
