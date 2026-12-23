import { Toast } from "~/features/toast";
import styles from "./TvScreen.module.css";
import type { TvScreenProps } from "./types/TvScreenProps";

/**
 * Кинескоп: рамка экрана со строками развёртки. Внутри — содержимое канала
 * и бегущая строка уведомлений поверх него, как на новостном канале.
 */
export function TvScreen({ children }: TvScreenProps) {
  return (
    <div className={styles.screen}>
      {children}
      <Toast />
    </div>
  );
}
