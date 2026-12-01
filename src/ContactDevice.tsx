import { type PointerEvent, useEffect, useRef, useState } from "react"
import { playKeyTap } from "./keySound"

const contacts = [
  { label: "Email", href: "mailto:workwithkart@gmail.com" },
  { label: "Instagram", href: "https://instagram.com/qwurty" },
  {
    label: "LinkedIn",
    href: "https://ph.linkedin.com/in/kurt-deduyo-b09761377",
  },
]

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
      {label === "Email" ? (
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
          viewBox="-28 -25 716 590"
          aria-labelledby="contact-device-title"
        >
          <title id="contact-device-title">
            Kurt Deduyo — Art Director. Shift the expected. Contact keyboard.
          </title>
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
              <rect x="34" y="28" width="192" height="181" rx="5" />
            </clipPath>
          </defs>

          {/* Keep surfaces flat here; depth is supplied once by the CSS chassis. */}
          <g>
            <rect
              width="660"
              height="510"
              rx="26.677"
              fill="url(#hw-silver)"
              stroke="#f6f6f2"
              strokeWidth="2"
            />
            <rect
              x="3"
              y="3"
              width="654"
              height="504"
              rx="24"
              fill="none"
              stroke="#fff"
              strokeOpacity=".5"
            />
            <rect
              x="7"
              y="7"
              width="646"
              height="496"
              rx="21"
              fill="none"
              stroke="#8b8d87"
              strokeOpacity=".14"
            />
            <rect
              width="660"
              height="510"
              rx="26.677"
              fill="url(#hw-grain)"
              opacity=".22"
              style={{ mixBlendMode: "screen" }}
              pointerEvents="none"
            />
            {[23, 234.333, 445.667].map((x) => (
              <rect
                key={x}
                x={x - 2}
                y="283"
                width="195.333"
                height="195.333"
                rx="15.338"
                fill="#a5a7a0"
                fillOpacity=".55"
                stroke="#f3f3ee"
                strokeOpacity=".3"
              />
            ))}
          </g>
        </svg>
        <div className="hardware-display-layer">
          <span className="hardware-display-side" aria-hidden />
          <svg
            className="block h-full w-full overflow-visible"
            viewBox="23 4 614 255"
            aria-label="Kurt Deduyo, Art Director. Shift the expected."
          >
            <g transform="matrix(1 0 0 1.012605 28 10)">
              <rect
                x="-5"
                y="-6"
                width="614"
                height="250"
                rx="19"
                fill="url(#hw-silver)"
                stroke="#f8f8f5"
                strokeWidth="2"
              />
              <rect width="604" height="238" rx="15" fill="#575a55" />
              <rect
                x="2"
                y="2"
                width="600"
                height="234"
                rx="14"
                fill="none"
                stroke="#82867d"
                strokeOpacity=".5"
              />
              <rect
                x="14"
                y="14"
                width="576"
                height="210"
                rx="12"
                fill="url(#hw-glass)"
                stroke="#151813"
                strokeWidth="2"
              />
              <rect
                x="28"
                y="22"
                width="204"
                height="193"
                rx="9"
                fill="url(#hw-portrait-rim)"
              />
              <rect
                x="32"
                y="26"
                width="196"
                height="185"
                rx="6"
                fill="#eef2e8"
                stroke="#8c9685"
                strokeWidth=".6"
              />
              <text
                x="130"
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
                  x="34"
                  y="28"
                  width="192"
                  height="181"
                  preserveAspectRatio="xMidYMin slice"
                  clipPath="url(#hw-portrait-clip)"
                  onError={() => setPortraitFailed(true)}
                />
              )}
              <g fontFamily="Inter, Arial, sans-serif" fill="#242824">
                <text
                  x="252"
                  y="57"
                  fontSize="24"
                  fontWeight="600"
                  letterSpacing="-1"
                >
                  Kurt Deduyo
                </text>
                <text x="252" y="80" fontSize="14" fill="#4a5147">
                  Art Director
                </text>
                <text
                  x="250"
                  y="137"
                  fontSize="43"
                  fontWeight="500"
                  letterSpacing="-2"
                >
                  <tspan fill="#ff6215">Shift</tspan>
                  <tspan> the</tspan>
                  <tspan x="250" dy="45">
                    expected.
                  </tspan>
                </text>
              </g>
              <rect
                x="14"
                y="14"
                width="576"
                height="210"
                rx="12"
                fill="url(#hw-display-lines)"
                pointerEvents="none"
              />
              <rect
                className="hardware-screen-glare"
                x="14"
                y="14"
                width="576"
                height="210"
                rx="12"
                fill="url(#hw-reflection)"
                pointerEvents="none"
              />
            </g>
          </svg>
        </div>
        <nav className="contact-key-row" aria-label="Contact Kurt Deduyo">
          {contacts.map(({ label, href }, index) => (
            <a
              key={label}
              href={href}
              target={index ? "_blank" : undefined}
              rel={index ? "noreferrer" : undefined}
              aria-label={`${label} — contact Kurt Deduyo`}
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
              </span>
              <span className="hardware-key-side" aria-hidden />
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
