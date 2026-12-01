const PAGE_SECTIONS = ":scope > :is(#home, #about, .project-section, #contact)"
const WHEEL_GAP_MS = 150
const WHEEL_THRESHOLD = 12
const SWIPE_THRESHOLD = 42

function pageStops(portfolio: HTMLElement) {
  const root = document.scrollingElement ?? document.documentElement
  const viewport = root.clientHeight
  if (!viewport) return []

  const scroll = window.scrollY
  const max = Math.max(0, root.scrollHeight - viewport)
  const clamp = (top: number) => Math.round(Math.max(0, Math.min(max, top)))
  const stops = new Set<number>()

  for (const section of portfolio.querySelectorAll(PAGE_SECTIONS)) {
    const { top, bottom } = section.getBoundingClientRect()
    const first = clamp(scroll + top)
    const last = Math.max(first, clamp(scroll + bottom - viewport))
    // Space views evenly through tall artwork so the final view ends at the
    // section boundary without skipping content or leaving a tiny last step.
    const intervals = Math.ceil((last - first) / viewport)
    stops.add(first)
    for (let i = 1; i <= intervals; i++) {
      stops.add(Math.round(first + (last - first) * (i / intervals)))
    }
  }

  return [...stops]
}

export function installPortfolioPaging(portfolio: HTMLElement) {
  const go = (direction: -1 | 1 | "first" | "last") => {
    const stops = pageStops(portfolio)
    const from = window.scrollY
    const next = direction === "first" ? stops[0]
      : direction === "last" ? stops[stops.length - 1]
      : direction === 1 ? stops.find((stop) => stop > from + 1)
      : stops.reverse().find((stop) => stop < from - 1)
    if (next !== undefined) window.scrollTo({ top: next, behavior: "instant" })
  }

  const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.01
  let lastWheelAt = -Infinity
  let wheelDistance = 0
  let wheelConsumed = false
  let touchStart: { x: number; y: number } | null = null

  const onWheel = (event: WheelEvent) => {
    if (
      event.ctrlKey || event.defaultPrevented || zoomed() ||
      Math.abs(event.deltaY) <= Math.abs(event.deltaX)
    ) return

    event.preventDefault()
    if (event.timeStamp - lastWheelAt > WHEEL_GAP_MS) {
      wheelConsumed = false
      wheelDistance = 0
    }
    lastWheelAt = event.timeStamp
    if (wheelConsumed) return

    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
    wheelDistance += event.deltaY * unit
    if (Math.abs(wheelDistance) >= WHEEL_THRESHOLD) {
      // A trackpad's momentum belongs to the same gesture.
      wheelConsumed = true
      go(wheelDistance > 0 ? 1 : -1)
    }
  }

  const onTouchStart = (event: TouchEvent) => {
    const finger = event.touches.length === 1 ? event.touches[0] : undefined
    touchStart = finger && !zoomed() ? { x: finger.clientX, y: finger.clientY } : null
  }

  const onTouchMove = (event: TouchEvent) => {
    if (!touchStart || event.touches.length !== 1 || zoomed()) return
    const finger = event.touches[0]
    if (Math.abs(finger.clientY - touchStart.y) > Math.abs(finger.clientX - touchStart.x)) {
      event.preventDefault()
    }
  }

  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStart
    touchStart = null
    if (!start || event.touches.length || zoomed()) return

    const finger = event.changedTouches[0]
    if (!finger) return
    const distance = start.y - finger.clientY
    if (Math.abs(distance) >= SWIPE_THRESHOLD && Math.abs(distance) > Math.abs(start.x - finger.clientX)) {
      event.preventDefault()
      go(distance > 0 ? 1 : -1)
    }
  }

  const onTouchCancel = () => {
    touchStart = null
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || zoomed()) return
    const target = event.target instanceof Element ? event.target : null
    if (target?.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) return
    if (event.key === " " && target?.closest("button, a, [role='button']")) return

    let direction: -1 | 1 | "first" | "last"
    switch (event.key) {
      case "ArrowDown":
      case "PageDown":
        direction = 1
        break
      case "ArrowUp":
      case "PageUp":
        direction = -1
        break
      case " ":
        direction = event.shiftKey ? -1 : 1
        break
      case "Home":
        direction = "first"
        break
      case "End":
        direction = "last"
        break
      default:
        return
    }
    event.preventDefault()
    if (!event.repeat) go(direction)
  }

  window.addEventListener("wheel", onWheel, { passive: false })
  window.addEventListener("touchstart", onTouchStart, { passive: true })
  window.addEventListener("touchmove", onTouchMove, { passive: false })
  window.addEventListener("touchend", onTouchEnd, { passive: false })
  window.addEventListener("touchcancel", onTouchCancel)
  window.addEventListener("keydown", onKeyDown)

  return () => {
    window.removeEventListener("wheel", onWheel)
    window.removeEventListener("touchstart", onTouchStart)
    window.removeEventListener("touchmove", onTouchMove)
    window.removeEventListener("touchend", onTouchEnd)
    window.removeEventListener("touchcancel", onTouchCancel)
    window.removeEventListener("keydown", onKeyDown)
  }
}
