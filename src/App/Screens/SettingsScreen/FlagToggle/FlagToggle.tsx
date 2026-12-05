import styles from "./FlagToggle.module.css";
import { usePresenter } from "./logic/usePresenter";

export interface FlagToggleProps {
  name: string;
  isEnabled: boolean;
}

export function FlagToggle(props: FlagToggleProps) {
  const { title, flagId, isEnabled, isPending, status, error, handleToggle } =
    usePresenter(props);

  return (
    <li className={styles.row}>
      <div className={styles.details}>
        <strong>{title}</strong>
        {flagId && <code className={styles.flagId}>{flagId}</code>}
      </div>
      <button
        type="button"
        role="switch"
        className={styles.toggle}
        aria-label={title}
        aria-checked={isEnabled}
        aria-busy={isPending}
        aria-disabled={isPending}
        onClick={handleToggle}
      >
        <span className={styles.track} aria-hidden="true" />
        <span aria-hidden="true">{status}</span>
      </button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </li>
  );
}
