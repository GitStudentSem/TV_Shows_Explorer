import { OffAir } from "~/components/OffAir/OffAir";
import { usePresenter } from "./logic/usePresenter";
import styles from "./NoSignal.module.css";
import type { NoSignalProps } from "./types/NoSignalProps";

/**
 * Канал не работает. Любая ошибка загрузки на экране выглядит одинаково —
 * профилактика, текст по коду ошибки и «Повторить».
 */
export function NoSignal(props: NoSignalProps) {
  const { errorText, onRetry } = usePresenter(props);

  return (
    <OffAir title="Нет сигнала" role="alert">
      <p>{errorText}</p>
      <button type="button" className={styles.button} onClick={onRetry}>
        Повторить
      </button>
    </OffAir>
  );
}
