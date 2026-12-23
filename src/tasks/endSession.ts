import { clearBookingDraft } from "~/flows/booking/tasks/clearBookingDraft";
import { favoritesPageStore } from "~/stores/FavoritesPageStore";
import { favoritesStore } from "~/stores/FavoritesStore";
import { userStore } from "~/stores/UserStore";

export function endSession() {
  userStore.setGuest();
  clearBookingDraft();
  favoritesStore.clear();
  favoritesPageStore.reset();
}
