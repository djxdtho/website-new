"use client"

import { useCallback, useSyncExternalStore } from "react"

// useSyncExternalStore keeps server and first client render in agreement (false),
// then switches to the real value, without setting state inside an effect.
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener("change", onChange)
      return () => mql.removeEventListener("change", onChange)
    },
    [query],
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}
