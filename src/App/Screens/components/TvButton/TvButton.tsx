import styles from "./TvButton.module.css";
import type { TvButtonProps } from "./types/TvButtonProps";

export function TvButton({ type = "button", ...props }: TvButtonProps) {
  return <button {...props} type={type} className={styles.button} />;
}
