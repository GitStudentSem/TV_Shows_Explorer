import { observer } from "mobx-react-lite";
import { TvButton } from "~/ui-kit/TvButton/TvButton";
import styles from "./BookingSummary.module.css";
import { usePresenter } from "./logic/usePresenter";
import type { BookingSummaryProps } from "./types/BookingSummaryProps";

export const BookingSummary = observer(function BookingSummary(
  props: BookingSummaryProps,
) {
  const {
    showName,
    hallName,
    sessionTime,
    seatLabel,
    errorText,
    isPending,
    actionLabel,
    onAction,
    onBack,
  } = usePresenter(props);

  return (
    <>
      <dl className={styles.details}>
        <dt>Сериал</dt>
        <dd>{showName}</dd>
        <dt>Зал</dt>
        <dd>{hallName}</dd>
        <dt>Сеанс</dt>
        <dd>{sessionTime}</dd>
        <dt>Место</dt>
        <dd>{seatLabel}</dd>
      </dl>
      {errorText && (
        <p className={styles.error} role="alert">
          {errorText}
        </p>
      )}
      <div className={styles.actions}>
        <TvButton onClick={onBack}>К выбору места</TvButton>
        <TvButton disabled={isPending} onClick={onAction}>
          {actionLabel}
        </TvButton>
      </div>
    </>
  );
});
