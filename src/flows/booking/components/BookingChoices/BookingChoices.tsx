import { TvButton } from "~/ui-kit/TvButton/TvButton";
import styles from "./BookingChoices.module.css";
import type { BookingChoicesProps } from "./types/BookingChoicesProps";

export function BookingChoices({ choices }: BookingChoicesProps) {
  return (
    <ul className={styles.choices}>
      {choices.map(({ id, label, disabled, isSelected, onClick }) => (
        <li key={id}>
          <TvButton
            aria-pressed={isSelected}
            disabled={disabled}
            onClick={onClick}
          >
            {label}
          </TvButton>
        </li>
      ))}
    </ul>
  );
}
