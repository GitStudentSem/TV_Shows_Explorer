import type { AnalyticsHistoryEvent } from "~/lib/api";

const CHANNEL_NAMES = {
  search: "Поиск",
  favorites: "Избранное",
  settings: "Настройки",
  login: "Вход",
  booking: "Оформление билета",
  "upcoming-shows": "Предстоящие шоу",
} as const;

export function formatAnalyticsEvent({ type, payload }: AnalyticsHistoryEvent) {
  switch (type) {
    case "page_viewed":
      if (payload.channel === "analytics") return "Открыл раздел «Аналитика»";
      return `Открыл канал «${CHANNEL_NAMES[payload.channel]}»`;
    case "search_input_changed":
      return `Изменил запрос (длина ${payload.lengthRange.replace("-", "–")})`;
    case "search_cleared":
      return "Очистил строку поиска";
    case "search_started": {
      const trigger = payload.trigger === "submit" ? "вручную" : "после паузы";
      return `Запустил поиск ${trigger} (длина ${payload.lengthRange.replace("-", "–")})`;
    }
    case "genre_changed":
      return payload.genre
        ? `Выбрал жанр «${payload.genre}»`
        : "Сбросил фильтр по жанру";
    case "page_changed": {
      const section = payload.channel === "search" ? "поиска" : "избранного";
      return `Сменил страницу ${section} с ${payload.from} на ${payload.to}`;
    }
    case "favorite_clicked": {
      const action =
        payload.action === "add"
          ? "добавления в избранное"
          : "удаления из избранного";
      const login = payload.requiresLogin ? " (требовался вход)" : "";
      return `Нажал кнопку ${action} для сериала №${payload.showId}${login}`;
    }
    case "show_opened":
      return `Перешёл к сериалу «${payload.showName}»`;
    case "load_retried":
      return `Повторил загрузку канала «${CHANNEL_NAMES[payload.channel]}»`;
    case "login_submitted":
      return "Отправил форму входа";
    case "login_succeeded":
      return "Вошёл в учётную запись";
    case "logout_succeeded":
      return "Вышел из учётной записи";
    case "favorite_added":
      return `Добавил «${payload.showName}» в избранное`;
    case "favorite_removed":
      return `Убрал «${payload.showName}» из избранного`;
    case "feature_flag_changed": {
      const action = payload.value ? "Включил" : "Выключил";
      return `${action} флаг «${payload.name}»`;
    }
  }
}
