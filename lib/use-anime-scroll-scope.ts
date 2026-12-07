"use client"

import { animate, createScope, onScroll, stagger } from "animejs"
import { type RefObject, useEffect, useEffectEvent, useRef } from "react"

type AnimeScrollHelpers = {
  animate: typeof animate
  onScroll: typeof onScroll
  stagger: typeof stagger
  rootElement: HTMLElement
}

/**
 * Runs Anime.js animations scoped to a section root, skipped when the user
 * prefers reduced motion. Callers register animations inside `setup`.
 */
export function useAnimeScrollScope<T extends HTMLElement>(
  setup: (helpers: AnimeScrollHelpers) => void
): RefObject<T | null> {
  const root = useRef<T | null>(null)
  const onSetup = useEffectEvent(setup)

  useEffect(() => {
    const rootElement = root.current
    if (!rootElement) {
      return
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    const scope = createScope({ root }).add(() => {
      onSetup({ animate, onScroll, stagger, rootElement })
    })

    return () => {
      scope.revert()
    }
  }, [])

  return root
}
