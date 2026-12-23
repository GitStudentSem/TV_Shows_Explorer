import { CHANNEL_PATHS } from "~/app/routing/paths";
import { userStore } from "~/stores/UserStore";

export function usePresenter() {
  return {
    isLoading: userStore.status === "checking",
    isGuest: userStore.status === "guest",
    loginReturnTo: CHANNEL_PATHS["upcoming-shows"],
  };
}
