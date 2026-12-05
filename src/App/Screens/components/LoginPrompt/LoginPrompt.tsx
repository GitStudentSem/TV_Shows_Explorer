import { OffAir } from "@/App/Screens/components/OffAir/OffAir";
import { TvButton } from "@/App/Screens/components/TvButton/TvButton";
import { usePresenter } from "./logic/usePresenter";

interface LoginPromptProps {
  title: string;
  from: string;
}

export function LoginPrompt({ title, from }: LoginPromptProps) {
  const { handleLogin } = usePresenter(from);

  return (
    <OffAir title={title} role="status">
      <TvButton onClick={handleLogin}>Войти</TvButton>
    </OffAir>
  );
}
