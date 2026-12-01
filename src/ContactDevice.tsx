import { type RefObject, useEffect, useRef, useState } from "react"
import { POINTER_FRAME_MS, stepKeyboardTilt } from "./keyboardMotion"
import { playKeyTap } from "./keySound"

const contactLogo = `${import.meta.env.BASE_URL}assets/contact-logo.png`

const contacts = [
  { label: "Mail", detail: "workwithkart@gmail.com", href: "mailto:workwithkart@gmail.com" },
  { label: "Instagram", detail: "@qwurty", href: "https://instagram.com/qwurty" },
  {
    label: "LinkedIn",
    detail: "Kurt Deduyo",
    href: "https://ph.linkedin.com/in/kurt-deduyo-b09761377",
  },
  { label: "Behance", detail: "kurtdeduyo", href: "https://www.behance.net/kurtdeduyo" },
]

const screenPhrases = [
  "also QWURTY",
  "Art Director",
  "Graphic Designer",
  "Illustrator",
  "Shifter.",
]

function ScreenIdentity() {
  const screenRef = useRef<SVGGElement>(null)
  const [typed, setTyped] = useState("")
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const screen = screenRef.current
    if (!screen) return

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    let timer: number | undefined
    let phraseIndex = 0
    let length = 0
    let deleting = false

    const advance = () => {
      const phrase = screenPhrases[phraseIndex]
      length += deleting ? -1 : 1
      setTyped(phrase.slice(0, length))

      let delay = deleting ? 42 : 85
      if (!deleting && length === phrase.length) {
        deleting = true
        delay = phraseIndex === screenPhrases.length - 1 ? 6210 : 1550
      } else if (deleting && length === 0) {
        deleting = false
        phraseIndex = (phraseIndex + 1) % screenPhrases.length
        delay = 270
      }
      timer = window.setTimeout(advance, delay)
    }

    const syncPlayback = () => {
      window.clearTimeout(timer)
      setReducedMotion(preference.matches)
      if (visible && !document.hidden && !preference.matches) {
        timer = window.setTimeout(advance, 350)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncPlayback()
    })
    observer.observe(screen)
    syncPlayback()
    preference.addEventListener("change", syncPlayback)
    document.addEventListener("visibilitychange", syncPlayback)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      preference.removeEventListener("change", syncPlayback)
      document.removeEventListener("visibilitychange", syncPlayback)
    }
  }, [])

  return (
    <g ref={screenRef} fontFamily="Inter, Arial, sans-serif" fill="#242824">
      <text
        x="227"
        y={reducedMotion ? 80 : 103}
        fontSize="45"
        fontWeight="600"
        letterSpacing="-2"
      >
        Kurt Deduyo
      </text>
      {reducedMotion ? (
        <text x="229" y="107" fontSize="19" fill="#4a5147">
          <tspan>{screenPhrases[0]}</tspan>
          <tspan x="229" dy="24">
            {screenPhrases.slice(1, 3).join(" · ")}
          </tspan>
          <tspan x="229" dy="24">
            {screenPhrases.slice(3).join(" · ")}
          </tspan>
        </text>
      ) : (
        <text x="229" y="145" fontSize="32" fontWeight="500" fill="#4a5147">
          {typed}
          <tspan
            className="hardware-screen-caret"
            dx="4"
            fill="#ff6215"
            textLength="0.5em"
            lengthAdjust="spacingAndGlyphs"
          >
            ▎
          </tspan>
        </text>
      )}
    </g>
  )
}

function ContactIcon({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {label === "Mail" ? (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </>
      ) : label === "Instagram" ? (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="18" cy="6" r="1.25" fill="currentColor" stroke="none" />
        </>
      ) : label === "Behance" ? (
        <>
          <path d="M3 18V6h4.6a3 3 0 0 1 0 6H3m4.8 0a3 3 0 0 1 0 6H3" />
          <path d="M15 7h5m-6 7h7v-.25a3.5 3.5 0 0 0-7 0v.75a3.5 3.5 0 0 0 3.5 3.5H20" />
        </>
      ) : (
        <>
          <rect x="2" y="2" width="20" height="20" rx="2" />
          <circle cx="7.5" cy="7" r="1.4" fill="currentColor" stroke="none" />
          <path d="M7.5 10.5V17M11.5 17v-6.5m0 3a3 3 0 0 1 6 0V17" />
        </>
      )}
    </svg>
  )
}

