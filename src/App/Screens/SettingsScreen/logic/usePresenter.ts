import { useNavigate } from "react-router";
import {
  SETTINGS_PATHS,
  useCurrentChannel,
} from "@/App/Screens/logic/useChannels";

export function usePresenter() {
  const { settingsSection } = useCurrentChannel();
  const navigate = useNavigate();
  const isFlagsOpen = settingsSection === "flags";
  const isAnalyticsOpen = settingsSection === "analytics";

  return {
    isFlagsOpen,
    isAnalyticsOpen,
    isLoginOpen: settingsSection === "login",
    openFlags: () => {
      if (!isFlagsOpen) navigate(SETTINGS_PATHS.flags);
    },
    openAnalytics: () => {
      if (!isAnalyticsOpen) navigate(SETTINGS_PATHS.analytics);
    },
  };
}
