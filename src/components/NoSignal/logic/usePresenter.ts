import type { NoSignalProps } from "../types/NoSignalProps";
import { getErrorText } from "./utils/getErrorText";

export function usePresenter({ error, onRetry }: NoSignalProps) {
  return {
    errorText: getErrorText(error),
    onRetry,
  };
}
