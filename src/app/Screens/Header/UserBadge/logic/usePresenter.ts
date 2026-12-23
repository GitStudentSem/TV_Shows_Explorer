import { useNavigate } from "react-router";
import { buildBookingPath } from "~/app/routing/bookingPaths";
import { CHANNEL_PATHS, SETTINGS_PATHS } from "~/app/routing/paths";
import { useCurrentChannel } from "~/app/routing/useChannels";
import { userStore } from "~/stores/UserStore";
import { logout } from "./tasks/logout";

export function usePresenter() {
  const navigate = useNavigate();
  const { channel, location, settingsSection, bookingRoute } =
    useCurrentChannel();
  const { status, email } = userStore;

  return {
    isChecking: status === "checking",
    isGuest: status === "guest",
    isAuthorized: status === "authorized",
    email: email ?? "",
    handleLogin: () => {
      if (channel === "login" || settingsSection === "login") return;
      const loginPath =
        channel === "settings" ? SETTINGS_PATHS.login : CHANNEL_PATHS.login;
      const from = bookingRoute
        ? buildBookingPath(bookingRoute.showId, "hall")
        : location.pathname;
      navigate(loginPath, { state: { from } });
    },
    handleLogout: logout,
  };
}
