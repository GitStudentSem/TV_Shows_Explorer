import { useState } from "react";
import { useNavigate } from "react-router";
import { CHANNEL_PATHS } from "~/app/routing/paths";
import { showToast } from "~/features/toast";
import type { Show } from "~/lib/api";
import { favoritesStore } from "~/stores/FavoritesStore";
import { userStore } from "~/stores/UserStore";
import { recordAnalyticsEvent } from "~/tasks/recordAnalyticsEvent";
import { toggleFavorite } from "./tasks/toggleFavorite";

export function usePresenter(show: Show) {
  // Запрос одного клика нужен только этой звёздочке — локальное состояние (7.5).
  const [isPending, setIsPending] = useState(false);
  // Звёздочка уже переключилась (optimistic UI), поэтому читаем стор как есть.
  const isFavorite = favoritesStore.has(show.id);
  const navigate = useNavigate();
  const isAuthorized = userStore.isAuthorized;

  const handleClick = async () => {
    // Пока сервер не ответил, повторные клики игнорируем: иначе откат одного
    // запроса перепутается с результатом другого.
    if (isPending) return;
    void recordAnalyticsEvent({
      type: "favorite_clicked",
      payload: {
        showId: show.id,
        action: isFavorite ? "remove" : "add",
        requiresLogin: !isAuthorized,
      },
    });
    // Гостя ведём на вход. Это навигация, поэтому она в Presenter, а не в задаче (1.6).
    if (!isAuthorized) return navigate(CHANNEL_PATHS.login);
    setIsPending(true);
    const result = await toggleFavorite(show);
    setIsPending(false);

    if (result.error === "unauthorized") {
      showToast("session-expired");
      return navigate(CHANNEL_PATHS.login);
    }
    if (result.error) showToast("favorite-error", show.name);
  };

  return {
    icon: isFavorite ? "✦" : "✧",
    isPressed: isFavorite,
    isBusy: isPending,
    label: !isAuthorized
      ? `Войдите, чтобы добавить «${show.name}» в избранное`
      : isFavorite
        ? `Убрать «${show.name}» из избранного`
        : `Добавить «${show.name}» в избранное`,
    handleClick,
  };
}
