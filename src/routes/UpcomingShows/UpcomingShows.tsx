import { observer } from "mobx-react-lite";
import { Loading } from "~/components/Loading/Loading";
import { LoginPrompt } from "~/components/LoginPrompt/LoginPrompt";
import { NoSignal } from "~/components/NoSignal/NoSignal";
import { OffAir } from "~/components/OffAir/OffAir";
import { TvButton } from "~/ui-kit/TvButton/TvButton";
import { usePresenter } from "./logic/usePresenter";
import styles from "./UpcomingShows.module.css";

export const UpcomingShows = observer(function UpcomingShows() {
  const {
    isLoading,
    isGuest,
    loginReturnTo,
    error,
    isEmpty,
    tickets,
    retry,
    returnToCatalog,
  } = usePresenter();

  if (isLoading) return <Loading />;
  if (isGuest) {
    return (
      <LoginPrompt
        title="Войдите, чтобы посмотреть предстоящие шоу"
        from={loginReturnTo}
      />
    );
  }
  if (error) return <NoSignal error={error} onRetry={retry} />;
  if (isEmpty) {
    return (
      <OffAir title="Нет предстоящих шоу" role="status">
        <TvButton onClick={returnToCatalog}>К каталогу</TvButton>
      </OffAir>
    );
  }

  return (
    <section
      className={styles.screen}
      aria-labelledby="upcoming-shows-title"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: The list needs a tab stop for keyboard scrolling.
      tabIndex={0}
    >
      <h2 className={styles.title} id="upcoming-shows-title">
        Предстоящие шоу
      </h2>
      <ul className={styles.tickets}>
        {tickets.map((ticket) => (
          <li className={styles.ticket} key={ticket.id}>
            <h3 className={styles.show}>{ticket.showName}</h3>
            <p className={styles.details}>
              <time dateTime={ticket.startsAt}>{ticket.sessionTime}</time>
              <span>{ticket.hallName}</span>
              <span>{ticket.seatLabel}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
});
