import { useLocation, useNavigate } from "react-router";
import { userStore } from "@/stores/UserStore";
import { logout } from "./tasks/logout";

export function usePresenter(loginPath: string | null) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { status, email } = userStore;

  return {
    isChecking: status === "checking",
    isGuest: status === "guest",
    isAuthorized: status === "authorized",
    email: email ?? "",
    handleLogin: () => {
      if (loginPath) navigate(loginPath, { state: { from: pathname } });
    },
    handleLogout: logout,
  };
}
