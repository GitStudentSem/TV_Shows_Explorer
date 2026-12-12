import { TvButton } from "../components/TvButton/TvButton";
import styles from "./AnalyticsScreen.module.css";
import { usePresenter } from "./logic/usePresenter";

export function AnalyticsScreen() {
  const {
    hasAccess,
    viewKey,
    handleKeyChange,
    handleSubmit,
    isLoadingSubjects,
    isSubmitDisabled,
    submitLabel,
    subjectsErrorText,
    subjects,
    historyStatusText,
    historyErrorText,
    retryHistory,
    hasEvents,
    events,
  } = usePresenter();

  return (
    <section className={styles.panel} aria-labelledby="analytics-title">
      {hasAccess ? (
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
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="analytics-key">Ключ просмотра аналитики</label>
          <input
            id="analytics-key"
            type="password"
            autoComplete="off"
            value={viewKey}
            onChange={handleKeyChange}
            readOnly={isLoadingSubjects}
          />
          <TvButton type="submit" disabled={isSubmitDisabled}>
            {submitLabel}
          </TvButton>
          {isLoadingSubjects && <p role="status">Загружаем участников…</p>}
          {subjectsErrorText && <p role="alert">{subjectsErrorText}</p>}
        </form>
      )}
    </section>
  );
}
