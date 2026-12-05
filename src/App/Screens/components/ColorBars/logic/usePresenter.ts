import styles from "../ColorBars.module.css";
import type { ColorBarsProps } from "../types/ColorBarsProps";

export function usePresenter({ className }: ColorBarsProps) {
  const classNames = className
    ? `${styles.colorBars} ${className}`
    : styles.colorBars;
  return {
    classNames,
  };
}
