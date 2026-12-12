import { useNavigate } from "react-router";

export const usePresenter = (from: string, loginPath = "/login") => {
  const navigate = useNavigate();
  return {
    handleLogin: () => navigate(loginPath, { state: { from } }),
  };
};
