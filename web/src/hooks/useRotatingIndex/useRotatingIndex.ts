import { useEffect, useState } from "react"

/*
 * Steps through the indexes of a list of `length` items, one every `delay` ms.
 * Stays on the first for visitors who prefer reduced motion.
 */
export default function useRotatingIndex(length: number, delay: number) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    function advance() {
      setIndex((current) => (current + 1) % length)
    }

    const timer = window.setInterval(advance, delay)

    return () => window.clearInterval(timer)
  }, [length, delay])

  return index
}
