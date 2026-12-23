import { type ToastKind, toastStore } from "./store/ToastStore";

export function showToast(kind: ToastKind, showName?: string) {
  toastStore.show(kind, showName);
}
