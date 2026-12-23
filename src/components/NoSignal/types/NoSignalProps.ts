import type { ApiErrorCode } from "~/lib/api";

export interface NoSignalProps {
  error: ApiErrorCode | null;
  onRetry: () => void;
}
