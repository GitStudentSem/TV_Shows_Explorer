import { TvButton } from "@/App/Screens/components/TvButton/TvButton";
import styles from "./AnalyticsReport.module.css";
import { usePresenter } from "./logic/usePresenter";

export function AnalyticsReport() {
  const {
    hasSubjects,
    isLoadingSubjects,
    subjectsErrorText,
    retrySubjects,
    subjects,
    historyStatusText,
    historyErrorText,
    retryHistory,
    hasEvents,
    events,
  } = usePresenter();

  return (
    <section className={styles.panel} aria-label="Аналитика">
      {isLoadingSubjects && <p role="status">Загружаем участников…</p>}
      {subjectsErrorText && (
        <div className={styles.feedback}>
          <p role="alert">{subjectsErrorText}</p>
          <TvButton onClick={retrySubjects}>Повторить</TvButton>
        </div>
      )}
      {hasSubjects && (
        <div className={styles.content}>
          <nav className={styles.subjects} aria-labelledby="analytics-subjects">
            <h3 id="analytics-subjects">Участники</h3>
            <ul className={styles.list}>
              {subjects.map((subject) => (
                <li key={subject.id}>
                  <button
                    className={styles.subject}
                    type="button"
                    aria-pressed={subject.isSelected}
                    onClick={subject.handleClick}
                  >
                    {subject.label}
                    <small>{subject.eventCountText}</small>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <section
            className={styles.history}
            aria-labelledby="analytics-history"
            // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users need to focus the scrollable history.
            tabIndex={0}
          >
            <h3 id="analytics-history">История действий</h3>
            <p role="status">{historyStatusText}</p>
            {historyErrorText && (
              <div className={styles.feedback}>
                <p role="alert">{historyErrorText}</p>
                <TvButton onClick={retryHistory}>Повторить</TvButton>
              </div>
            )}
            {hasEvents && (
              <ol className={styles.timeline}>
                {events.map((event) => (
                  <li key={event.id}>
                    <time dateTime={event.occurredAt}>{event.time}</time>
                    <p>{event.text}</p>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
