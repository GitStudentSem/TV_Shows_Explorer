import { observer } from "mobx-react-lite";
import type { Show } from "@/api/shows";
import { usePresenter } from "./logic/usePresenter";
import { Noise } from "./Noise/Noise";
import { ShowCard } from "./ShowCard/ShowCard";
import styles from "./ShowSlots.module.css";

export interface ShowSlotsProps {
  shows: Show[];
}

/**
 * Экран всегда поделён на одинаковые слоты под сериалы. Слот без сериала
 * показывает рябь: так выглядит и загрузка, и неполная последняя страница.
 */
export const ShowSlots = observer(function ShowSlots(props: ShowSlotsProps) {
  const { shows, emptySlotKeys, cardVariant } = usePresenter(props);

  return (
    <ul className={styles.slots}>
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} variant={cardVariant} />
      ))}
      {emptySlotKeys.map((key) => (
        <Noise key={key} />
      ))}
    </ul>
  );
});
