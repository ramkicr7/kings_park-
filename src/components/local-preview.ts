"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const isLocal = () =>
  ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);

// Keep unverified sample qualifications out of published profiles.
export function useLocalPreview() {
  return useSyncExternalStore(subscribe, isLocal, () => false);
}
