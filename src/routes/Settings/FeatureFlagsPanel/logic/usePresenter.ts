import { getFeatureFlagsState } from "~/features/feature-flags";
import { userStore } from "~/stores/UserStore";

export function usePresenter() {
  const { status } = userStore;
  const { flags, initialLoadFailed } = getFeatureFlagsState();
  const entries = Object.entries(flags ?? {});
  let statusText = "";

  if (status === "checking") {
    statusText = "Проверяем вход…";
  } else if (flags === null) {
    statusText = initialLoadFailed
      ? "Не удалось загрузить флаги. Повторяем попытку…"
      : "Загружаем флаги…";
  } else if (entries.length === 0) {
    statusText = "Нет зарегистрированных флагов.";
  }

  return {
    isGuest: status === "guest",
    hasFlags: status === "authorized" && entries.length > 0,
    statusText,
    flags:
      status === "authorized"
        ? entries.map(([name, value]) => ({ name, isEnabled: value === true }))
        : [],
  };
}
