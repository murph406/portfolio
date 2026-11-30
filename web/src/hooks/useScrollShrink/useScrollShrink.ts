import { type RefObject, useEffect } from "react"

const SCROLL_RANGE = 400 // Scroll position, in px, at which the shrink is complete

/*
 * Sets --progress on `ref` from the scroll position: 0 at the top of the page,
 * 1 at SCROLL_RANGE and beyond. The CSS interpolates its own values from it.
 */
export default function useScrollShrink(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current
    if (!element) return

    function update() {
      // Clamped, which also ignores rubber-band bounce above the top of the page
      const progress = Math.min(Math.max(window.scrollY / SCROLL_RANGE, 0), 1)
      element!.style.setProperty("--progress", String(progress))
    }

    update()
    window.addEventListener("scroll", update, { passive: true })

    return () => window.removeEventListener("scroll", update)
  }, [ref])
}
