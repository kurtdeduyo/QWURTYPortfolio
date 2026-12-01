import { type RefObject, useEffect } from "react"

const scrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", " "])

export function useSectionSettling(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const surface = ref.current
    if (!surface || !("onscrollend" in document)) return

    // Use one settle per gesture. Older browsers retain CSS proximity snapping.
    surface.setAttribute("data-scroll-settle", "")
    const sections = surface.querySelectorAll<HTMLElement>(
      ":scope > :is([data-section-stop], .project-section)",
    )
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const isZoomed = () => (window.visualViewport?.scale ?? 1) > 1.01
    let gesture: { start: number; lastInput: number } | null = null

    const track = () => {
      if (motion.matches || isZoomed()) return
      const now = performance.now()
      if (!gesture || now - gesture.lastInput > 350) {
        gesture = { start: window.scrollY, lastInput: now }
      } else {
        gesture.lastInput = now
      }
    }

    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && Math.abs(event.deltaY) > Math.abs(event.deltaX)) track()
    }
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length === 1) track()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        !scrollKeys.has(event.key) ||
        event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey
      ) return
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) return
      if (event.key === " " && target?.closest("a, button, [role='button']")) return
      track()
    }
    const settle = () => {
      const input = gesture
      gesture = null
      if (!input || motion.matches || isZoomed() || performance.now() - input.lastInput > 1800) return

      const root = document.scrollingElement ?? document.documentElement
      const y = window.scrollY
      const travelled = y - input.start
      if (Math.abs(travelled) <= 2) return

      const direction = Math.sign(travelled)
      const viewport = root.clientHeight
      const scrollPadding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const max = Math.max(0, root.scrollHeight - viewport)
      const ahead = Math.min(420, viewport * 0.42)
      const overshoot = Math.min(84, viewport * 0.095)
      let nearest = Infinity
      let destination: number | undefined
      for (const section of sections) {
        const top = Math.max(0, Math.min(max, y + section.getBoundingClientRect().top - scrollPadding))
        const offset = top - y
        const distance = Math.abs(offset)
        if (distance <= 2) return

        // Catch a small overshoot, but never pull back to the view just left.
        if ((top - input.start) * direction <= 2) continue
        const along = offset * direction
        if (along < -overshoot || along > ahead || distance >= nearest) continue
        nearest = distance
        destination = top
      }
      if (destination !== undefined) window.scrollTo({ top: destination, behavior: "smooth" })
    }

    const listeners = new AbortController()
    const passive = { passive: true, signal: listeners.signal }
    window.addEventListener("wheel", onWheel, passive)
    window.addEventListener("touchmove", onTouchMove, passive)
    window.addEventListener("keydown", onKeyDown, passive)
    document.addEventListener("scrollend", settle, { signal: listeners.signal })
    return () => {
      listeners.abort()
      surface.removeAttribute("data-scroll-settle")
    }
  }, [ref])
}
