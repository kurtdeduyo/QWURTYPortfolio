import { useState } from "react"
import { playKeyTap } from "./keySound"

// Every surface uses the same parallel camera. The base lies on z = 0;
// the display slopes from z = 125 at the rear to z = 18 at the front.
const project = (x: number, y: number, z = 0) =>
  `${0.96 * x + 0.28 * y},${-0.18 * x + 0.72 * y - 0.92 * z}`
const polygon = (points: number[][]) =>
  points.map(([x, y, z = 0]) => project(x, y, z)).join(" ")
const plane = (x: number, y: number, z = 0) =>
  `matrix(.96 -.18 .28 .72 ${0.96 * x + 0.28 * y} ${-0.18 * x + 0.72 * y - 0.92 * z})`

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
  return (
    <div className="contact-hardware w-full max-w-[850px]">
      <svg className="block h-auto w-full overflow-visible" viewBox="-28 -260 850 700" aria-labelledby="contact-device-title">
        <title id="contact-device-title">Kurt Deduyo — Art Director. Shift the expected. Contact keyboard.</title>
        <defs>
          <linearGradient id="hw-silver" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#f1f1ee" /><stop offset=".42" stopColor="#c4c4c4" /><stop offset="1" stopColor="#d5d5d1" />
          </linearGradient>
          <linearGradient id="hw-side" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#b3b5b0" /><stop offset="1" stopColor="#777b75" />
          </linearGradient>
          <linearGradient id="hw-front">
            <stop stopColor="#a8aba4" /><stop offset=".7" stopColor="#d2d3cd" /><stop offset="1" stopColor="#8e9288" />
          </linearGradient>
          <linearGradient id="hw-orange-side">
            <stop stopColor="#ffac5f" /><stop offset=".4" stopColor="#ff791d" /><stop offset="1" stopColor="#c94709" />
          </linearGradient>
          <linearGradient id="hw-orange" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffa35c" /><stop offset=".4" stopColor="#ff6215" /><stop offset="1" stopColor="#dc4a09" />
          </linearGradient>
          <linearGradient id="hw-cap" x1="0" y1="0" x2=".3" y2="1">
            <stop stopColor="#fff" /><stop offset=".12" stopColor="#f1f1ef" /><stop offset=".85" stopColor="#eeeeea" /><stop offset="1" stopColor="#d6d8d0" />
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
            <feDropShadow dx="0" dy="7" stdDeviation="4" floodOpacity=".25" />
          </filter>
          <clipPath id="hw-portrait-clip"><rect x="34" y="28" width="192" height="181" rx="5" /></clipPath>
        </defs>

        {/* Low chassis, with the same silver surface as the landing keyboard. */}
        <polygon points={polygon([[0, 0, -45], [660, 0, -45], [660, 500, -45], [0, 500, -45]])} fill="#20251c" opacity=".28" filter="url(#hw-ground-shadow)" />
        <polygon points={polygon([[0, 0], [0, 500], [0, 500, -30], [0, 0, -30]])} fill="url(#hw-side)" />
        <polygon points={polygon([[0, 500], [660, 500], [660, 500, -30], [0, 500, -30]])} fill="url(#hw-front)" />
        <g transform={plane(0, 0)}>
          <rect width="660" height="500" rx="22" fill="url(#hw-silver)" stroke="#f6f6f2" strokeWidth="2" />
          <image href="/assets/45901.png" width="660" height="500" opacity=".13" pointerEvents="none" />
          <rect x="23" y="288" width="614" height="196" rx="17" fill="#a4a79e" stroke="#dcded5" strokeWidth="1.5" />
          <rect x="27" y="291" width="606" height="187" rx="14" fill="#b0b3a9" />
        </g>

        {/* These solid side faces join the elevated screen to the base. */}
        <polygon points={polygon([[632, 22, 0], [632, 22, 125], [632, 260, 18], [632, 260, 0]])} fill="#b13a07" />
        <polygon points={polygon([[28, 22, 0], [28, 22, 125], [28, 260, 18], [28, 260, 0]])} fill="url(#hw-orange-side)" stroke="#e76a1b" strokeWidth="1" />
        <polygon points={polygon([[28, 260, 18], [632, 260, 18], [632, 260, 0], [28, 260, 0]])} fill="#c94a0e" />
        <g transform="matrix(.96 -.18 .28 1.13361 33.04 -104.2)">
          <rect x="-5" y="-6" width="614" height="250" rx="25" fill="url(#hw-orange)" stroke="#ffae67" strokeWidth="2" />
          <rect width="604" height="238" rx="21" fill="#292b28" />
          <rect x="14" y="14" width="576" height="210" rx="12" fill="url(#hw-glass)" stroke="#151813" strokeWidth="2" />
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
          <rect x="14" y="14" width="576" height="210" rx="12" fill="url(#hw-reflection)" pointerEvents="none" />
        </g>

        {/* Each key is a small solid object on the same base plane. */}
        {contacts.map(({ label, href, x }, index) => (
          <a key={label} href={href} target={index ? "_blank" : undefined} rel={index ? "noreferrer" : undefined} aria-label={`${label} — contact Kurt Deduyo`} className="hardware-key" onClick={() => playKeyTap("medium")}>
            <title>{label}</title>
            <g className="hardware-key-solid">
              <polygon points={polygon([[x, 310, 20], [x, 480, 20], [x, 480, 3], [x, 310, 3]])} fill={index ? "#babfb1" : "#d44b09"} />
              <polygon points={polygon([[x, 480, 20], [x + 170, 480, 20], [x + 170, 480, 3], [x, 480, 3]])} fill={index ? "#92998a" : "#a63a08"} />
              <g transform={plane(x, 310, 20)} filter="url(#hw-contact-shadow)" color={index ? "#41483b" : "#32271e"}>
                <rect width="170" height="170" rx="14" fill={index ? "url(#hw-cap)" : "url(#hw-orange)"} stroke={index ? "#fdfdf9" : "#ffb075"} strokeWidth="2" />
                <rect x="7" y="7" width="156" height="150" rx="10" fill="none" stroke={index ? "#fff" : "#ffb075"} strokeOpacity=".65" />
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
