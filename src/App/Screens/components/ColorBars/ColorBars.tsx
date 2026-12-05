import { usePresenter } from "./logic/usePresenter";
import type { ColorBarsProps } from "./types/ColorBarsProps";

/** Настроечная таблица: заглушка для отсутствующего постера, экрана профилактики. */
export function ColorBars({ className, ...props }: ColorBarsProps) {
  const { classNames } = usePresenter({ className });

  return <div className={classNames} {...props} />;
}
