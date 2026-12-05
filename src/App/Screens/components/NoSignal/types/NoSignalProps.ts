import type { ApiErrorCode } from "@/api/client";

export interface NoSignalProps {
  error: ApiErrorCode | null;
  onRetry: () => void;
}
