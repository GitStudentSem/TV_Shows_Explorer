import { useSyncExternalStore } from "react";
import {
  getPageVisibility,
  subscribeToPageVisibility,
} from "../core/pageVisibility";

function getIsPageVisible(): boolean {
  return getPageVisibility() === "visible";
}

export function usePageVisibility(): boolean {
  return useSyncExternalStore(subscribeToPageVisibility, getIsPageVisible);
}
