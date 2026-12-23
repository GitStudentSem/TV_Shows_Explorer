export interface BookingChoice {
  id: string;
  label: string;
  disabled?: boolean;
  isSelected: boolean;
  onClick: () => void;
}

export interface BookingChoicesProps {
  choices: BookingChoice[];
}
