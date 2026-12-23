import { observer } from "mobx-react-lite";
import { TvButton } from "@/App/Screens/components/TvButton/TvButton";
import { usePresenter } from "./logic/usePresenter";
import type { UserBadgeProps } from "./types/UserBadgeProps";
import styles from "./UserBadge.module.css";

export const UserBadge = observer(function UserBadge({
  loginPath,
}: UserBadgeProps) {
  const {
    isChecking,
    isGuest,
    isAuthorized,
    email,
    handleLogin,
    handleLogout,
  } = usePresenter(loginPath);

  return (
    <div className={styles.badge}>
      {isChecking && <span>…</span>}
      {isGuest && <TvButton onClick={handleLogin}>Войти</TvButton>}
      {isAuthorized && (
        <>
          <span className={styles.email} title={email}>
            {email}
          </span>
          <TvButton onClick={handleLogout}>Выйти</TvButton>
        </>
      )}
    </div>
  );
});
