import { type ChangeEvent, type FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { CHANNEL_PATHS } from "~/app/routing/paths";
import { type LoginErrorCode, login } from "./tasks/login";
import { getLoginErrorText } from "./utils/getLoginErrorText";

type RouteState = { from?: string };

export function usePresenter(defaultReturnTo: string = CHANNEL_PATHS.search) {
  // Ввод, ожидание и ошибка нужны только этой форме — локальное состояние (7.5).
  const [email, setEmail] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<LoginErrorCode | null>(null);
  const navigate = useNavigate();
  // Откуда пришли на вход: туда и вернёмся (например, в избранное).
  const state = useLocation().state as RouteState;
  const from = state?.from ?? defaultReturnTo;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) return;
    setIsPending(true);
    setError(null);
    const result = await login(email);
    setIsPending(false);

    if (result.error) return setError(result.error);
    navigate(from, { replace: true });
  };

  return {
    email,
    handleEmailChange: (event: ChangeEvent<HTMLInputElement>) =>
      setEmail(event.target.value),
    isSubmitDisabled: isPending || email.trim() === "",
    submitLabel: isPending ? "Входим…" : "Войти",
    hasError: error !== null,
    errorText: error ? getLoginErrorText(error) : "",
    handleSubmit,
  };
}
