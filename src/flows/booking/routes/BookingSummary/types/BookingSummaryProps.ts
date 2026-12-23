export interface BookingSummaryProps {
  showId: number;
  isFlowCurrent: () => boolean;
  onBack: () => void;
  onRefresh: () => void;
}
