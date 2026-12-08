"use client"

import { Moon, Sun } from "lucide-react"

import { useTheme } from "@/lib/use-theme"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const next = theme === "dark" ? "light" : "dark"

  return (
    <button
      type="button"
      aria-label={next === "light" ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={theme === "dark"}
      onClick={() => setTheme(next)}
      className="flex size-10 items-center justify-center rounded-full text-neutral-50 transition-opacity hover:bg-white/5"
    >
      {theme === "dark" ? (
        <Sun className="size-5" aria-hidden="true" />
      ) : (
        <Moon className="size-5" aria-hidden="true" />
      )}
    </button>
  )
}
