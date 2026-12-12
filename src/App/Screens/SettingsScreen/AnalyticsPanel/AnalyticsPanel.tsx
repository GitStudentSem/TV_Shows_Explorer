import { observer } from "mobx-react-lite";
import { Loading } from "@/App/Screens/components/Loading/Loading";
import { LoginPrompt } from "@/App/Screens/components/LoginPrompt/LoginPrompt";
import { SETTINGS_PATHS } from "@/App/Screens/logic/useChannels";
import { AnalyticsReport } from "./AnalyticsReport/AnalyticsReport";
import { usePresenter } from "./logic/usePresenter";

export const AnalyticsPanel = observer(function AnalyticsPanel() {
  const { email, isCheckingSession, isGuest } = usePresenter();

  if (isCheckingSession) return <Loading />;
  if (isGuest) {
    return (
      <LoginPrompt
        title="Аналитика доступна после входа"
        from={SETTINGS_PATHS.analytics}
        loginPath={SETTINGS_PATHS.login}
      />
    );
  }

  return <AnalyticsReport key={email} />;
});
