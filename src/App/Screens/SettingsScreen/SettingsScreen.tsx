import { Route, Routes } from "react-router";
import { SETTINGS_PATHS } from "@/constants/routes";
import { LoginForm } from "../components/LoginForm/LoginForm";
import { TvButton } from "../components/TvButton/TvButton";
import { AnalyticsPanel } from "./AnalyticsPanel/AnalyticsPanel";
import { FeatureFlagsPanel } from "./FeatureFlagsPanel/FeatureFlagsPanel";
import { usePresenter } from "./logic/usePresenter";
import styles from "./SettingsScreen.module.css";

export function SettingsScreen() {
  const { isFlagsOpen, isAnalyticsOpen, openFlags, openAnalytics } =
    usePresenter();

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
      <Routes>
        <Route path={SETTINGS_PATHS.flags} element={<FeatureFlagsPanel />} />
        <Route path={SETTINGS_PATHS.analytics} element={<AnalyticsPanel />} />
        <Route
          path={SETTINGS_PATHS.analyticsAlias}
          element={<AnalyticsPanel />}
        />
        <Route
          path={SETTINGS_PATHS.login}
          element={<LoginForm defaultReturnTo={SETTINGS_PATHS.index} />}
        />
        <Route path={SETTINGS_PATHS.index} element={null} />
      </Routes>
    </section>
  );
}
