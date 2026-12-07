"use client"

import { cn } from "cn"
import { useId } from "react"

import { useTheme } from "@/lib/use-theme"

export function ThemeSlider() {
  const { theme, setTheme } = useTheme()
  const sliderId = useId()

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => setTheme("light")}
        className={cn(
          "font-mono text-[0.65rem] tracking-[0.14em] uppercase transition-colors sm:text-xs",
          theme === "light" ? "text-white" : "text-neutral-500 hover:text-neutral-300"
        )}
      >
        Light
      </button>

      <input
        id={sliderId}
        type="range"
        min={0}
        max={1}
        step={1}
        value={theme === "light" ? 0 : 1}
        aria-label="Color theme"
        aria-valuetext={theme === "light" ? "Light mode" : "Dark mode"}
        onChange={(event) => {
          setTheme(event.currentTarget.value === "0" ? "light" : "dark")
        }}
        className={cn(
          "h-2 w-16 cursor-pointer appearance-none rounded-full bg-neutral-700 sm:w-20",
          "[&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full",
          "[&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-neutral-950 [&::-webkit-slider-thumb]:bg-cta",
          "[&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border",
          "[&::-moz-range-thumb]:border-neutral-950 [&::-moz-range-thumb]:bg-cta"
        )}
      />

      <button
        type="button"
        onClick={() => setTheme("dark")}
        className={cn(
          "font-mono text-[0.65rem] tracking-[0.14em] uppercase transition-colors sm:text-xs",
          theme === "dark" ? "text-white" : "text-neutral-500 hover:text-neutral-300"
        )}
      >
        Dark
      </button>
    </div>
  )
}
