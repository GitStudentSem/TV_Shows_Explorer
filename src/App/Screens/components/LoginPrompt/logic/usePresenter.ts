import { useNavigate } from "react-router";

export const usePresenter = (from: string) => {
  const navigate = useNavigate();
  return {
    handleLogin: () => navigate("/login", { state: { from } }),
  };
};