export default function ContactDevice({
  portrait,
  pointerSurface,
}: {
  portrait: string
  pointerSurface: RefObject<HTMLElement | null>
}) {
  const [portraitFailed, setPortraitFailed] = useState(false)
  const deviceRef = useRef<HTMLDivElement>(null)
  const pressDevice = useRef<(() => void) | null>(null)

  useEffect(() => {
    const surface = pointerSurface.current
    const style = deviceRef.current?.style
    if (!surface || !style) return

    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const position = { x: 0, y: 0 }
    let pointer: { x: number; y: number } | null = null
    let bounds: DOMRect | undefined
    let frameId: number | undefined
    let previousFrame: number | undefined
    let lift = 0
    let liftVelocity = 0

    const applyPose = (pitch: number, yaw: number, roll: number) => {
      style.setProperty("--device-rx", `${pitch}deg`)
      style.setProperty("--device-ry", `${yaw}deg`)
      style.setProperty("--device-rz", `${roll}deg`)
      style.setProperty("--device-lift", `${lift}px`)
      style.setProperty("--device-glare", `${0.65 + Math.min(0.3, Math.abs(yaw) * 0.035)}`)
    }
    const requestFrame = () => {
      if (frameId === undefined) frameId = requestAnimationFrame(animateTilt)
    }
    const animateTilt = (now: number) => {
      frameId = undefined
      const elapsed = previousFrame === undefined ? POINTER_FRAME_MS : now - previousFrame
      const dt = (previousFrame === undefined ? 16 : Math.min(elapsed, 32)) / 1000
      previousFrame = now
      // Follow the stationary section, not the device's transformed bounds.
      const view = (bounds ??= surface.getBoundingClientRect())
      const inside = pointer && pointer.x >= view.left && pointer.x <= view.right &&
        pointer.y >= view.top && pointer.y <= view.bottom
      const tilt = stepKeyboardTilt(position, inside ? pointer : null, view, elapsed)

      liftVelocity += (-lift * 160 - liftVelocity * 21) * dt
      lift += liftVelocity * dt
      if (Math.abs(lift) < 0.015 && Math.abs(liftVelocity) < 0.04) lift = liftVelocity = 0
      applyPose(tilt.pitch, tilt.yaw, tilt.roll)
      if (!tilt.settled || lift || liftVelocity) requestFrame()
      else previousFrame = undefined
    }
    const trackPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch" || media.matches) return
      pointer = { x: event.clientX, y: event.clientY }
      requestFrame()
    }
    const resetPointer = () => {
      if (!pointer) return
      pointer = null
      requestFrame()
    }
    const invalidateBounds = () => {
      bounds = undefined
      if (pointer) requestFrame()
    }
    const stopMotion = () => {
      if (frameId !== undefined) cancelAnimationFrame(frameId)
      frameId = previousFrame = undefined
      bounds = undefined
      pointer = null
      position.x = position.y = lift = liftVelocity = 0
      applyPose(0, 0, 0)
    }
    const updatePreference = () => {
      if (media.matches) stopMotion()
    }
    const handleVisibility = () => {
      if (document.hidden) stopMotion()
    }
    applyPose(0, 0, 0)
    pressDevice.current = () => {
      if (media.matches) return
      liftVelocity += 25
      requestFrame()
    }
    const listeners = new AbortController()
    const passive = { passive: true, signal: listeners.signal }
    surface.addEventListener("pointerenter", trackPointer, passive)
    surface.addEventListener("pointermove", trackPointer, passive)
    surface.addEventListener("pointerleave", resetPointer, passive)
    surface.addEventListener("pointercancel", resetPointer, passive)
    window.addEventListener("scroll", invalidateBounds, passive)
    window.addEventListener("resize", invalidateBounds, passive)
    window.addEventListener("blur", stopMotion, { signal: listeners.signal })
    document.addEventListener("visibilitychange", handleVisibility, { signal: listeners.signal })
    media.addEventListener("change", updatePreference)
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(invalidateBounds) : undefined
    resizeObserver?.observe(surface)
    return () => {
      pressDevice.current = null
      if (frameId !== undefined) cancelAnimationFrame(frameId)
      listeners.abort()
      resizeObserver?.disconnect()
      media.removeEventListener("change", updatePreference)
    }
  }, [pointerSurface])

  return (
    <div className="contact-hardware-stage w-full max-w-[760px]">
      <div className="keyboard-ground-shadow contact-ground-shadow" aria-hidden />
      <div ref={deviceRef} className="contact-hardware w-full">
        <div
          className="hardware-chassis-surface keyboard-plate-finish"
          aria-hidden
        />
        <span className="hardware-case-side" aria-hidden />
        <span
          className="hardware-case-side hardware-case-side-right"
          aria-hidden
        />
        <svg
          className="pointer-events-none block h-auto w-full"
          viewBox="-28 -25 716 566"
          aria-hidden
        >
          <defs>
            <linearGradient id="hw-silver" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#e6e6e4" />
              <stop offset=".31" stopColor="#c5c5c4" />
              <stop offset=".48" stopColor="#dededd" />
              <stop offset=".64" stopColor="#d5d5d3" />
              <stop offset="1" stopColor="#cececc" />
            </linearGradient>
            <linearGradient id="hw-display-recess" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#252824" />
              <stop offset=".4" stopColor="#424640" />
              <stop offset="1" stopColor="#797d75" />
            </linearGradient>
            <linearGradient id="hw-glass" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#fafaf7" />
              <stop offset="1" stopColor="#e5e7e2" />
            </linearGradient>
            <linearGradient id="hw-reflection" x1="0" y1="0" x2="1" y2=".5">
              <stop stopColor="#fff" stopOpacity=".3" />
              <stop offset=".48" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".12" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <pattern
              id="hw-display-lines"
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 3.5h4"
                stroke="#29392b"
                strokeWidth=".6"
                opacity=".065"
              />
            </pattern>
            <linearGradient id="hw-portrait-rim" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#8a8e86" />
              <stop offset=".55" stopColor="#c8cbc3" />
              <stop offset="1" stopColor="#f9faf6" />
            </linearGradient>
            <clipPath id="hw-portrait-clip">
              <rect x="36" y="30" width="159" height="159" rx="7" />
            </clipPath>
          </defs>

        </svg>
        <div className="hardware-display-layer">
          <span className="hardware-display-seat" aria-hidden />
          <span className="hardware-display-side" aria-hidden />
          <svg
            className="block h-full w-full overflow-visible"
            viewBox="23 4 614 237"
            role="img"
            aria-label={`Kurt Deduyo — ${screenPhrases.join(", ")}`}
          >
            <g transform="matrix(1 0 0 1.012605 28 10)">
              <rect
                x="-5"
                y="-6"
                width="614"
                height="232"
                rx="19"
                fill="url(#hw-silver)"
                stroke="#f8f8f5"
                strokeWidth="2"
              />
              <rect width="604" height="220" rx="15" fill="#575a55" />
              <rect
                x="7"
                y="7"
                width="590"
                height="206"
                rx="13"
                fill="url(#hw-display-recess)"
              />
              <rect
                x="14"
                y="14"
                width="576"
                height="192"
                rx="12"
                fill="url(#hw-glass)"
                stroke="#151813"
                strokeWidth="2"
              />
              <rect
                x="28"
                y="22"
                width="175"
                height="175"
                rx="9"
                fill="#f7f7f3"
                stroke="#b7bcb1"
                strokeWidth="1"
              />
              <rect
                x="35"
                y="29"
                width="161"
                height="161"
                rx="8"
                fill="#fff"
                stroke="#d5d8ce"
                strokeWidth=".6"
              />
              <g className="hardware-profile" clipPath="url(#hw-portrait-clip)">
                <text
                  x="115.5"
                  y="125"
                  textAnchor="middle"
                  fontSize="46"
                  fill="#343a31"
                  aria-hidden
                >
                  KD
                </text>
                {!portraitFailed && (
                  <image
                    href={portrait}
                    x="36"
                    y="30"
                    width="159"
                    height="159"
                    preserveAspectRatio="xMidYMid meet"
                    onError={() => setPortraitFailed(true)}
                  />
                )}
                <g className="hardware-profile-logo" aria-hidden>
                  <rect x="36" y="30" width="159" height="159" fill="#fafaf7" />
                  <image
                    href={contactLogo}
                    x="58"
                    y="52"
                    width="115"
                    height="115"
                    preserveAspectRatio="xMidYMid meet"
                  />
                </g>
                <rect
                  className="hardware-profile-hit"
                  x="36"
                  y="30"
                  width="159"
                  height="159"
                  fill="transparent"
                  aria-hidden
                />
              </g>
              <ScreenIdentity />
              <rect
                x="14"
                y="14"
                width="576"
                height="192"
                rx="12"
                fill="url(#hw-display-lines)"
                pointerEvents="none"
              />
              <rect
                className="hardware-screen-glare"
                x="14"
                y="14"
                width="576"
                height="192"
                rx="12"
                fill="url(#hw-reflection)"
                pointerEvents="none"
              />
            </g>
          </svg>
        </div>
        <nav className="contact-key-row" aria-label="Contact Kurt Deduyo">
          {contacts.map(({ label, detail, href }, index) => (
            <a
              key={label}
              href={href}
              target={index ? "_blank" : undefined}
              rel={index ? "noreferrer" : undefined}
              aria-label={`${label} — ${detail}`}
              className="hardware-key"
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") playKeyTap("small")
              }}
              onPointerDown={(event) => {
                if (event.button !== 0) return
                playKeyTap("medium")
                pressDevice.current?.()
              }}
              onClick={(event) => {
                if (event.detail === 0) {
                  playKeyTap("medium")
                  pressDevice.current?.()
                }
              }}
            >
              <span className="hardware-key-face">
                <ContactIcon label={label} />
                <span className="hardware-key-hint" aria-hidden>
                  {detail}
                </span>
              </span>
              <span className="hardware-key-side" aria-hidden />
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
