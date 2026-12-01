import { type PointerEvent, useEffect, useRef, useState } from "react"
import { playKeyTap } from "./keySound"

const contacts = [
  { label: "Mail", detail: "workwithkart@gmail.com", href: "mailto:workwithkart@gmail.com" },
  { label: "Instagram", detail: "@qwurty", href: "https://instagram.com/qwurty" },
  {
    label: "LinkedIn",
    detail: "Kurt Deduyo",
    href: "https://ph.linkedin.com/in/kurt-deduyo-b09761377",
  },
]

const screenPhrases = [
  "Also Qwurty",
  "Art Director",
  "Graphic Designer",
  "Illustrator",
  "A shifter",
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
        delay = phraseIndex === screenPhrases.length - 1 ? 3100 : 1550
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
          <tspan className="hardware-screen-caret" dx="4" fill="#ff6215">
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
      strokeWidth="1.6"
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
          <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
        </>
      ) : (
        <>
          <rect x="2" y="2" width="20" height="20" rx="2" />
          <circle cx="7.5" cy="7" r="1.2" fill="currentColor" stroke="none" />
          <path
            d="M7.5 10.5V17M11.5 17v-6.5m0 3a3 3 0 0 1 6 0V17"
            strokeWidth="1.9"
          />
        </>
      )}
    </svg>
  )
}

export default function ContactDevice({ portrait }: { portrait: string }) {
  const [portraitFailed, setPortraitFailed] = useState(false)
  const deviceRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef(0)
  const reducedMotion = useRef(false)
  const motion = useRef({
    x: 0,
    y: 0,
    lift: 0,
    vx: 0,
    vy: 0,
    vlift: 0,
    targetX: 0,
    targetY: 0,
    targetLift: 0,
    lastTime: 0,
  })

  const animateTilt = (now: number) => {
    const m = motion.current
    const dt = (m.lastTime ? Math.min(now - m.lastTime, 32) : 16) / 1000
    m.lastTime = now
    m.vx += ((m.targetX - m.x) * 180 - m.vx * 23) * dt
    m.vy += ((m.targetY - m.y) * 180 - m.vy * 23) * dt
    m.vlift += ((m.targetLift - m.lift) * 160 - m.vlift * 21) * dt
    m.x += m.vx * dt
    m.y += m.vy * dt
    m.lift += m.vlift * dt
    const settled =
      Math.abs(m.targetX - m.x) +
        Math.abs(m.targetY - m.y) +
        Math.abs(m.targetLift - m.lift) <
        0.015 && Math.abs(m.vx) + Math.abs(m.vy) + Math.abs(m.vlift) < 0.04
    if (settled) {
      m.x = m.targetX
      m.y = m.targetY
      m.lift = m.targetLift
      m.vx = m.vy = m.vlift = 0
    }
    const style = deviceRef.current?.style
    style?.setProperty("--device-rx", `${m.x}deg`)
    style?.setProperty("--device-ry", `${m.y}deg`)
    style?.setProperty("--device-lift", `${m.lift}px`)
    style?.setProperty("--device-shadow-x", `${-m.y * 1.5}px`)
    style?.setProperty("--device-shadow-y", `${24 - m.lift + m.x * 0.8}px`)
    style?.setProperty(
      "--device-glare",
      `${0.65 + Math.min(0.3, Math.abs(m.y) * 0.035)}`,
    )
    frameRef.current = settled ? 0 : requestAnimationFrame(animateTilt)
  }
  const startTilt = () => {
    if (!frameRef.current) {
      motion.current.lastTime = 0
      frameRef.current = requestAnimationFrame(animateTilt)
    }
  }
  const resetTilt = () => {
    Object.assign(motion.current, { targetX: 0, targetY: 0, targetLift: 0 })
    startTilt()
  }
  const pressDevice = () => {
    if (reducedMotion.current) return
    motion.current.vlift += 25
    startTilt()
  }
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const stopMotion = () => {
      cancelAnimationFrame(frameRef.current)
      frameRef.current = 0
      Object.assign(motion.current, {
        x: 0,
        y: 0,
        lift: 0,
        vx: 0,
        vy: 0,
        vlift: 0,
        targetX: 0,
        targetY: 0,
        targetLift: 0,
        lastTime: 0,
      })
      const style = deviceRef.current?.style
      style?.setProperty("--device-rx", "0deg")
      style?.setProperty("--device-ry", "0deg")
      style?.setProperty("--device-lift", "0px")
      style?.setProperty("--device-shadow-x", "0px")
      style?.setProperty("--device-shadow-y", "24px")
      style?.setProperty("--device-glare", "0.65")
    }
    const updatePreference = () => {
      reducedMotion.current = media.matches
      if (media.matches) stopMotion()
    }
    const handleVisibility = () => {
      if (document.hidden) stopMotion()
    }
    updatePreference()
    media.addEventListener("change", updatePreference)
    window.addEventListener("blur", stopMotion)
    document.addEventListener("visibilitychange", handleVisibility)
    return () => {
      cancelAnimationFrame(frameRef.current)
      media.removeEventListener("change", updatePreference)
      window.removeEventListener("blur", stopMotion)
      document.removeEventListener("visibilitychange", handleVisibility)
    }
  }, [])
  const tiltDevice = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reducedMotion.current) return
    // Measure the stationary stage, not the moving device, to avoid feedback jitter.
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = Math.max(
      -0.5,
      Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5),
    )
    const y = Math.max(
      -0.5,
      Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5),
    )
    Object.assign(motion.current, {
      targetX: -y * 14,
      targetY: x * 18,
      targetLift: -9,
    })
    startTilt()
  }
  return (
    <div
      className="contact-hardware-stage w-full max-w-[760px]"
      onPointerEnter={tiltDevice}
      onPointerMove={tiltDevice}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <div ref={deviceRef} className="contact-hardware w-full">
        <span className="hardware-case-side" aria-hidden />
        <span
          className="hardware-case-side hardware-case-side-right"
          aria-hidden
        />
        <svg
          className="hardware-chassis block h-auto w-full overflow-visible"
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
              id="hw-grain"
              width="366"
              height="366"
              patternUnits="userSpaceOnUse"
            >
              <image href="/assets/45901.png" width="366" height="366" />
            </pattern>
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

          {/* Keep surfaces flat here; depth is supplied once by the CSS chassis. */}
          <g>
            <rect
              width="660"
              height="486"
              rx="26.677"
              fill="url(#hw-silver)"
              stroke="#f6f6f2"
              strokeWidth="2"
            />
            <rect
              width="660"
              height="486"
              rx="26.677"
              fill="url(#hw-grain)"
              opacity=".22"
              style={{ mixBlendMode: "screen" }}
              pointerEvents="none"
            />
          </g>
        </svg>
        <div className="hardware-display-layer">
          <span className="hardware-display-side" aria-hidden />
          <svg
            className="block h-full w-full overflow-visible"
            viewBox="23 4 614 237"
            role="img"
            aria-label={`Kurt Deduyo — ${screenPhrases.join(", ")}.`}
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
                  clipPath="url(#hw-portrait-clip)"
                  onError={() => setPortraitFailed(true)}
                />
              )}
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
                pressDevice()
              }}
              onClick={(event) => {
                if (event.detail === 0) {
                  playKeyTap("medium")
                  pressDevice()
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
