import { OffAir } from "@/App/Screens/components/OffAir/OffAir";
import { TvButton } from "@/App/Screens/components/TvButton/TvButton";
import { usePresenter } from "./logic/usePresenter";
import type { LoginPromptProps } from "./types/LoginPromptProps";

export function LoginPrompt({ title, from, loginPath }: LoginPromptProps) {
  const { handleLogin } = usePresenter(from, loginPath);

  return (
    <OffAir title={title} role="status">
      <TvButton onClick={handleLogin}>Войти</TvButton>
    </OffAir>
  );
}
