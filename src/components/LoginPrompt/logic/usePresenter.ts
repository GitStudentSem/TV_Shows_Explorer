import { useNavigate } from "react-router";
import { CHANNEL_PATHS } from "~/app/routing/paths";

export const usePresenter = (
  from: string,
  loginPath: string = CHANNEL_PATHS.login,
) => {
  const navigate = useNavigate();
  return {
    handleLogin: () => navigate(loginPath, { state: { from } }),
  };
};
