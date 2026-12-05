import { observer } from "mobx-react-lite";
import { LoginPrompt } from "../components/LoginPrompt/LoginPrompt";
import { FlagToggle } from "./FlagToggle/FlagToggle";
import { usePresenter } from "./logic/usePresenter";
import styles from "./SettingsScreen.module.css";

export const SettingsScreen = observer(function SettingsScreen() {
  const { isGuest, hasFlags, flags, statusText } = usePresenter();

  if (isGuest) {
    return (
      <LoginPrompt title="Войдите, чтобы управлять флагами" from="/settings" />
    );
  }

  return (
    <section className={styles.panel} aria-labelledby="settings-title">
      <h3 className={styles.title}>Флаги функций</h3>
      {statusText && <p role="status">{statusText}</p>}
      {hasFlags && (
        <ul className={styles.flags}>
          {flags.map((flag) => (
            <FlagToggle key={flag.name} {...flag} />
          ))}
        </ul>
      )}
    </section>
  );
});
