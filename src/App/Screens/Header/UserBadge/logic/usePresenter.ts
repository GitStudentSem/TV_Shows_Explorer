import { useNavigate } from "react-router";
import {
  SETTINGS_PATHS,
  useCurrentChannel,
} from "@/App/Screens/logic/useChannels";
import { userStore } from "@/stores/UserStore";
import { logout } from "./tasks/logout";

export function usePresenter() {
  const navigate = useNavigate();
  const { channel, location, settingsSection } = useCurrentChannel();
  const { status, email } = userStore;

  return {
    isChecking: status === "checking",
    isGuest: status === "guest",
    isAuthorized: status === "authorized",
    email: email ?? "",
    handleLogin: () => {
      if (channel === "login" || settingsSection === "login") return;
      const loginPath =
        channel === "settings" ? SETTINGS_PATHS.login : "/login";
      navigate(loginPath, { state: { from: location.pathname } });
    },
    handleLogout: logout,
  };
}
