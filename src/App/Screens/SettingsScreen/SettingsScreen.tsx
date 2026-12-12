import { LoginForm } from "../components/LoginForm/LoginForm";
import { TvButton } from "../components/TvButton/TvButton";
import { SETTINGS_PATHS } from "../logic/useChannels";
import { AnalyticsPanel } from "./AnalyticsPanel/AnalyticsPanel";
import { FeatureFlagsPanel } from "./FeatureFlagsPanel/FeatureFlagsPanel";
import { usePresenter } from "./logic/usePresenter";
import styles from "./SettingsScreen.module.css";

export function SettingsScreen() {
  const {
    isFlagsOpen,
    isAnalyticsOpen,
    isLoginOpen,
    openFlags,
    openAnalytics,
  } = usePresenter();

  return (
    <section className={styles.screen} aria-labelledby="settings-title">
      <nav className={styles.sections} aria-label="Разделы настроек">
        <TvButton aria-pressed={isFlagsOpen} onClick={openFlags}>
          Флаги функций
        </TvButton>
        <TvButton aria-pressed={isAnalyticsOpen} onClick={openAnalytics}>
          Аналитика
        </TvButton>
      </nav>
      {isFlagsOpen && <FeatureFlagsPanel />}
      {isAnalyticsOpen && <AnalyticsPanel />}
      {isLoginOpen && <LoginForm defaultReturnTo={SETTINGS_PATHS.index} />}
    </section>
  );
}
