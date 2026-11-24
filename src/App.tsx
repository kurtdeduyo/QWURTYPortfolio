import {
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import qrcode from "qrcode-generator"
import {
  type KeyWeight,
  playKeyTap,
  playShiftChime,
  setSoundEnabled,
} from "./keySound"

const assetPathPrefix = "/assets"
const imgGroup1171275355 = `${assetPathPrefix}/f55b5.png`
const imgNoise = `${assetPathPrefix}/45901.png`
const imgGroup1171275350 = `${assetPathPrefix}/b5033.png`
const imgUnion = `${assetPathPrefix}/eefa4.png`
const imgUnion1 = `${assetPathPrefix}/cce8f.png`
const imgNotMyPobla2 = `${assetPathPrefix}/6f5ed.png`
const imgUnion2 = `${assetPathPrefix}/7b70e.png`
const imgNotMyPobla4 = `${assetPathPrefix}/7c63a.png`
const imgUnion3 = `${assetPathPrefix}/12390.png`
const imgUnion6 = `${assetPathPrefix}/923b0.png`
const imgUnion7 = `${assetPathPrefix}/7561f.png`
const imgNotMyPobla6 = `${assetPathPrefix}/3600c.png`
const imgUnion8 = `${assetPathPrefix}/9f985.png`
const imgUnion9 = `${assetPathPrefix}/922a3.png`
const imgNotMyPobla8 = `${assetPathPrefix}/909b8.png`
const imgFrame1597880616 = `${assetPathPrefix}/81b74.png`
const imgUnion20 = `${assetPathPrefix}/31d2f.png`
const imgUnion21 = `${assetPathPrefix}/66ade.png`
const imgFrame1597880619 = `${assetPathPrefix}/f531b.png`
const imgFrame1597880620 = `${assetPathPrefix}/059c5.png`
const imgRectangle6883 = `${assetPathPrefix}/75bea.png`
const imgFrame1597880621 = `${assetPathPrefix}/f78e1.png`
const imgInstagramPost17 = `${assetPathPrefix}/24387.png`
const imgUnion33 = `${assetPathPrefix}/2aee8.png`
const imgGroup1171275351 = `${assetPathPrefix}/a605b.png`
const imgRectangle6854 = `${assetPathPrefix}/2abb6.jpg`
const imgPangramatika = `${assetPathPrefix}/pangramatika.jpg`
const imgPaanoFlat = `${assetPathPrefix}/paano-ka-mamamatay.jpg`
const imgSansFlat = `${assetPathPrefix}/sans-spirit.jpg`
const imgChuneFlat = `${assetPathPrefix}/chune.jpg`
const imgShadows = `${assetPathPrefix}/24531.svg`
const imgVector = `${assetPathPrefix}/732b0.svg`
const imgVector1 = `${assetPathPrefix}/79143.svg`
const imgVector4 = `${assetPathPrefix}/187cc.svg`
const imgRectangle6885 = `${assetPathPrefix}/fd708.svg`
const imgVector80 = `${assetPathPrefix}/d7389.svg`
const imgChuneAccent = `${assetPathPrefix}/chune-accent.svg`
const imgVector81 = `${assetPathPrefix}/abd6b.svg`
const imgVector82 = `${assetPathPrefix}/6daca.svg`
const imgRectangle6879 = `${assetPathPrefix}/38456.svg`
const imgGroup1171274955 = `${assetPathPrefix}/cd2a2.svg`
const imgGroup140 = `${assetPathPrefix}/99046.svg`
const imgBubble = `${assetPathPrefix}/93819.svg`
const imgFizz = `${assetPathPrefix}/98151.svg`
const imgFrame156 = `${assetPathPrefix}/98336.svg`
const imgGroup132 = `${assetPathPrefix}/d968c.svg`
const imgGroup133 = `${assetPathPrefix}/62825.svg`
const imgIlovespirit = `${assetPathPrefix}/45b73.svg`
const imgGroup1171274933 = `${assetPathPrefix}/30f63.svg`
const imgGroup1171274958 = `${assetPathPrefix}/ec20d.svg`
const imgGroup175 = `${assetPathPrefix}/e39e3.svg`
const imgGroup176 = `${assetPathPrefix}/21558.svg`
const imgRectangle6882 = `${assetPathPrefix}/a284b.svg`
const imgGroup1171275146 = `${assetPathPrefix}/9563e.svg`
const imgGroup1171275144 = `${assetPathPrefix}/61fb1.svg`
const imgGroup1171275147 = `${assetPathPrefix}/25064.svg`
const imgGroup1171275145 = `${assetPathPrefix}/75ec9.svg`
const imgGroup1171275219 = `${assetPathPrefix}/ecc12.svg`
const imgGroup1171275252 = `${assetPathPrefix}/ca48a.svg`
const imgNotMyPobla1 = `${assetPathPrefix}/c4cc3.svg`
const imgGroup1171275240 = `${assetPathPrefix}/82e76.svg`
const imgNotMyPobla3 = `${assetPathPrefix}/a880f.svg`
const imgUnion4 = `${assetPathPrefix}/3e79c.svg`
const imgUnion5 = `${assetPathPrefix}/3f2b5.svg`
const imgNotMyPobla5 = `${assetPathPrefix}/3e17c.svg`
const imgGroup1171275241 = `${assetPathPrefix}/a0121.svg`
const imgNotMyPobla7 = `${assetPathPrefix}/24454.svg`
const imgUnion10 = `${assetPathPrefix}/3e1f3.svg`
const imgUnion11 = `${assetPathPrefix}/b24ab.svg`
const imgUnion12 = `${assetPathPrefix}/3f0ce.svg`
const imgUnion13 = `${assetPathPrefix}/3c012.svg`
const imgUnion14 = `${assetPathPrefix}/05c30.svg`
const imgUnion15 = `${assetPathPrefix}/00fda.svg`
const imgUnion16 = `${assetPathPrefix}/ed358.svg`
const imgUnion17 = `${assetPathPrefix}/1e702.svg`
const imgRectangle6881 = `${assetPathPrefix}/726a7.svg`
const imgGroup1171275057 = `${assetPathPrefix}/0375f.svg`
const imgGroup1171275190 = `${assetPathPrefix}/83c82.svg`
const imgFizz1 = `${assetPathPrefix}/31b07.svg`
const imgUnion18 = `${assetPathPrefix}/7ef76.svg`
const imgUnion19 = `${assetPathPrefix}/c2feb.svg`
const imgSansClub = `${assetPathPrefix}/d5c15.svg`
const imgGroup1171275192 = `${assetPathPrefix}/ae7fb.svg`
const imgIlovespirit1 = `${assetPathPrefix}/4db33.svg`
const imgFizz2 = `${assetPathPrefix}/ba6f3.svg`
const imgGroup1171275195 = `${assetPathPrefix}/c84d3.svg`
const imgGroup1171275194 = `${assetPathPrefix}/a246d.svg`
const imgGroup1171275193 = `${assetPathPrefix}/c9bb2.svg`
const imgFrame157 = `${assetPathPrefix}/2a99f.svg`
const imgNonAlcohol = `${assetPathPrefix}/38814.svg`
const imgGroup134 = `${assetPathPrefix}/21060.svg`
const imgGroup135 = `${assetPathPrefix}/e714f.svg`
const imgFrame158 = `${assetPathPrefix}/604dd.svg`
const imgGroup1171275200 = `${assetPathPrefix}/4e7c7.svg`
const imgForUseExclusivelyInInterweave = `${assetPathPrefix}/6c613.svg`
const imgUnion22 = `${assetPathPrefix}/b94ea.svg`
const imgForUseExclusivelyInInterweave1 = `${assetPathPrefix}/34974.svg`
const imgUnion23 = `${assetPathPrefix}/421d9.svg`
const imgGroup19 = `${assetPathPrefix}/08031.svg`
const imgGroup21 = `${assetPathPrefix}/39c38.svg`
const imgGroup25 = `${assetPathPrefix}/9b8f6.svg`
const imgGroup27 = `${assetPathPrefix}/bed6a.svg`
const imgGroup31 = `${assetPathPrefix}/015ee.svg`
const imgGroup37 = `${assetPathPrefix}/4485e.svg`
const imgRectangle192 = `${assetPathPrefix}/6990f.svg`
const imgGroup1171275148 = `${assetPathPrefix}/a0185.svg`
const imgGroup1171275149 = `${assetPathPrefix}/95947.svg`
const imgGroup1171275150 = `${assetPathPrefix}/0a5b1.svg`
const imgGroup1171275151 = `${assetPathPrefix}/34634.svg`
const imgGroup1171275152 = `${assetPathPrefix}/35ea7.svg`
const imgGroup1171275143 = `${assetPathPrefix}/4dbe5.svg`
const imgGroup1171275141 = `${assetPathPrefix}/5438a.svg`
const imgGroup1171275139 = `${assetPathPrefix}/7e641.svg`
const imgGroup1171275142 = `${assetPathPrefix}/4d1ce.svg`
const imgGroup1171275140 = `${assetPathPrefix}/d920c.svg`
const imgUnion24 = `${assetPathPrefix}/6b52d.svg`
const imgUnion25 = `${assetPathPrefix}/eca05.svg`
const imgUnion26 = `${assetPathPrefix}/86037.svg`
const imgUnion27 = `${assetPathPrefix}/b6b90.svg`
const imgUnion28 = `${assetPathPrefix}/5ec37.svg`
const imgUnion29 = `${assetPathPrefix}/b7910.svg`
const imgRectangle189 = `${assetPathPrefix}/415f7.svg`
const imgGroup136 = `${assetPathPrefix}/348d6.svg`
const imgUnion30 = `${assetPathPrefix}/c1484.svg`
const imgUnion31 = `${assetPathPrefix}/20a76.svg`
const imgUnion32 = `${assetPathPrefix}/c6f02.svg`
const imgGroup1171275153 = `${assetPathPrefix}/a6b9b.svg`
const imgGroup1171275169 = `${assetPathPrefix}/0a0de.svg`
const imgGroup1171275168 = `${assetPathPrefix}/9c143.svg`
const imgGroup1171275167 = `${assetPathPrefix}/86af1.svg`
const imgGroup1171275166 = `${assetPathPrefix}/a52ad.svg`
const imgGroup1171275165 = `${assetPathPrefix}/4d6f3.svg`
const imgGroup1171275090 = `${assetPathPrefix}/f31d7.svg`
const imgGroup1171275253 = `${assetPathPrefix}/b33c8.svg`
const imgRectangle6884 = `${assetPathPrefix}/4646e.svg`
const imgGroup20 = `${assetPathPrefix}/98cff.svg`
const imgGroup22 = `${assetPathPrefix}/f17ee.svg`
const imgGroup23 = `${assetPathPrefix}/9bf5e.svg`
const imgGroup29 = `${assetPathPrefix}/cb842.svg`
const imgGroup32 = `${assetPathPrefix}/268d7.svg`
const imgGroup33 = `${assetPathPrefix}/362a2.svg`
const imgGroup35 = `${assetPathPrefix}/e060e.svg`
const imgGroup39 = `${assetPathPrefix}/5c662.svg`

type SectionName = "home" | "about" | "works" | "contact"
type ProjectName = "pangramatika" | "paano" | "sans"

const SECTIONS: SectionName[] = ["home", "about", "works", "contact"]
const PROJECT_KEYS: Record<string, ProjectName> = {
  "1": "pangramatika",
  "2": "paano",
  "3": "sans",
}

// Keyboard geometry from the Figma frame (px, relative to hero centre).
const KEYBOARD_WIDTH = 1497.229
const KEYBOARD_HEIGHT = 640
const TOP_ROW = { width: 1331, height: 70, offsetX: -9.36, offsetY: -238.48 }
const SHIFT_CENTER = { x: 471.8, y: -12.1 }

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const lerp = (from: number, to: number, t: number) => from + (to - from) * t
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const x = clamp01((value - edge0) / (edge1 - edge0))
  return x * x * (3 - 2 * x)
}
const easeInOutCubic = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2

