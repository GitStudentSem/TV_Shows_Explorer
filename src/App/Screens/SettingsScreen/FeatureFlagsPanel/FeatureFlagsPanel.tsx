import { observer } from "mobx-react-lite";
import { LoginPrompt } from "@/App/Screens/components/LoginPrompt/LoginPrompt";
import { SETTINGS_PATHS } from "@/App/Screens/logic/useChannels";
import styles from "./FeatureFlagsPanel.module.css";
import { FlagToggle } from "./FlagToggle/FlagToggle";
import { usePresenter } from "./logic/usePresenter";

export const FeatureFlagsPanel = observer(function FeatureFlagsPanel() {
  const { isGuest, hasFlags, flags, statusText } = usePresenter();

  if (isGuest) {
    return (
      <LoginPrompt
        title="Войдите, чтобы управлять флагами"
        from={SETTINGS_PATHS.flags}
        loginPath={SETTINGS_PATHS.login}
      />
    );
  }

  return (
    <section className={styles.panel} aria-label="Флаги функций">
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
