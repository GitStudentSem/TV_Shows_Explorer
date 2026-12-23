import { useMatch, useNavigate } from "react-router";
import { SETTINGS_PATHS } from "@/constants/routes";

export function usePresenter() {
  const navigate = useNavigate();
  const isFlagsOpen = useMatch(SETTINGS_PATHS.flags) !== null;
  const analyticsMatch = useMatch(SETTINGS_PATHS.analytics);
  const analyticsAliasMatch = useMatch(SETTINGS_PATHS.analyticsAlias);
  const isAnalyticsOpen =
    analyticsMatch !== null || analyticsAliasMatch !== null;

  return {
    isFlagsOpen,
    isAnalyticsOpen,
    openFlags: () => {
      if (!isFlagsOpen) navigate(SETTINGS_PATHS.flags);
    },
    openAnalytics: () => {
      if (!isAnalyticsOpen) navigate(SETTINGS_PATHS.analytics);
    },
  };
}
