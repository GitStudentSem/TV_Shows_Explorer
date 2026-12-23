import styles from "./Header.module.css";
import type { HeaderProps } from "./types/HeaderProps";
import { UserBadge } from "./UserBadge/UserBadge";

/** Верх корпуса: название и полосы. */
export function Header({ loginPath }: HeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>TV Shows Explorer</h1>
      <UserBadge loginPath={loginPath} />
      <div className={styles.stripes} aria-hidden="true" />
    </header>
  );
}
