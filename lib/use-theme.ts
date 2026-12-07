"use client"

import { useSyncExternalStore } from "react"

import { applyTheme, readTheme, subscribeTheme, type Theme } from "@/lib/theme"

function getServerTheme(): Theme {
  return "light"
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, getServerTheme)

  function setTheme(next: Theme) {
    applyTheme(next)
  }

  return { theme, setTheme }
}
