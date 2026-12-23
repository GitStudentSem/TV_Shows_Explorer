import { observer } from "mobx-react-lite";
import { TvButton } from "~/ui-kit/TvButton/TvButton";
import styles from "./BuyTicketButton.module.css";
import { usePresenter } from "./logic/usePresenter";
import type { BuyTicketButtonProps } from "./types/BuyTicketButtonProps";

export const BuyTicketButton = observer(function BuyTicketButton(
  props: BuyTicketButtonProps,
) {
  const { isVisible, label, handleBuyTicket } = usePresenter(props);
  if (!isVisible) return null;

  return (
    <div className={styles.action}>
      <TvButton aria-label={label} onClick={handleBuyTicket}>
        Buy Ticket
      </TvButton>
    </div>
  );
});
