import { type RefObject, useEffect, useLayoutEffect } from "react"

const hasFieldSizing = CSS.supports("field-sizing", "content")

// Collapses first, so scrollHeight measures the content and the box can shrink
function update(element: HTMLTextAreaElement) {
  element.style.setProperty("--textarea-height", "0px")
  const border = element.offsetHeight - element.clientHeight
  element.style.setProperty("--textarea-height", `${element.scrollHeight + border}px`)
}

/*
 * Fallback for browsers without `field-sizing: content`; does nothing elsewhere.
 * Sets --textarea-height on `ref` to fit its content. The CSS still applies the row limits.
 */
export default function useAutoHeight(ref: RefObject<HTMLTextAreaElement | null>, value: unknown) {
  // A value set from code fires no input event. Layout effect, so the wrong height never paints
  useLayoutEffect(() => {
    if (!hasFieldSizing && ref.current) update(ref.current)
  }, [ref, value])

  useEffect(() => {
    const element = ref.current
    if (hasFieldSizing || !element) return

    let width = element.offsetWidth

    function handleInput() {
      update(element!)
    }

    // Only a width change re-wraps the text; reacting to height would loop
    const observer = new ResizeObserver(() => {
      if (element.offsetWidth === width) return
      width = element.offsetWidth
      update(element)
    })

    observer.observe(element)
    element.addEventListener("input", handleInput)

    return () => {
      observer.disconnect()
      element.removeEventListener("input", handleInput)
    }
  }, [ref])
}
