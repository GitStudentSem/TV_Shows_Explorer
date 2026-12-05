import { useLocation, useNavigate } from "react-router";
import { userStore } from "@/stores/UserStore";
import { logout } from "./tasks/logout";

export function usePresenter() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { status, email } = userStore;

  return {
    isChecking: status === "checking",
    isGuest: status === "guest",
    isAuthorized: status === "authorized",
    email: email ?? "",
    handleLogin: () => {
      if (pathname !== "/login") {
        navigate("/login", { state: { from: pathname } });
      }
    },
    handleLogout: logout,
  };
}
