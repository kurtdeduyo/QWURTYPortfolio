import { type PointerEvent, useState } from "react"
import { playKeyTap } from "./keySound"

// Top-down camera, matching the landing keyboard. Small vertical offsets
// retain tactile edge depth without rotating or skewing the device.
const project = (x: number, y: number, z = 0) =>
  `${x},${y - 0.5 * z}`
const polygon = (points: number[][]) =>
  points.map(([x, y, z = 0]) => project(x, y, z)).join(" ")
const plane = (x: number, y: number, z = 0) =>
  `translate(${x} ${y - 0.5 * z})`

const contacts = [
  { label: "Email", href: "mailto:workwithkart@gmail.com", x: 45 },
  { label: "Instagram", href: "https://instagram.com/qwurty", x: 245 },
  { label: "LinkedIn", href: "https://ph.linkedin.com/in/kurt-deduyo-b09761377", x: 445 },
]

function ContactIcon({ label }: { label: string }) {
  return (
    <g transform="translate(62 62) scale(1.9)" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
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
          <path d="M7.5 10.5V17M11.5 17v-6.5m0 3a3 3 0 0 1 6 0V17" strokeWidth="1.9" />
        </>
      )}
    </g>
  )
}

export default function ContactDevice({ portrait }: { portrait: string }) {
  const [portraitFailed, setPortraitFailed] = useState(false)
  const resetTilt = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--device-rx", "0deg")
    event.currentTarget.style.setProperty("--device-ry", "0deg")
  }
  const tiltDevice = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5))
    const y = Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5))
    event.currentTarget.style.setProperty("--device-rx", `${-y * 16}deg`)
    event.currentTarget.style.setProperty("--device-ry", `${x * 18}deg`)
  }
  return (
    <div className="contact-hardware w-full max-w-[760px]" onPointerMove={tiltDevice} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
      <svg className="block h-auto w-full overflow-visible" viewBox="-28 -25 716 590" aria-labelledby="contact-device-title">
        <title id="contact-device-title">Kurt Deduyo — Art Director. Shift the expected. Contact keyboard.</title>
        <defs>
          <linearGradient id="hw-silver" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#dedede" /><stop offset=".31" stopColor="#c4c4c4" /><stop offset=".48" stopColor="#dedede" /><stop offset=".64" stopColor="#d8d8d8" /><stop offset="1" stopColor="#dedede" />
          </linearGradient>
          <linearGradient id="hw-side" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#b3b5b0" /><stop offset="1" stopColor="#777b75" />
          </linearGradient>
          <linearGradient id="hw-front">
            <stop stopColor="#a6a6a6" /><stop offset=".7" stopColor="#c4c4c4" /><stop offset="1" stopColor="#929292" />
          </linearGradient>
          <linearGradient id="hw-orange-side">
            <stop stopColor="#ffac5f" /><stop offset=".4" stopColor="#ff791d" /><stop offset="1" stopColor="#c94709" />
          </linearGradient>
          <linearGradient id="hw-orange" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffa35c" /><stop offset=".4" stopColor="#ff6215" /><stop offset="1" stopColor="#dc4a09" />
          </linearGradient>
          <linearGradient id="hw-cap" x1="0" y1="0" x2=".3" y2="1">
            <stop stopColor="#f1f1ef" /><stop offset=".85" stopColor="#f1f1ef" /><stop offset="1" stopColor="#e9e9e6" />
          </linearGradient>
          <linearGradient id="hw-glass" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#fafbf6" /><stop offset="1" stopColor="#e1e5dc" />
          </linearGradient>
          <linearGradient id="hw-reflection" x1="0" y1="0" x2="1" y2=".5">
            <stop stopColor="#fff" stopOpacity=".3" /><stop offset=".48" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <filter id="hw-ground-shadow" x="-.3" y="-.6" width="1.7" height="2.4">
            <feGaussianBlur stdDeviation="17" />
          </filter>
          <filter id="hw-contact-shadow" x="-.3" y="-.3" width="1.7" height="1.9">
            <feDropShadow dx="0" dy="6.669" stdDeviation="1.667" floodOpacity=".25" />
            <feDropShadow dx="0" dy="0" stdDeviation="1.25" floodOpacity=".45" />
          </filter>
          <pattern id="hw-grain" width="366" height="366" patternUnits="userSpaceOnUse">
            <image href="/assets/45901.png" width="366" height="366" />
          </pattern>
          <pattern id="hw-display-lines" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 3.5h4" stroke="#29392b" strokeWidth=".6" opacity=".065" />
          </pattern>
          <linearGradient id="hw-portrait-rim" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#82877e" /><stop offset=".55" stopColor="#bfc5b9" /><stop offset="1" stopColor="#f9faf5" />
          </linearGradient>
          <clipPath id="hw-portrait-clip"><rect x="34" y="28" width="192" height="181" rx="5" /></clipPath>
        </defs>

        {/* Low chassis, with the same silver surface as the landing keyboard. */}
        <polygon points={polygon([[0, 0, -45], [660, 0, -45], [660, 500, -45], [0, 500, -45]])} fill="#20251c" opacity=".28" filter="url(#hw-ground-shadow)" />
        <polygon points={polygon([[0, 0], [0, 500], [0, 500, -30], [0, 0, -30]])} fill="url(#hw-side)" />
        <polygon points={polygon([[0, 500], [660, 500], [660, 500, -30], [0, 500, -30]])} fill="url(#hw-front)" />
        <g transform={plane(0, 0)}>
          <rect width="660" height="500" rx="22" fill="url(#hw-silver)" stroke="#f6f6f2" strokeWidth="2" />
          <rect width="660" height="500" rx="22" fill="url(#hw-grain)" opacity=".3" style={{ mixBlendMode: "screen" }} pointerEvents="none" />
          <rect x="23" y="288" width="614" height="196" rx="17" fill="#b1b1b1" stroke="#dededb" strokeWidth="1.5" />
          <rect x="27" y="291" width="606" height="187" rx="14" fill="#bcbcbc" />
        </g>

        {/* A shallow silver screen recess, not a standing orange wedge. */}
        <polygon points={polygon([[632, 22, 0], [632, 22, 24], [632, 260, 18], [632, 260, 0]])} fill="#a4a4a4" />
        <polygon points={polygon([[28, 22, 0], [28, 22, 24], [28, 260, 18], [28, 260, 0]])} fill="#bcbcbc" />
        <polygon points={polygon([[28, 260, 18], [632, 260, 18], [632, 260, 0], [28, 260, 0]])} fill="#999" />
        <g transform="matrix(1 0 0 1.012605 28 10)">
          <rect x="-5" y="-6" width="614" height="250" rx="19" fill="url(#hw-silver)" stroke="#f8f8f5" strokeWidth="2" />
          <rect width="604" height="238" rx="15" fill="#555753" />
          <rect x="14" y="14" width="576" height="210" rx="12" fill="url(#hw-glass)" stroke="#151813" strokeWidth="2" />
          <rect x="28" y="22" width="204" height="193" rx="9" fill="url(#hw-portrait-rim)" />
          <rect x="32" y="26" width="196" height="185" rx="6" fill="#eef2e8" stroke="#8c9685" strokeWidth=".6" />
          <text x="130" y="125" textAnchor="middle" fontSize="46" fill="#343a31" aria-hidden>KD</text>
          {!portraitFailed && (
            <image href={portrait} x="34" y="28" width="192" height="181" preserveAspectRatio="xMidYMin slice" clipPath="url(#hw-portrait-clip)" onError={() => setPortraitFailed(true)} />
          )}
          <g fontFamily="Inter, Arial, sans-serif" fill="#242824">
            <text x="252" y="57" fontSize="24" fontWeight="600" letterSpacing="-1">Kurt Deduyo</text>
            <text x="252" y="80" fontSize="14" fill="#4a5147">Art Director</text>
            <text x="250" y="137" fontSize="43" fontWeight="500" letterSpacing="-2">
              <tspan fill="#ff6215">Shift</tspan><tspan> the</tspan>
              <tspan x="250" dy="45">expected.</tspan>
            </text>
          </g>
          <rect x="14" y="14" width="576" height="210" rx="12" fill="url(#hw-display-lines)" pointerEvents="none" />
          <rect x="14" y="14" width="576" height="210" rx="12" fill="url(#hw-reflection)" pointerEvents="none" />
        </g>

        {/* Each key is a small solid object on the same base plane. */}
        {contacts.map(({ label, href, x }, index) => (
          <a key={label} href={href} target={index ? "_blank" : undefined} rel={index ? "noreferrer" : undefined} aria-label={`${label} — contact Kurt Deduyo`} className="hardware-key" onClick={() => playKeyTap("medium")}>
            <title>{label}</title>
            <g className="hardware-key-solid">
              <polygon points={polygon([[x, 310, 20], [x, 480, 20], [x, 480, 3], [x, 310, 3]])} fill={index ? "#bcbcb8" : "#d44b09"} />
              <polygon points={polygon([[x, 480, 20], [x + 170, 480, 20], [x + 170, 480, 3], [x, 480, 3]])} fill={index ? "#aaa" : "#a63a08"} />
              <g transform={plane(x, 310, 20)} filter="url(#hw-contact-shadow)" color={index ? "#41483b" : "#32271e"}>
                <rect width="170" height="170" rx="13.338" fill={index ? "#fff" : "#ffb28a"} />
                <rect y="5" width="170" height="165" rx="13.338" fill={index ? "url(#hw-cap)" : "url(#hw-orange)"} />
                <rect y="5" width="170" height="165" rx="13.338" fill="url(#hw-grain)" opacity=".055" pointerEvents="none" />
                <ContactIcon label={label} />
                <rect className="hardware-focus" x="5" y="5" width="160" height="160" rx="11" fill="none" stroke="#252b20" strokeWidth="4" opacity="0" />
              </g>
            </g>
          </a>
        ))}
      </svg>
    </div>
  )
}
