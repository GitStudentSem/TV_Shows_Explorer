import { OffAir } from "@/App/Screens/components/OffAir/OffAir";
import { TvButton } from "@/App/Screens/components/TvButton/TvButton";
import { usePresenter } from "./logic/usePresenter";

export function LoginPrompt() {
  const { handleLogin } = usePresenter();

  return (
    <OffAir title="Избранное доступно после входа" role="status">
      <TvButton onClick={handleLogin}>Войти</TvButton>
    </OffAir>
  );
}
