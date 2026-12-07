"use client"

import { type RefObject, useEffect, useRef } from "react"

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

/**
 * Drives a sticky scroll stage by writing CSS variables onto the stage element.
 * Used for the hero laptop open sequence.
 */
export function useScrollStage<T extends HTMLElement>(): RefObject<T | null> {
  const root = useRef<T | null>(null)

  useEffect(() => {
    const stage = root.current
    if (!stage) {
      return
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    function write(progress: number) {
      if (!stage) {
        return
      }

      const open = reduced ? 1 : smoothstep(0.04, 0.58, progress)
      const copy = reduced ? 1 : 1 - smoothstep(0.06, 0.34, progress)
      const hint = reduced ? 0 : 1 - smoothstep(0.02, 0.18, progress)
      const word = reduced ? 0.55 : smoothstep(0.22, 0.55, progress)
      const fade = reduced ? 1 : smoothstep(0.45, 0.78, progress)
      const lift = reduced ? 1 : smoothstep(0.08, 0.62, progress)

      stage.style.setProperty("--p", progress.toFixed(4))
      stage.style.setProperty("--open", open.toFixed(4))
      stage.style.setProperty("--copy", copy.toFixed(4))
      stage.style.setProperty("--hint", hint.toFixed(4))
      stage.style.setProperty("--word", word.toFixed(4))
      stage.style.setProperty("--fade", fade.toFixed(4))
      stage.style.setProperty("--lift", lift.toFixed(4))
      stage.dataset.open = open > 0.85 ? "true" : "false"
    }

    function update() {
      if (!stage) {
        return
      }
      if (reduced) {
        write(1)
        return
      }

      const total = Math.max(stage.offsetHeight - window.innerHeight, 1)
      const progress = clamp(-stage.getBoundingClientRect().top / total, 0, 1)
      write(progress)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)

    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return root
}
