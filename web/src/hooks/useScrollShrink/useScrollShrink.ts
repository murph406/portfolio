import { type RefObject, useEffect } from "react"

import { useLocation } from "react-router"

import heroId from "@lib/Hero/heroId"

const SCROLL_RANGE = 400 // Scroll position, in px, at which the shrink is complete

// Only iOS WebKit matches. Its scrolling outruns scroll events, which made the shrink lag and jump
const isStatic = CSS.supports("-webkit-touch-callout", "none")

/*
 * Sets --progress on `ref` from the scroll position: 0 at the top of the page,
 * 1 at SCROLL_RANGE and beyond. The CSS interpolates its own values from it.
 * On iOS --progress is never set, so `ref` keeps its CSS default.
 * Also sets data-past-hero once the Hero's bottom is up within `ref`'s height.
 */
export default function useScrollShrink(ref: RefObject<HTMLElement | null>) {
  const { pathname } = useLocation()

  useEffect(() => {
    const element = ref.current
    if (!element) return

    function update() {
      if (!isStatic) {
        // Clamped, which also ignores rubber-band bounce above the top of the page
        const progress = Math.min(Math.max(window.scrollY / SCROLL_RANGE, 0), 1)
        element!.style.setProperty("--progress", String(progress))
      }

      // Looked up each time: the Hero belongs to the page, which comes and goes
      const hero = document.getElementById(heroId)
      const pastHero = hero !== null && hero.getBoundingClientRect().bottom <= element!.offsetHeight
      element!.toggleAttribute("data-past-hero", pastHero)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })

    return () => window.removeEventListener("scroll", update)
    // Runs again after navigating, which can change the page without a scroll
  }, [ref, pathname])
}
