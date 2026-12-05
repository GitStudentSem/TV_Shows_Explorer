export function getPageVisibility(): DocumentVisibilityState {
  return document.visibilityState;
}

export function subscribeToPageVisibility(onChange: () => void): () => void {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}
