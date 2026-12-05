import { useState } from "react";
import type { FlagToggleProps } from "../types/FlagToggleProps";
import { updateFeatureFlag } from "./tasks/updateFeatureFlag";

export function usePresenter({ name, isEnabled }: FlagToggleProps) {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");
  const isRedesignFlag = name === "show-card-redesign";

  const handleToggle = async () => {
    if (isPending) return;
    setError("");
    setIsPending(true);
    const result = await updateFeatureFlag(name, !isEnabled);
    setIsPending(false);
    if (result.error) {
      setError("Не удалось сохранить флаг. Попробуйте ещё раз.");
    }
  };

  return {
    title: isRedesignFlag ? "Оформление карточек" : name,
    flagId: isRedesignFlag ? name : "",
    status: isPending ? "Сохраняем…" : isEnabled ? "Включён" : "Выключен",
    isEnabled,
    isPending,
    error,
    handleToggle,
  };
}