type ProjectSectionProps = {
  accent: string
  id: string
  index: string
  title: string
  subtitle: string
  brief: string
  insight: string
  shiftLead: string
  shiftBody: string
  year: string
  role: string
  credits: Array<{ label: string names: string }>
  image: string
  imageAlt: string
  visualLeft?: boolean
}

function ProjectSection({
  accent,
  id,
  index,
  title,
  subtitle,
  brief,
  insight,
  shiftLead,
  shiftBody,
  year,
  role,
  credits,
  image,
  imageAlt,
  visualLeft = false,
}: ProjectSectionProps) {
  return (
    <section
      className={`project-section ${visualLeft ? "is-visual-left" : ""}`}
      id={id}
      style={
        {
          "--project-accent": accent,
          "--project-index": `"${index} / WORKS"`,
        } as CSSProperties
      }
    >
      <div className="project-spine" data-name="Spine">
        <div className="project-spine-content">
          <div data-name="Hero Section">
            <h2>{title}</h2>
            <p className="project-subtitle">{subtitle}</p>
          </div>
          <div className="project-rule" />
          <div className="project-details" data-name="Spine Section">
            <div>
              <strong>Brief</strong>
              <p>{brief}</p>
            </div>
            <div>
              <strong>Insight</strong>
              <p>{insight}</p>
            </div>
            <div>
              <strong>Shift</strong>
              <p>
                <b>{shiftLead}</b> {shiftBody}
              </p>
            </div>
          </div>
          <div className="project-rule" />
          <div className="project-credits" data-name="Credits Section">
            <div>
              <span>{year}</span>
              <strong>{role}</strong>
            </div>
            {credits.map((credit) => (
              <div key={credit.label}>
                <span>{credit.label}</span>
                <p>{credit.names}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figure className="project-visual">
        <img alt={imageAlt} loading="lazy" src={image} />
      </figure>
    </section>
  )
}

export default function App() {
  const heroRef = useRef<HTMLDivElement>(null)
  const keyboardShellRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const aboutRef = useRef<HTMLElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)
  const [shifted, setShifted] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionName>("home")
  const [navVisible, setNavVisible] = useState(false)
  const [contactRevealed, setContactRevealed] = useState(false)
  const [soundOn, setSoundOn] = useState(true)

  const motion = useRef({
    targetX: 0,
    targetY: 0,
    x: 0,
    y: 0,
    hovering: false,
    dip: 0,
    velocity: 0,
  })
  const stateRef = useRef({ shifted, activeSection })
  stateRef.current = { shifted, activeSection }

  const qr = useMemo(() => {
    const code = qrcode(0, "M")
    code.addData("https://instagram.com/qwurty")
    code.make()
    const count = code.getModuleCount()
    let path = ""
    for (let row = 0; row < count; row++)
      for (let col = 0; col < count; col++)
        if (code.isDark(row, col)) path += `M${col} ${row}h1v1h-1z`
    return { count, path }
  }, [])

  useEffect(() => {
    setSoundEnabled(soundOn)
  }, [soundOn])

  // One animation loop drives keyboard motion, the keyboard-to-nav morph,
  // scroll-linked state and the About "% complete" counter.
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    let frameId = 0
    let lastSection = ""
    let lastNavVisible = false
    let lastPercent = -1

    const frame = (now: number) => {
      frameId = requestAnimationFrame(frame)
      const hero = heroRef.current
      const shell = keyboardShellRef.current
      const nav = navRef.current
      if (!hero || !shell || !nav) return

      const vw = window.innerWidth
      const vh = window.innerHeight
      const mobile = vw < 700
      const heroRect = hero.getBoundingClientRect()
      const progress = clamp01(window.scrollY / Math.max(vh * 0.72, 1))
      // 0.88 leaves more breathing room around the keyboard.
      const baseScale =
        0.88 *
        Math.min(
          1,
          (vw - (mobile ? 24 : 64)) / KEYBOARD_WIDTH,
          (heroRect.height - (mobile ? 150 : 170)) / KEYBOARD_HEIGHT,
        )
      const scale = baseScale * (1 - progress * (mobile ? 0.3 : 0.6))
      const m = motion.current
      const settle = 1 - smoothstep(0, 0.12, progress)

      m.x += (m.targetX - m.x) * 0.07
      m.y += (m.targetY - m.y) * 0.07
      m.velocity += -m.dip * 0.14
      m.velocity *= 0.8
      m.dip += m.velocity

      const live = reduceMotion ? 0 : settle
      const rotateX = -m.y * 8 * live + m.dip * 0.35
      const rotateY = m.x * 10 * live
      const rotateZ = m.x * 0.9 * live
      const lift = progress * -72
      const translateY = lift + m.dip * 2.2

      shell.style.transform = `translate3d(0, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`
      shell.style.setProperty("--shadow-x", `${-rotateY * 4}px`)
      shell.style.setProperty("--shadow-y", `${m.dip * -2}px`)

      const heroStyle = hero.style
      heroStyle.setProperty("--kb-scale", scale.toString())
      heroStyle.setProperty("--kb-y", `${translateY}px`)
      heroStyle.setProperty("--bg-x", `${-m.x * 18 * live}px`)
      heroStyle.setProperty("--bg-y", `${-m.y * 12 * live}px`)
      heroStyle.setProperty(
        "--top-row-opacity",
        `${1 - smoothstep(0.015, 0.06, progress)}`,
      )
      heroStyle.setProperty(
        "--body-opacity",
        `${1 - smoothstep(0.08, 0.42, progress)}`,
      )
      heroStyle.setProperty(
        "--detail-opacity",
        `${1 - smoothstep(0, 0.22, progress)}`,
      )
      heroStyle.setProperty("--row-one-lift", `${progress * -28}px`)
      heroStyle.setProperty("--row-two-lift", `${progress * -96}px`)
      heroStyle.setProperty("--row-three-lift", `${progress * -164}px`)
      heroStyle.setProperty("--row-one-scale", `${1 - progress * 0.08}`)
      heroStyle.setProperty("--row-two-scale", `${1 - progress * 0.1}`)
      heroStyle.setProperty("--row-three-scale", `${1 - progress * 0.12}`)
      heroStyle.setProperty(
        "--rows-opacity",
        `${1 - smoothstep(0.03, 0.32, progress)}`,
      )

      // Navigation starts exactly on top of the keyboard's top row and morphs
      // into the compact docked bar as the hero scrolls away.
      const t = easeInOutCubic(clamp01((progress - 0.03) / 0.9))
      const rowCenterX =
        heroRect.left + heroRect.width / 2 + TOP_ROW.offsetX * scale
      const rowCenterY =
        heroRect.top +
        heroRect.height / 2 +
        TOP_ROW.offsetY * scale +
        translateY
      const startHeight = TOP_ROW.height * scale
      const endWidth = mobile ? vw - 16 : Math.min(560, vw - 28)
      const endKeyHeight = mobile ? 44 : 42
      const navStyle = nav.style
      navStyle.setProperty("--nav-x", `${lerp(rowCenterX, vw / 2, t)}px`)
      // The row rides up with the page, then docks at the top edge.
      const dockTop = mobile ? 8 : 14
      navStyle.setProperty(
        "--nav-y",
        `${Math.max(dockTop, lerp(rowCenterY - startHeight / 2, dockTop, t))}px`,
      )
      navStyle.setProperty(
        "--nav-w",
        `${lerp(TOP_ROW.width * scale, endWidth, t)}px`,
      )
      navStyle.setProperty(
        "--nav-key-h",
        `${lerp(startHeight, endKeyHeight, t)}px`,
      )
      navStyle.setProperty("--nav-pad", `${lerp(0, 5, t)}px`)
      navStyle.setProperty("--nav-gap", `${lerp(20 * scale, 4, t)}px`)
      navStyle.setProperty("--nav-key-r", `${lerp(13.338 * scale, 7, t)}px`)
      navStyle.setProperty("--nav-ks", `${lerp(scale, 0.6, t)}`)
      navStyle.setProperty("--nav-key-font", `${33.346 * scale}px`)
      navStyle.setProperty("--nav-key-pad", `${20 * scale}px`)
      navStyle.setProperty("--g-key", `${lerp(223, 1, t)}`)
      navStyle.setProperty("--g-contact", `${lerp(602, 1, t)}`)
      navStyle.setProperty("--nav-t", t.toString())
      navStyle.setProperty("--nav-merge", `${clamp01(t / 0.35)}`)
      navStyle.setProperty("--nav-label", `${clamp01((t - 0.22) / 0.33)}`)
      navStyle.setProperty(
        "--nav-opacity",
        `${smoothstep(0.015, 0.06, progress)}`,
      )

      const navIsVisible = progress > 0.04
      if (navIsVisible !== lastNavVisible) {
        lastNavVisible = navIsVisible
        setNavVisible(navIsVisible)
      }

      const marker = vh * 0.35
      const current = [...SECTIONS].reverse().find((section) => {
          const element = document.getElementById(section)
          return element ? element.getBoundingClientRect().top <= marker : false
        }) ?? "home"
      if (current !== lastSection) {
        lastSection = current
        setActiveSection(current)
      }

      const about = aboutRef.current
      if (about && percentRef.current) {
        const rect = about.getBoundingClientRect()
        const percent = Math.round(
          clamp01((vh * 0.9 - rect.top) / (rect.height * 0.8)) * 100,
        )
        if (percent !== lastPercent) {
          lastPercent = percent
          percentRef.current.textContent = percent.toString()
          about.classList.toggle("is-complete", percent >= 100)
        }
      }
    }

    frameId = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(frameId)
  }, [])

  const goTo = (section: SectionName) => {
    document
      .getElementById(section)
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const goRelative = (direction: 1 | -1) => {
    const index = SECTIONS.indexOf(stateRef.current.activeSection)
    const next =
      SECTIONS[Math.min(SECTIONS.length - 1, Math.max(0, index + direction))]
    goTo(next)
  }

  const kick = (amount: number) => {
    motion.current.velocity += amount
  }

  const activateShift = () => {
    if (!stateRef.current.shifted) {
      setShifted(true)
      playShiftChime()
      kick(5)
    } else {
      // Replay the full E -> U sequence by restarting the class-driven animations.
      const root = document.querySelector<HTMLElement>(".portfolio-root")
      if (root) {
        root.classList.remove("is-shifted")
        void root.offsetWidth
        root.classList.add("is-shifted")
      }
      playShiftChime()
      kick(5)
    }
  }

  const runKeyAction = (key: string) => {
    switch (key) {
      case "home":
      case "about":
      case "works":
        goTo(key)
        break
      case "left":
        goRelative(-1)
        break
      case "right":
      case "space":
        goRelative(1)
        break
      case "up":
        goTo("home")
        break
      case "name":
        goTo("about")
        break
      case "ad":
        goTo("contact")
        break
      case "1":
      case "2":
      case "3":
        document
          .getElementById(
            key === "1" ? "works" : `project-${PROJECT_KEYS[key]}`,
          )
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
        break
      case "option":
        setSoundOn((value) => !value)
        break
      case "shift":
        activateShift()
        break
    }
  }

  const tapSound = (element: HTMLElement) => {
    const weight = (element.dataset.weight ?? "medium") as KeyWeight
    playKeyTap(weight)
    kick(weight === "large" ? 2.4 : weight === "medium" ? 1.4 : 0.9)
  }

  // Physical keyboard: animate the matching on-screen key and run its action.
  const tapKey = (key: string) => {
    const element = document.querySelector<HTMLElement>(`[data-key="${key}"]`)
    if (!element) return
    tapSound(element)
    element.classList.remove("is-tapped")
    void element.offsetWidth
    element.classList.add("is-tapped")
    window.setTimeout(() => element.classList.remove("is-tapped"), 200)
  }

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.repeat) return
      const { shifted: isShifted, activeSection: section } = stateRef.current
      const key = event.key.toLowerCase()
      if (key === "shift") {
        tapKey("shift")
        activateShift()
      } else if (["q", "w", "e", "r", "t", "y"].includes(key)) {
        tapKey(key)
        runKeyAction(key)
      } else if (key === "u" && isShifted) {
        tapKey("e")
        runKeyAction("e")
      } else if (key in PROJECT_KEYS) {
        tapKey(key)
        runKeyAction(key)
      } else if (key === "arrowleft" || key === "arrowright") {
        event.preventDefault()
        const id = key === "arrowleft" ? "left" : "right"
        tapKey(id)
        runKeyAction(id)
      } else if (key === "arrowup") {
        tapKey("up")
      } else if (key === " ") {
        tapKey("space")
      } else if (key === "alt") {
        tapKey("option")
      } else if (key === "enter" && section === "contact") {
        playKeyTap("large")
        setContactRevealed((open) => !open)
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleKeyboardPointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    const key = (event.target as HTMLElement).closest<HTMLElement>("[data-key]")
    if (key) tapSound(key)
  }

  // Hover sound: play a light tap each time the pointer enters a new key.
  const handleKeyboardPointerOver = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (event.pointerType === "touch") return
    const key = (event.target as HTMLElement).closest<HTMLElement>("[data-key]")
    const from = event.relatedTarget as Node | null
    if (!key || (from && key.contains(from))) return
    const weight = (key.dataset.weight ?? "medium") as KeyWeight
    playKeyTap(weight === "large" ? "medium" : "small")
  }

  const handleKeyboardClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const key = (event.target as HTMLElement).closest<HTMLElement>("[data-key]")
    if (!key?.dataset.key) return
    // detail === 0 means keyboard activation (Enter/Space on a focused key).
    if (event.detail === 0) tapSound(key)
    runKeyAction(key.dataset.key)
  }

  const handleHeroPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = clamp01((event.clientX - bounds.left) / bounds.width)
    const y = clamp01((event.clientY - bounds.top) / bounds.height)
    motion.current.targetX = x - 0.5
    motion.current.targetY = y - 0.5
    motion.current.hovering = true
  }

  const resetHeroPointer = () => {
    motion.current.targetX = 0
    motion.current.targetY = 0
    motion.current.hovering = false
  }

  const navKeyLabels: Record<SectionName, string> = {
    home: "home",
    about: "about",
    works: "works",
    contact: "",
  }

  return (
    <div
      className={`portfolio-root bg-[#efefef] content-stretch flex flex-col items-start relative size-full ${
        shifted ? "is-shifted" : ""
      } ${soundOn ? "" : "is-muted"}`}
      data-node-id="348:1250"
      data-name="aaaaaaaa"
    >
      <nav
        className={`compact-keyboard ${navVisible ? "is-visible" : ""}`}
        aria-label="Primary navigation"
        ref={navRef}
      >
        {SECTIONS.map((section) => (
          <button
            aria-current={activeSection === section ? "true" : undefined}
            className={activeSection === section ? "is-active" : ""}
            data-section={section}
            key={section}
            onClick={() => {
              playKeyTap("small")
              goTo(section)
            }}
            type="button"
          >
            {section === "contact" ? (
              <span aria-hidden className="nav-arrows">
                <i>◀︎</i>
                <i>▲</i>
                <i>▶︎</i>
              </span>
            ) : (
              <span aria-hidden className="nav-key-label">
                {navKeyLabels[section]}
              </span>
            )}
            <span className="nav-label">{section}</span>
          </button>
        ))}
      </nav>

      <div
        id="home"
        className="hero bg-[#d9d9d9] content-stretch flex flex-col gap-[10px] h-svh min-h-[720px] items-center justify-center overflow-clip relative shrink-0 w-full"
        data-node-id="348:1251"
        data-name="HERO"
        onPointerLeave={resetHeroPointer}
        onPointerMove={handleHeroPointer}
        ref={heroRef}
        style={
          {
            "--shift-x": `${SHIFT_CENTER.x}px`,
            "--shift-y": `${SHIFT_CENTER.y}px`,
          } as CSSProperties
        }
      >
        <div
          className="hero-mat h-[1111px] relative shrink-0 w-[1920px]"
          data-node-id="348:2057"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              alt=""
              className="absolute left-0 max-w-none size-full top-0"
              src={imgGroup1171275355}
            />
          </div>
        </div>
        <div aria-hidden className="hero-shift-wave" />
        <div className="keyboard-center">
          <div
            className="hero-keyboard-shell"
            data-node-id="348:1255"
            ref={keyboardShellRef}
          >
            <div aria-hidden className="keyboard-cast-shadow" />
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute h-[613.564px] left-[calc(50%+0.39px)] top-[calc(50%+0.41px)] w-[1497.229px]"
              data-node-id="348:1256"
              data-name="Shadows"
            >
              <div className="absolute inset-[-9.03%_-4.9%_-9.91%_-4.9%]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgShadows}
                />
              </div>
            </div>
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute h-[602.916px] left-[calc(50%+0.39px)] overflow-clip rounded-[26.677px] top-[calc(50%-4.91px)] w-[1430.537px]"
              data-node-id="348:1260"
              data-name="Keyboard"
              onClick={handleKeyboardClick}
              onPointerDown={handleKeyboardPointerDown}
              onPointerOver={handleKeyboardPointerOver}
            >
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none rounded-[26.677px]"
                style={{
                  backgroundImage:
                    "linear-gradient(102.06275545828896deg, rgba(255, 255, 255, 0.3) 2.8637%, rgba(255, 255, 255, 0) 30.589%, rgba(255, 255, 255, 0.3) 48.179%, rgba(255, 255, 255, 0.243) 64.303%, rgba(255, 255, 255, 0.3) 96.674%), linear-gradient(90deg, rgb(196, 196, 196) 0%, rgb(196, 196, 196) 100%)",
                }}
              />
              <div
                className="absolute bg-size-[366.80434465408325px_366.80434465408325px] bg-top-left h-[1193.781px] left-0 mix-blend-screen opacity-30 top-[-40.02px] w-[1505.565px]"
                data-node-id="348:1261"
                style={{ backgroundImage: `url("${imgNoise}")` }}
                data-name="Noise"
              />
              <div
                className="absolute drop-shadow-[0px_1.667px_1.667px_rgba(0,0,0,0.1)] h-[70.026px] left-[40.02px] top-[32.87px] w-[190.071px]"
                data-node-id="348:1262"
              />
              <button
                className="key-hit absolute content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col h-[70px] items-start justify-center left-[40.02px] p-[20.008px] rounded-[13.338px] top-[32.89px] w-[223px]"
                data-node-id="348:1263"
                data-key="home"
                data-weight="small"
                aria-label="Go to home"
                type="button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                />
                <div
                  className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[33.346px] text-center w-[88px]"
                  data-node-id="348:1264"
                  style={{ fontFeatureSettings: '"ss03" 1' }}
                >
                  <p className="leading-[33.346px]">home</p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
              </button>
              <button
                className="key-hit absolute content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col h-[70px] items-start justify-center left-[283.02px] p-[20.008px] rounded-[13.338px] top-[32.89px] w-[223px]"
                data-node-id="348:1265"
                data-key="about"
                data-weight="small"
                aria-label="Go to about"
                type="button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                />
                <div
                  className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[33.346px] text-center w-[91px]"
                  data-node-id="348:1266"
                  style={{ fontFeatureSettings: '"ss03" 1' }}
                >
                  <p className="leading-[33.346px]">about</p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
              </button>
              <button
                className="key-hit absolute content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col h-[70px] items-start justify-center left-[526.02px] p-[20.008px] rounded-[13.338px] top-[32.89px] w-[223px]"
                data-node-id="348:1267"
                data-key="works"
                data-weight="small"
                aria-label="Go to works"
                type="button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                />
                <div
                  className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[33.346px] text-center w-[128px]"
                  data-node-id="348:1268"
                  style={{ fontFeatureSettings: '"ss03" 1' }}
                >
                  <p className="leading-[33.346px]">works</p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
              </button>
              <button
                className="absolute content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col h-[71px] items-center justify-center left-[769.02px] p-[20.008px] rounded-[13.338px] top-[32.89px] w-[187px]"
                data-node-id="348:1269"
                data-key="left"
                data-hint="PREV"
                data-weight="small"
                aria-label="Previous section"
                type="button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                />
                <p
                  className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[33.346px] not-italic relative shrink-0 text-[#888] text-[33.346px] text-center whitespace-nowrap"
                  data-node-id="348:1270"
                  style={{ fontFeatureSettings: '"ss03" 1' }}
                >
                  ◀︎
                </p>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
              </button>
              <button
                className="absolute content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col h-[71px] items-center justify-center left-[976.02px] p-[20.008px] rounded-[13.338px] top-[32.89px] w-[188px]"
                data-node-id="348:1271"
                data-key="up"
                data-hint="TOP"
                data-weight="small"
                aria-label="Back to top"
                type="button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                />
                <p
                  className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[33.346px] not-italic relative shrink-0 text-[#888] text-[33.346px] text-center whitespace-nowrap"
                  data-node-id="348:1272"
                  style={{ fontFeatureSettings: '"ss03" 1' }}
                >
                  ▲
                </p>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
              </button>
              <button
                className="absolute content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col h-[71px] items-center justify-center left-[1184.02px] p-[20.008px] rounded-[13.338px] top-[32.89px] w-[187px]"
                data-node-id="348:1273"
                data-key="right"
                data-hint="NEXT"
                data-weight="small"
                aria-label="Next section"
                type="button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                />
                <p
                  className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[33.346px] not-italic relative shrink-0 text-[#888] text-[33.346px] text-center whitespace-nowrap"
                  data-node-id="348:1274"
                  style={{ fontFeatureSettings: '"ss03" 1' }}
                >
                  ▶︎
                </p>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
              </button>
              <div
                className="absolute content-stretch drop-shadow-[0px_1.667px_1.667px_rgba(0,0,0,0.1)] flex gap-[20px] items-start left-[40.01px] top-[123.38px]"
                data-node-id="348:1275"
              >
                <button
                  className="letter-key content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center p-[26.677px] relative rounded-[13.338px] shrink-0 size-[160.06px]"
                  data-node-id="348:1276"
                  data-key="q"
                  data-weight="medium"
                  aria-label="Type Q"
                  style={{ "--i": 0 } as CSSProperties}
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[38px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[48px] text-center uppercase w-[41px]"
                    data-node-id="348:1277"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[80.03px]">Q</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
                <button
                  className="letter-key content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center p-[26.677px] relative rounded-[13.338px] shrink-0 size-[160.06px]"
                  data-node-id="348:1278"
                  data-key="w"
                  data-weight="medium"
                  aria-label="Type W"
                  style={{ "--i": 1 } as CSSProperties}
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[38px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[48px] text-center uppercase w-[51px]"
                    data-node-id="348:1279"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[80.03px]">W</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
                <button
                  className="letter-key e-key content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center p-[26.677px] relative rounded-[13.338px] shrink-0 size-[160.06px]"
                  data-node-id="348:1280"
                  data-key="e"
                  data-weight="medium"
                  aria-label={shifted ? "Type U" : "Type E"}
                  style={{ "--i": 2 } as CSSProperties}
                  type="button"
                >
                  <div
                    aria-hidden
                    className="key-cap absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <span aria-hidden className="shift-ring" />
                  <span aria-hidden className="shift-ring shift-ring-late" />
                  <span aria-hidden className="shift-sparks">
                    {Array.from({ length: 10 }, (_, index) => (
                      <i
                        key={index}
                        style={{ "--a": `${index * 36}deg` } as CSSProperties}
                      />
                    ))}
                  </span>
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[38px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[48px] text-center uppercase w-[40px]"
                    data-node-id="348:1281"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="qwurty-letter leading-[80.03px]">
                      <span className="glyph glyph-e">E</span>
                      <span className="glyph glyph-u">U</span>
                    </p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
                <button
                  className="letter-key content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center p-[26.677px] relative rounded-[13.338px] shrink-0 size-[160.06px]"
                  data-node-id="348:1282"
                  data-key="r"
                  data-weight="medium"
                  aria-label="Type R"
                  style={{ "--i": 3 } as CSSProperties}
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[38px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[48px] text-center uppercase w-[35px]"
                    data-node-id="348:1283"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[80.03px]">R</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
                <button
                  className="letter-key content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center p-[26.677px] relative rounded-[13.338px] shrink-0 size-[160.06px]"
                  data-node-id="348:1284"
                  data-key="t"
                  data-weight="medium"
                  aria-label="Type T"
                  style={{ "--i": 4 } as CSSProperties}
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[38px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[48px] text-center uppercase w-[35px]"
                    data-node-id="348:1285"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[80.03px]">T</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
                <button
                  className="letter-key content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center p-[26.677px] relative rounded-[13.338px] shrink-0 size-[160.06px]"
                  data-node-id="348:1286"
                  data-key="y"
                  data-weight="medium"
                  aria-label="Type Y"
                  style={{ "--i": 5 } as CSSProperties}
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[38px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[48px] text-center uppercase w-[36px]"
                    data-node-id="348:1287"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[80.03px]">Y</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
              </div>
              <div
                className="absolute content-stretch drop-shadow-[0px_1.667px_1.667px_rgba(0,0,0,0.1)] flex gap-[20.008px] items-start left-[40.01px] top-[303.45px] w-[1333.834px]"
                data-node-id="348:1288"
              >
                <button
                  className="content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col h-[160.06px] items-start justify-end p-[20.008px] relative rounded-[13.338px] shrink-0 w-[400.15px]"
                  data-node-id="348:1289"
                  data-key="name"
                  data-hint="ABOUT"
                  data-weight="small"
                  aria-label="About Kurt Deduyo"
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[32px] text-center w-[189px]"
                    data-node-id="348:1290"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[33.346px]">Kurt Deduyo</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
                <button
                  className="project-key content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col gap-[27px] items-center justify-center p-[26.677px] relative rounded-[13.338px] shrink-0 size-[160.06px]"
                  data-node-id="348:1291"
                  data-key="1"
                  data-hint="OPEN"
                  data-weight="medium"
                  aria-label="Open project 1, Pangramatika"
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="h-[19px] relative shrink-0 w-[22px]"
                    data-node-id="348:1292"
                    data-name="Vector"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgVector4}
                    />
                  </div>
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[51px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[48px] text-center uppercase w-[23px]"
                    data-node-id="348:1293"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[80.03px]">1</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
                <button
                  className="project-key content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col gap-[27px] items-center justify-center p-[26.677px] relative rounded-[13.338px] shrink-0 size-[160.06px]"
                  data-node-id="348:1294"
                  data-key="2"
                  data-hint="OPEN"
                  data-weight="medium"
                  aria-label="Open project 2, Paano Ka Mamamatay?"
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="flex h-[28.962px] items-center justify-center relative shrink-0 w-[25.264px]"
                    data-node-id="348:1298"
                  >
                    <div className="flex-none rotate-[0.53deg]">
                      <div className="h-[28.732px] relative w-[25px]">
                        <div className="absolute inset-[4.98%_3.05%_3.89%_3.54%]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            src={imgVector1}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[52px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[48px] text-center uppercase w-[30px]"
                    data-node-id="348:1296"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[80.03px]">2</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
                <button
                  className="project-key content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col gap-[27px] items-center justify-center p-[26.677px] relative rounded-[13.338px] shrink-0 size-[160.06px]"
                  data-node-id="348:1297"
                  data-key="3"
                  data-hint="OPEN"
                  data-weight="medium"
                  aria-label="Open project 3, Sans Spirit"
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="relative shrink-0 size-[19px]"
                    data-node-id="348:1295"
                    data-name="Vector"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgVector}
                    />
                  </div>
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[52px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[48px] text-center uppercase w-[31px]"
                    data-node-id="348:1299"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[80.03px]">3</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
              </div>
              <div
                className="absolute content-stretch drop-shadow-[0px_1.667px_1.667px_rgba(0,0,0,0.1)] flex gap-[20.008px] items-start left-[39.88px] top-[483.87px] w-[1334px]"
                data-node-id="348:1300"
              >
                <button
                  className="content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col h-[80.03px] items-start justify-end p-[20.008px] relative rounded-[13.338px] shrink-0 w-[160.06px]"
                  data-node-id="348:1301"
                  data-key="ad"
                  data-hint="CONTACT"
                  data-weight="small"
                  aria-label="Contact the art director"
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[33.346px] text-center w-[47px]"
                    data-node-id="348:1302"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[33.346px]">AD</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
                <button
                  className="content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col h-[80px] items-center justify-between p-[20.008px] relative rounded-[13.338px] shrink-0 w-[970px]"
                  data-node-id="348:1303"
                  data-key="space"
                  data-hint="NEXT SECTION"
                  data-weight="large"
                  aria-label="Next section"
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 rounded-[13.338px]"
                  />
                  <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
                <button
                  className="content-stretch drop-shadow-[0px_6.669px_3.335px_rgba(0,0,0,0.25),0px_0px_2.501px_rgba(0,0,0,0.45)] flex flex-col h-[80.03px] items-start justify-end p-[20.008px] relative rounded-[13.338px] shrink-0 w-[160.06px]"
                  data-node-id="348:1305"
                  data-key="option"
                  data-hint="SOUND"
                  data-weight="small"
                  aria-label="Toggle key sound"
                  type="button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#f1f1ef] inset-0 pointer-events-none rounded-[13.338px]"
                  />
                  <div
                    className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#888] text-[32px] w-[45px]"
                    data-node-id="348:1306"
                    style={{ fontFeatureSettings: '"ss03" 1' }}
                  >
                    <p className="leading-[33.346px]">⌥</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_5.002px_0px_0px_white]" />
                </button>
              </div>
              <button
                aria-label="Activate QWURTY and explore"
                className="shift-key absolute h-[338.46px] left-[1002.04px] top-[125.05px] w-[369.305px]"
                data-node-id="348:1307"
                data-key="shift"
                data-weight="large"
                type="button"
              >
                <div className="absolute inset-[-1.48%_-1.81%_-3.94%_-1.81%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgRectangle6885}
                  />
                </div>
                <span className="shift-key-legend" aria-hidden>
                  <span className="shift-symbol">⇧</span>
                  <span>SHIFT</span>
                </span>
              </button>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_1.667px_1.667px_0px_0px_rgba(255,255,255,0.25)]" />
            </div>
          </div>
        </div>
      </div>
      <section
        id="about"
        className="about-bsod relative shrink-0 w-full"
        data-node-id="348:1926"
        data-name="About"
        ref={aboutRef}
      >
        <div className="bsod-inner">
          <p aria-hidden className="bsod-face">
            <span className="face-eyes">
              <span className="eye eye-open">:</span>
              <span className="eye eye-wink">;</span>
            </span>
            <span className="face-mouth">)</span>
          </p>
          <h2 className="bsod-lead">
            Not every idea needs to start from scratch. Sometimes, it just needs
            someone willing to look at it differently.
          </h2>
          <p className="bsod-body">
            I believe in exploring what&apos;s already there, questioning what
            could be improved, and finding opportunities to take an idea beyond
            its expected form.
          </p>
          <p className="bsod-progress">
            <span ref={percentRef}>0</span>% complete
            <span className="bsod-progress-done">
              {" "}
              &mdash; perspective shifted
            </span>
          </p>
          <div className="bsod-footer">
            <a
              aria-label="Open @qwurty on Instagram"
              className="bsod-qr"
              href="https://instagram.com/qwurty"
              rel="noreferrer"
              target="_blank"
            >
              <svg
                aria-hidden
                shapeRendering="crispEdges"
                viewBox={`-2 -2 ${qr.count + 4} ${qr.count + 4}`}
              >
                <rect
                  fill="#fff"
                  height={qr.count + 4}
                  width={qr.count + 4}
                  x={-2}
                  y={-2}
                />
                <path d={qr.path} fill="#b83a00" />
              </svg>
            </a>
            <div className="bsod-info">
              <p>
                For more information about this designer and possible
                collaborations, visit{" "}
                <a
                  href="https://instagram.com/qwurty"
                  rel="noreferrer"
                  target="_blank"
                >
                  instagram.com/qwurty
                </a>
              </p>
              <p className="bsod-code">Stop code: SHIFT_THE_EXPECTED</p>
            </div>
          </div>
        </div>
      </section>
      <ProjectSection
        accent="#ffe500"
        brief="To develop a resource that makes type testing more relevant to Filipino design practices and languages."
        credits={[
          { label: "Project Manager", names: "Ali Cabato" },
          { label: "Internals Operation", names: "Celina Felizardo" },
          {
            label: "Externals Communication",
            names: "Gabrielle Papa",
          },
        ]}
        id="works"
        image={imgPangramatika}
        imageAlt="Pangramatika brand and web design project board"
        index="01"
        insight="We put Filipino culture into the way our type looks, but not always into the words it speaks."
        role="Art Direction, Brand & UI/UX Designer"
        shiftBody="Connecting Filipino Design Culture and Philippine Languages."
        shiftLead="Tipo Natin, Teksto Natin."
        subtitle="Web-based Resource for Filipino Typography Practice"
        title="Pangramatika"
        year="2025"
      />
      <ProjectSection
        accent="#ca3ee0"
        brief="Filipinos often avoid talking about death, making important plans harder to discuss before they are needed."
        credits={[
          {
            label: "Research & Copywriting",
            names: "Yamika Montemayor, Karl Villamil",
          },
          { label: "Illustration", names: "Khalil Amaga, Trisha De Ocampo" },
        ]}
        id="project-paano"
        image={imgPaanoFlat}
        imageAlt="Paano Ka Mamamatay campaign project board"
        index="02"
        insight="We put off talking about death until a lamay gives us a reason to confront it."
        role="Art Direction, Brand and Layout Design"
        shiftBody="Shifting conversations about death to the moments when families can still prepare for it together."
        shiftLead="Pag-usapan bago paglamayan:"
        subtitle="A digital campaign making death planning a conversation about family."
        title="Paano Ka Mamamatay?"
        visualLeft
        year="2025"
      />
      <ProjectSection
        accent="#ff0080"
        brief="Introduce a non-alcoholic mocktail brand made specifically for campus life."
        credits={[
          {
            label: "Illustration",
            names: "Yamika Montemayor, Trisha De Ocampo",
          },
          { label: "Graphic Design", names: "Jotham Bunda" },
        ]}
        id="project-sans"
        image={imgSansFlat}
        imageAlt="Sans Spirit brand and packaging project board"
        index="03"
        insight="Campus has reasons to celebrate, but no drink of its own."
        role="Art Direction, Brand and Packaging Design"
        shiftBody="A fresh take on campus drinking through playful, alcohol-free mocktails."
        shiftLead="A whole new campus spirit:"
        subtitle="A campus mocktail brand reimagining student drinking culture."
        title="Sans Spirit"
        year="2026"
      />
      <ProjectSection
        accent="#3738c9"
        brief="Create a playlist-sharing app that makes music discovery more personal."
        credits={[
          {
            label: "Illustration",
            names: "Yamika Montemayor, Trisha De Ocampo",
          },
          { label: "Graphic Design", names: "Jotham Bunda" },
        ]}
        id="project-chune"
        image={imgChuneFlat}
        imageAlt="CHUNE music app project board"
        index="04"
        insight="We express who we are through what we choose to share, and music is no exception."
        role="Art Direction, Product Design"
        shiftBody="Turning the act of choosing and sharing songs into a way of expressing yourself through music."
        shiftLead="Curate Who You Are:"
        subtitle="A social music app turning playlist curation into self-expression."
        title="CHUNE"
        visualLeft
        year="2026"
      />
      <section
        id="contact"
        className="contact-section relative shrink-0 w-full"
        data-node-id="348:2018"
        data-name="Contact"
      >
        <figure className="contact-portrait">
          <div className="portrait-frame">
            <img alt="Portrait of Kurt Deduyo" src={imgRectangle6854} />
          </div>
        </figure>
        <div className="contact-copy">
          <p className="contact-name">
            Kurt Deduyo <span>Art Director</span>
          </p>
          <h2>
            <em>Shift</em> the expected.
          </h2>
          <div className="enter-plate">
            <button
              aria-expanded={contactRevealed}
              className="enter-key"
              data-hint={contactRevealed ? "CLOSE" : "CONTACT"}
              onClick={() => {
                playKeyTap("large")
                setContactRevealed((open) => !open)
              }}
              type="button"
            >
              <span>{contactRevealed ? "close contacts" : "press enter"}</span>
              <span aria-hidden className="enter-glyph">
                {contactRevealed ? "×" : "↵"}
              </span>
            </button>
          </div>
          <div
            className={`contact-links ${contactRevealed ? "is-revealed" : ""}`}
          >
            <a href="mailto:workwithkart@gmail.com">
              <span>EMAIL</span>
              <strong>workwithkart@gmail.com</strong>
              <span aria-hidden>↗</span>
            </a>
            <a
              href="https://instagram.com/qwurty"
              rel="noreferrer"
              target="_blank"
            >
              <span>INSTAGRAM</span>
              <strong>@qwurty</strong>
              <span aria-hidden>↗</span>
            </a>
            <a
              href="https://ph.linkedin.com/in/kurt-deduyo-b09761377"
              rel="noreferrer"
              target="_blank"
            >
              <span>LINKEDIN</span>
              <strong>Kurt Deduyo</strong>
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
