import { userStore } from "~/stores/UserStore";

export function usePresenter() {
  const { email, status } = userStore;
  return {
    email,
    isCheckingSession: status === "checking",
    isGuest: status === "guest",
  };
}
