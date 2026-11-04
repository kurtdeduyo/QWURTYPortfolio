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

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`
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
type ProjectName = "paano" | "sans" | "chune"

const SECTIONS: SectionName[] = ["home", "about", "works", "contact"]
const PROJECT_KEYS: Record<string, ProjectName> = {
  "1": "paano",
  "2": "sans",
  "3": "chune",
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
      // 0.93 keeps a little breathing room around the keyboard.
      const baseScale = 0.93 * Math.min(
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
                  aria-label="Open project 1, Paano Ka Mamamatay?"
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
                      src={imgVector}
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
                  aria-label="Open project 2, Sans Spirit"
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
                            src={imgVector4}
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
                  aria-label="Open project 3, CHUNE"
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
                      src={imgVector1}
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
      <div
        id="works"
        className="project-section bg-[#efefef] content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full"
        data-node-id="348:1309"
        data-name="PAANO KA MAMAMATAY"
      >
        <div
          className="bg-[#efefef] content-stretch flex flex-col h-[1070px] items-start justify-center overflow-clip px-[145px] py-[204px] shrink-0 sticky top-0 w-[806px]"
          data-node-id="348:1310"
          data-name="Spine"
        >
          <div
            className="content-stretch flex flex-col gap-[40px] items-center relative shrink-0 w-full"
            data-node-id="I348:1310;311:3851"
          >
            <div
              className="content-stretch flex flex-col gap-[67px] items-start relative shrink-0 w-full"
              data-node-id="I348:1310;311:3850"
              data-name="Hero Section"
            >
              <p
                className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['SF_Pro:Regular'] font-semibold leading-[66px] not-italic relative shrink-0 text-[#343434] text-[64px] w-[440px]"
                data-node-id="I348:1310;310:1090"
              >
                “Paano Ka Mamamatay?”
              </p>
              <div
                className="content-stretch flex gap-[16px] items-center relative shrink-0"
                data-node-id="I348:1310;310:1091"
                data-name="Project Description"
              >
                <div
                  className="h-[48px] relative shrink-0 w-0"
                  data-node-id="I348:1310;311:3848"
                >
                  <div className="absolute inset-[0_-2.5px]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgVector80}
                    />
                  </div>
                </div>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['SF_Pro:Regular'] font-bold leading-[34px] not-italic relative shrink-0 text-[#343434] text-[24px] tracking-[0.036px] w-[420.887px]"
                  data-node-id="I348:1310;310:1092"
                >
                  A digital campaign making death planning a conversation about
                  family.
                </p>
              </div>
            </div>
            <div
              className="h-0 relative shrink-0 w-[516px]"
              data-node-id="I348:1310;311:3898"
            >
              <div className="absolute inset-[-1px_0]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgVector81}
                />
              </div>
            </div>
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[60px] items-start not-italic relative shrink-0 text-[20px] tracking-[0.03px] w-full"
              data-node-id="I348:1310;311:3849"
              data-name="Spine Section"
            >
              <div
                className="content-stretch flex gap-[90px] items-start leading-[34px] relative shrink-0 w-full"
                data-node-id="I348:1310;310:1095"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1310;310:1096"
                >
                  Brief
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex-[1_0_0] font-['SF_Pro:Regular'] font-medium min-w-px relative text-[#343434]"
                  data-node-id="I348:1310;310:1097"
                >
                  Filipinos often avoid talking about death, making important
                  plans harder to discuss before they are needed.
                </p>
              </div>
              <div
                className="content-stretch flex gap-[70px] items-start leading-[34px] relative shrink-0 w-full"
                data-node-id="I348:1310;310:1105"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1310;310:1106"
                >
                  Insight
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex-[1_0_0] font-['SF_Pro:Regular'] font-medium min-w-px relative text-[#343434]"
                  data-node-id="I348:1310;310:1107"
                >
                  We put off talking about death until a lamay gives us a reason
                  to confront it.
                </p>
              </div>
              <div
                className="content-stretch flex gap-[92px] items-start relative shrink-0 w-full"
                data-node-id="I348:1310;311:1108"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold leading-[34px] relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1310;311:1109"
                >
                  Shift
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-bold leading-[0] relative shrink-0 text-[#343434] w-[385px]"
                  data-node-id="I348:1310;311:1110"
                >
                  <span className="leading-[34px]">
                    Pag-usapan bago paglamayan:
                  </span>
                  <span className="font-['SF_Pro:Regular'] font-medium leading-[34px]">{` Shifting conversations about death to the moments when families can still prepare for it together.`}</span>
                </p>
              </div>
            </div>
            <div
              className="h-0 relative shrink-0 w-[516px]"
              data-node-id="I348:1310;311:3900"
            >
              <div className="absolute inset-[-1px_0]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgVector81}
                />
              </div>
            </div>
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[31px] h-[74px] items-center justify-center not-italic relative shrink-0 w-[516px]"
              data-node-id="I348:1310;311:3901"
              data-name="Credits Section"
            >
              <div
                className="content-stretch flex h-[11px] items-start justify-between leading-[34px] relative shrink-0 text-[16px] tracking-[0.024px] w-full"
                data-node-id="I348:1310;311:3902"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-medium relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1310;311:3903"
                >
                  2025
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-bold relative shrink-0 text-[#343434] text-right w-[385px]"
                  data-node-id="I348:1310;311:3904"
                >
                  Art Direction, Brand and Layout Design
                </p>
              </div>
              <div
                className="content-stretch flex items-start justify-between leading-[0] relative shrink-0 text-[14px] tracking-[0.21px] w-[516px]"
                data-node-id="I348:1310;312:3915"
                data-name="Brief"
              >
                <div
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1310;312:3916"
                >
                  <p className="leading-[20px] mb-0 whitespace-pre">{`Research & Copywrite `}</p>
                  <p className="leading-[20px] whitespace-pre">Illustration</p>
                </div>
                <div
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-medium relative shrink-0 text-[#343434] text-right w-[306px]"
                  data-node-id="I348:1310;312:3917"
                >
                  <p className="leading-[20px] mb-0">
                    Yamika Montemayor, Karl Villamil
                  </p>
                  <p className="leading-[20px]">
                    Khalil Amaga, Trisha De Ocampo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="h-[2338px] relative shrink-0 w-[1114px]"
          data-node-id="348:1311"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              alt=""
              className="absolute left-0 max-w-none size-full top-0"
              src={imgGroup1171275350}
            />
          </div>
        </div>
      </div>
      <div
        className="project-section bg-[#efefef] content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full"
        id="project-sans"
        data-node-id="348:1312"
        data-name="PAANO KA MAMAMATAY"
      >
        <div
          className="bg-[#efefef] content-stretch flex flex-col h-[1070px] items-start justify-center overflow-clip px-[145px] py-[204px] shrink-0 sticky top-0 w-[806px]"
          data-node-id="348:1313"
          data-name="Spine"
        >
          <div
            className="content-stretch flex flex-col gap-[40px] items-center relative shrink-0 w-full"
            data-node-id="I348:1313;311:3851"
          >
            <div
              className="content-stretch flex flex-col gap-[67px] items-start relative shrink-0 w-full"
              data-node-id="I348:1313;311:3850"
              data-name="Hero Section"
            >
              <p
                className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['SF_Pro:Regular'] font-semibold leading-[66px] not-italic relative shrink-0 text-[#343434] text-[64px] w-[440px]"
                data-node-id="I348:1313;310:1090"
              >
                Sans Spirit
              </p>
              <div
                className="content-stretch flex gap-[16px] items-center relative shrink-0"
                data-node-id="I348:1313;310:1091"
                data-name="Project Description"
              >
                <div
                  className="h-[48px] relative shrink-0 w-0"
                  data-node-id="I348:1313;311:3848"
                >
                  <div className="absolute inset-[0_-2.5px]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgVector82}
                    />
                  </div>
                </div>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['SF_Pro:Regular'] font-bold leading-[34px] not-italic relative shrink-0 text-[#343434] text-[24px] tracking-[0.036px] w-[420.887px]"
                  data-node-id="I348:1313;310:1092"
                >
                  A campus mocktail brand reimagining student drinking culture.
                </p>
              </div>
            </div>
            <div
              className="h-0 relative shrink-0 w-[516px]"
              data-node-id="I348:1313;311:3898"
            >
              <div className="absolute inset-[-1px_0]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgVector81}
                />
              </div>
            </div>
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[60px] items-start not-italic relative shrink-0 text-[20px] tracking-[0.03px] w-full"
              data-node-id="I348:1313;311:3849"
              data-name="Spine Section"
            >
              <div
                className="content-stretch flex gap-[90px] items-start leading-[34px] relative shrink-0 w-full"
                data-node-id="I348:1313;310:1095"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1313;310:1096"
                >
                  Brief
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex-[1_0_0] font-['SF_Pro:Regular'] font-medium min-w-px relative text-[#343434]"
                  data-node-id="I348:1313;310:1097"
                >
                  Introduce a non-alcoholic mocktail brand made specifically for
                  campus life.
                </p>
              </div>
              <div
                className="content-stretch flex gap-[70px] items-start leading-[34px] relative shrink-0 w-full"
                data-node-id="I348:1313;310:1105"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1313;310:1106"
                >
                  Insight
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex-[1_0_0] font-['SF_Pro:Regular'] font-medium min-w-px relative text-[#343434]"
                  data-node-id="I348:1313;310:1107"
                >
                  Campus has reasons to celebrate, but no drink of its own.
                </p>
              </div>
              <div
                className="content-stretch flex gap-[92px] items-start relative shrink-0 w-full"
                data-node-id="I348:1313;311:1108"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold leading-[34px] relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1313;311:1109"
                >
                  Shift
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-bold leading-[0] relative shrink-0 text-[#343434] w-[385px]"
                  data-node-id="I348:1313;311:1110"
                >
                  <span className="leading-[34px]">{`A whole new campus spirit: `}</span>
                  <span className="font-['SF_Pro:Regular'] font-medium leading-[34px]">
                    A fresh take on campus drinking through playful,
                    alcohol-free mocktails.
                  </span>
                </p>
              </div>
            </div>
            <div
              className="h-0 relative shrink-0 w-[516px]"
              data-node-id="I348:1313;311:3900"
            >
              <div className="absolute inset-[-1px_0]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgVector81}
                />
              </div>
            </div>
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[31px] h-[74px] items-center justify-center not-italic relative shrink-0 w-[516px]"
              data-node-id="I348:1313;311:3901"
              data-name="Credits Section"
            >
              <div
                className="content-stretch flex h-[11px] items-start justify-between leading-[34px] relative shrink-0 text-[16px] tracking-[0.024px] w-full"
                data-node-id="I348:1313;311:3902"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-medium relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1313;311:3903"
                >
                  2026
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-bold relative shrink-0 text-[#343434] text-right w-[385px]"
                  data-node-id="I348:1313;311:3904"
                >
                  Art Direction, Brand and Packaging Design
                </p>
              </div>
              <div
                className="content-stretch flex items-start justify-between leading-[0] relative shrink-0 text-[14px] tracking-[0.21px] w-[516px]"
                data-node-id="I348:1313;312:3915"
                data-name="Brief"
              >
                <div
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1313;312:3916"
                >
                  <p className="leading-[20px] mb-0">{`Marketing & Research`}</p>
                  <p className="leading-[20px]">Copywrite</p>
                </div>
                <div
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-medium relative shrink-0 text-[#343434] text-right w-[306px]"
                  data-node-id="I348:1313;312:3917"
                >
                  <p className="leading-[20px] mb-0">
                    Celina Felizardo, Ali Cabato
                  </p>
                  <p className="leading-[20px]">Gabrielle Papa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"
          data-node-id="348:1314"
        >
          <div
            className="col-1 h-[627.23px] ml-[0.3px] mt-0 overflow-clip relative row-1 w-[1114.408px]"
            data-node-id="348:1315"
          >
            <div
              className="absolute h-[627.23px] left-0 top-0 w-[1114.408px]"
              data-node-id="348:1316"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgRectangle6879}
              />
            </div>
            <div
              className="absolute bg-[#f1f0f5] h-[626.855px] left-0 overflow-clip top-[0.69px] w-[1114.408px]"
              data-node-id="348:1317"
              data-name="34314165"
            >
              <div
                className="absolute h-[14.415px] left-[1057px] top-[61.44px] w-[10.271px]"
                data-node-id="348:1318"
              >
                <div className="absolute inset-[-1.83%_-2.57%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgGroup1171274955}
                  />
                </div>
              </div>
              <div
                className="absolute contents left-[333.2px] top-[60.94px]"
                data-node-id="348:1321"
              >
                <div
                  className="absolute contents left-[333.2px] top-[62.32px]"
                  data-node-id="348:1322"
                  data-name="BOTTLE"
                >
                  <div
                    className="absolute h-[543.215px] left-[333.2px] top-[62.32px] w-[454.53px]"
                    data-node-id="348:1323"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgGroup140}
                    />
                  </div>
                </div>
                <div
                  className="absolute inset-[9.72%_33.31%_73.86%_57.14%]"
                  data-node-id="348:1330"
                  data-name="BUBBLE"
                >
                  <div className="absolute inset-[-11.94%_-13.58%_-14.72%_-12.84%]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgBubble}
                    />
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[126.244px] items-center justify-center left-[924.61px] top-[37.15px] w-[231.099px]"
                data-node-id="348:1335"
              >
                <div className="flex-none rotate-[-4.68deg]">
                  <div
                    className="h-[108.423px] relative w-[223.002px]"
                    data-name="#FIZZ"
                  >
                    <div className="absolute inset-[-0.21%_-0.86%_-2.29%_-0.35%]">
                      <img
                        alt=""
                        className="block max-w-none size-full"
                        src={imgFizz}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[116.22px] items-center justify-center left-[-16.25px] top-[467.82px] w-[269.386px]"
                data-node-id="348:1338"
              >
                <div className="flex-none rotate-[7.52deg]">
                  <div className="h-[82.794px] relative w-[260.792px]">
                    <div className="absolute inset-[-0.27%_-0.74%_-3%_-0.3%]">
                      <img
                        alt=""
                        className="block max-w-none size-full"
                        src={imgFrame156}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute contents left-[927.5px] top-[485.41px]"
                data-node-id="348:1340"
              >
                <div
                  className="absolute contents left-[927.5px] top-[485.41px]"
                  data-node-id="348:1341"
                >
                  <div
                    className="absolute flex h-[154.08px] items-center justify-center left-[927.5px] top-[485.41px] w-[274.125px]"
                    data-node-id="348:1342"
                  >
                    <div className="flex-none rotate-[-6.75deg]">
                      <div className="h-[124.222px] relative w-[261.335px]">
                        <div className="absolute inset-[-1.84%_0_-0.69%_0]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            src={imgGroup132}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute contents left-[927.5px] top-[485.41px]"
                  data-node-id="348:1349"
                >
                  <div
                    className="absolute h-[114.579px] left-[927.5px] top-[485.41px] w-[261.335px]"
                    data-node-id="348:1350"
                  >
                    <div className="absolute inset-[-2.13%_-0.94%]">
                      <img
                        alt=""
                        className="block max-w-none size-full"
                        src={imgGroup133}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute h-[185.652px] left-[4.72px] top-[-41.79px] w-[184.518px]"
                data-node-id="348:1357"
                data-name="ILOVESPIRIT"
              >
                <div className="absolute inset-[-0.22%_-1.25%_-1.61%_-0.51%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgIlovespirit}
                  />
                </div>
              </div>
              <div
                className="absolute contents left-[809.1px] top-[456.2px]"
                data-node-id="348:1370"
              >
                <div
                  className="absolute h-[95.176px] left-[809.1px] top-[456.2px] w-[92.261px]"
                  data-node-id="348:1371"
                >
                  <div className="absolute inset-[0_0_-2.57%_-3.27%]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgGroup1171274933}
                    />
                  </div>
                </div>
              </div>
              <div
                className="absolute h-[62.789px] left-[531.1px] top-[529.38px] w-[162.933px]"
                data-node-id="348:1388"
              >
                <div className="absolute inset-[0_-5.08%_-15.04%_-4.67%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgGroup1171274958}
                  />
                </div>
              </div>
              <div
                className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%-0.16px)] top-[calc(50%+0.32px)]"
                data-node-id="348:1405"
              >
                <div
                  className="absolute h-[207.263px] left-[171.2px] top-[210.11px] w-[771.696px]"
                  data-node-id="348:1406"
                >
                  <div className="absolute inset-[-4.19%_-1.8%_-7.55%_-2.23%]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgGroup175}
                    />
                  </div>
                </div>
                <div
                  className="absolute h-[207.263px] left-[171.2px] top-[210.11px] w-[771.696px]"
                  data-node-id="348:1414"
                >
                  <div className="absolute inset-[0_-0.4%_-1.51%_-0.43%]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgGroup176}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="col-1 h-[627.23px] ml-[0.3px] mt-[1425.52px] overflow-clip relative row-1 w-[1114.408px]"
            data-node-id="348:1422"
          >
            <div
              className="absolute h-[627.23px] left-0 top-0 w-[1114.408px]"
              data-node-id="348:1423"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgRectangle6882}
              />
            </div>
            <div
              className="absolute bg-[#f1f0f5] h-[626.855px] left-0 overflow-clip top-0 w-[1114.408px]"
              data-node-id="348:1424"
              data-name="9"
            >
              <div
                className="absolute contents left-[-499.17px] top-[-58.05px]"
                data-node-id="348:1425"
              >
                <div
                  className="absolute h-[378.979px] left-[-172.9px] top-[143.95px] w-[1825.84px]"
                  data-node-id="348:1426"
                >
                  <div className="absolute inset-[-7.23%_0]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgGroup1171275146}
                    />
                  </div>
                </div>
                <div
                  className="absolute flex h-[929.524px] items-center justify-center left-[-499.17px] top-[-58.05px] w-[1219.674px]"
                  data-node-id="348:1429"
                >
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[929.524px] relative w-[1219.674px]">
                      <div className="absolute inset-[-2.95%_0_-2.1%_-1.57%]">
                        <img
                          alt=""
                          className="block max-w-none size-full"
                          src={imgGroup1171275144}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute h-[468.14px] left-[-128.8px] top-[-11.23px] w-[1509.565px]"
                  data-node-id="348:1432"
                >
                  <div className="absolute inset-[0_0_-5.85%_0]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgGroup1171275147}
                    />
                  </div>
                </div>
                <div
                  className="absolute h-[348px] left-[-86.9px] top-[196.75px] w-[1324.996px]"
                  data-node-id="348:1435"
                >
                  <div className="absolute inset-[-7.88%_0]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgGroup1171275145}
                    />
                  </div>
                </div>
              </div>
              <div
                className="absolute h-[68.933px] left-[502.1px] top-[40.39px] w-[525.059px]"
                data-node-id="348:1442"
              >
                <div className="absolute inset-[-1.47%_-0.19%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgGroup1171275219}
                  />
                </div>
              </div>
              <div
                className="absolute contents left-[106.8px] top-[154.8px]"
                data-node-id="348:1447"
              >
                <div
                  className="absolute contents left-[580.4px] top-[199.06px]"
                  data-node-id="348:1448"
                >
                  <div
                    className="absolute contents left-[580.4px] top-[492.56px]"
                    data-node-id="348:1449"
                  >
                    <div
                      className="absolute h-[37.151px] left-[580.4px] top-[492.56px] w-[173.039px]"
                      data-node-id="348:1450"
                    >
                      <div className="absolute inset-[-26.13%_-5.61%]">
                        <img
                          alt=""
                          className="block max-w-none size-full"
                          src={imgGroup1171275252}
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    className="absolute contents left-[601.88px] top-[199.06px]"
                    data-node-id="348:1455"
                    data-name="POBLA"
                  >
                    <div
                      className="absolute contents left-[601.88px] top-[199.06px]"
                      data-node-id="348:1456"
                    >
                      <div
                        className="absolute h-[269.422px] left-[601.92px] top-[199.11px] w-[128.459px]"
                        data-node-id="348:1457"
                        data-name="Union"
                      >
                        <div className="absolute inset-[-4.31%_-9.04%]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            height="292.639"
                            src={imgUnion}
                            width="151.676"
                          />
                        </div>
                      </div>
                      <div
                        className="absolute h-[269.422px] left-[601.92px] top-[199.11px] w-[128.459px]"
                        data-node-id="348:1462"
                        data-name="Union"
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          height="269.422"
                          src={imgUnion1}
                          width="128.459"
                        />
                      </div>
                      <div
                        className="absolute contents left-[601.88px] top-[230.96px]"
                        data-node-id="348:1467"
                        data-name="Mask group"
                      >
                        <div
                          className="absolute h-[192.511px] left-[637.48px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-35.6px_-21.32px] mask-size-[128.459px_237.533px] top-[252.28px] w-[253.216px]"
                          data-node-id="348:1472"
                          style={{ maskImage: `url("${imgNotMyPobla1}")` }}
                          data-name="NOT MY POBLA 1"
                        >
                          <img
                            alt=""
                            className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                            src={imgNotMyPobla2}
                          />
                        </div>
                      </div>
                      <div
                        className="absolute contents left-[641.95px] top-[199.06px]"
                        data-node-id="348:1473"
                        data-name="CAP"
                      >
                        <div
                          className="absolute h-[31.894px] left-[641.95px] rounded-[1.498px] top-[199.06px] w-[49.868px]"
                          data-node-id="348:1474"
                          style={{
                            backgroundImage:
                              "linear-gradient(269.99999638930194deg, rgb(217, 217, 217) 0%, rgb(135, 135, 135) 20.673%, rgb(173, 173, 173) 51.442%, rgb(175, 175, 175) 75.952%, rgb(115, 115, 115) 100%)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute contents left-[106.8px] top-[196.75px]"
                  data-node-id="348:1475"
                >
                  <div
                    className="absolute h-[35.613px] left-[106.8px] top-[497.15px] w-[232.915px]"
                    data-node-id="348:1476"
                  >
                    <div className="absolute inset-[-27.77%_-4.7%_-33.72%_-4.7%]">
                      <img
                        alt=""
                        className="block max-w-none size-full"
                        src={imgGroup1171275240}
                      />
                    </div>
                  </div>
                  <div
                    className="absolute contents left-[159.06px] top-[196.75px]"
                    data-node-id="348:1481"
                    data-name="ESCOLTA"
                  >
                    <div
                      className="absolute contents left-[159.06px] top-[196.75px]"
                      data-node-id="348:1482"
                    >
                      <div
                        className="absolute h-[269.424px] left-[159.1px] top-[196.79px] w-[128.459px]"
                        data-node-id="348:1483"
                        data-name="Union"
                      >
                        <div className="absolute inset-[-4.31%_-9.04%]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            height="292.641"
                            src={imgUnion2}
                            width="151.676"
                          />
                        </div>
                      </div>
                      <div
                        className="absolute contents left-[159.06px] top-[228.65px]"
                        data-node-id="348:1488"
                        data-name="Mask group"
                      >
                        <div
                          className="absolute h-[192.511px] left-[194.65px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-35.59px_-21.32px] mask-size-[128.458px_237.535px] top-[249.97px] w-[253.216px]"
                          data-node-id="348:1493"
                          style={{ maskImage: `url("${imgNotMyPobla3}")` }}
                          data-name="NOT MY POBLA 1"
                        >
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img
                              alt=""
                              className="absolute h-[-3008456456.34%] left-[1739282442.72%] max-w-none top-[-544769.46%] w-[-1738893976.92%]"
                              src={imgNotMyPobla4}
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="absolute contents left-[199.12px] top-[196.75px]"
                        data-node-id="348:1494"
                        data-name="CAP"
                      >
                        <div
                          className="absolute h-[31.894px] left-[199.12px] rounded-[1.498px] top-[196.75px] w-[49.868px]"
                          data-node-id="348:1495"
                          style={{
                            backgroundImage:
                              "linear-gradient(269.99999638930194deg, rgb(217, 217, 217) 0%, rgb(135, 135, 135) 20.673%, rgb(173, 173, 173) 51.442%, rgb(175, 175, 175) 75.952%, rgb(115, 115, 115) 100%)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    className="absolute contents left-[159.06px] top-[196.75px]"
                    data-node-id="348:1496"
                    data-name="ESCOLTA"
                  >
                    <div
                      className="absolute contents left-[159.06px] top-[196.75px]"
                      data-node-id="348:1497"
                    >
                      <div
                        className="absolute h-[269.424px] left-[159.1px] top-[196.79px] w-[128.459px]"
                        data-node-id="348:1498"
                        data-name="Union"
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          height="269.424"
                          src={imgUnion3}
                          width="128.459"
                        />
                      </div>
                      <div
                        className="absolute contents left-[159.06px] top-[228.65px]"
                        data-node-id="348:1503"
                        data-name="Mask group"
                      >
                        <div
                          className="absolute h-[192.511px] left-[194.65px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-35.59px_-21.32px] mask-size-[128.458px_237.535px] top-[249.97px] w-[253.216px]"
                          data-node-id="348:1508"
                          style={{ maskImage: `url("${imgNotMyPobla3}")` }}
                          data-name="NOT MY POBLA 1"
                        >
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img
                              alt=""
                              className="absolute h-[-3008456456.34%] left-[1739282442.72%] max-w-none top-[-544769.46%] w-[-1738893976.92%]"
                              src={imgNotMyPobla4}
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="absolute contents left-[199.12px] top-[196.75px]"
                        data-node-id="348:1509"
                        data-name="CAP"
                      >
                        <div
                          className="absolute h-[31.894px] left-[199.12px] rounded-[1.498px] top-[196.75px] w-[49.868px]"
                          data-node-id="348:1510"
                          style={{
                            backgroundImage:
                              "linear-gradient(269.99999638930194deg, rgb(217, 217, 217) 0%, rgb(135, 135, 135) 20.673%, rgb(173, 173, 173) 51.442%, rgb(175, 175, 175) 75.952%, rgb(115, 115, 115) 100%)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute contents left-[351.7px] top-[154.8px]"
                  data-node-id="348:1511"
                >
                  <div
                    className="absolute h-[36.926px] left-[351.7px] top-[154.8px] w-[190.43px]"
                    data-node-id="348:1512"
                    data-name="Union"
                  >
                    <div className="absolute inset-[-26.78%_-5.75%_-32.52%_-5.75%]">
                      <img
                        alt=""
                        className="block max-w-none size-full"
                        src={imgUnion4}
                      />
                    </div>
                  </div>
                  <div
                    className="absolute h-[36.926px] left-[351.7px] top-[154.8px] w-[190.43px]"
                    data-node-id="348:1514"
                    data-name="Union"
                  >
                    <div className="absolute inset-[-2.66%_-0.52%]">
                      <img
                        alt=""
                        className="block max-w-none size-full"
                        src={imgUnion5}
                      />
                    </div>
                  </div>
                  <div
                    className="absolute contents left-[391.17px] top-[222.86px]"
                    data-node-id="348:1516"
                    data-name="BINONDO"
                  >
                    <div
                      className="absolute contents left-[391.17px] top-[222.86px]"
                      data-node-id="348:1517"
                    >
                      <div
                        className="absolute h-[269.335px] left-[391.21px] top-[222.95px] w-[128.414px]"
                        data-node-id="348:1518"
                        data-name="Union"
                      >
                        <div className="absolute inset-[-4.31%_-9.04%]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            height="292.552"
                            src={imgUnion6}
                            width="151.631"
                          />
                        </div>
                      </div>
                      <div
                        className="absolute h-[269.335px] left-[391.21px] top-[222.95px] w-[128.414px]"
                        data-node-id="348:1523"
                        data-name="Union"
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          height="269.335"
                          src={imgUnion7}
                          width="128.414"
                        />
                      </div>
                      <div
                        className="absolute contents left-[391.17px] top-[254.75px]"
                        data-node-id="348:1528"
                        data-name="Mask group"
                      >
                        <div
                          className="absolute h-[192.511px] left-[426.76px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-35.59px_-21.32px] mask-size-[128.458px_237.533px] top-[276.07px] w-[253.216px]"
                          data-node-id="348:1533"
                          style={{ maskImage: `url("${imgNotMyPobla5}")` }}
                          data-name="NOT MY POBLA 1"
                        >
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img
                              alt=""
                              className="absolute h-[-3008456456.34%] left-[1739282442.72%] max-w-none top-[-544769.46%] w-[-1738893976.92%]"
                              src={imgNotMyPobla6}
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="absolute contents left-[431.24px] top-[222.86px]"
                        data-node-id="348:1534"
                        data-name="CAP"
                      >
                        <div
                          className="absolute h-[31.894px] left-[431.24px] rounded-[1.498px] top-[222.86px] w-[49.868px]"
                          data-node-id="348:1535"
                          style={{
                            backgroundImage:
                              "linear-gradient(269.99999638930194deg, rgb(217, 217, 217) 0%, rgb(135, 135, 135) 20.673%, rgb(173, 173, 173) 51.442%, rgb(175, 175, 175) 75.952%, rgb(115, 115, 115) 100%)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute contents left-[774.3px] top-[154.8px]"
                  data-node-id="348:1536"
                >
                  <div
                    className="absolute h-[37.151px] left-[774.3px] top-[154.8px] w-[232.981px]"
                    data-node-id="348:1537"
                  >
                    <div className="absolute inset-[-26.62%_-4.7%_-32.32%_-4.7%]">
                      <img
                        alt=""
                        className="block max-w-none size-full"
                        src={imgGroup1171275241}
                      />
                    </div>
                  </div>
                  <div
                    className="absolute contents left-[834.47px] top-[222.86px]"
                    data-node-id="348:1542"
                    data-name="MAGINHAWA"
                  >
                    <div
                      className="absolute contents left-[834.47px] top-[222.86px]"
                      data-node-id="348:1543"
                    >
                      <div
                        className="absolute h-[269.423px] left-[834.51px] top-[222.9px] w-[128.458px]"
                        data-node-id="348:1544"
                        data-name="Union"
                      >
                        <div className="absolute inset-[-4.31%_-9.04%]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            height="292.64"
                            src={imgUnion8}
                            width="151.675"
                          />
                        </div>
                      </div>
                      <div
                        className="absolute h-[269.423px] left-[834.51px] top-[222.9px] w-[128.458px]"
                        data-node-id="348:1549"
                        data-name="Union"
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          height="269.423"
                          src={imgUnion9}
                          width="128.458"
                        />
                      </div>
                      <div
                        className="absolute contents left-[834.47px] top-[254.75px]"
                        data-node-id="348:1554"
                        data-name="Mask group"
                      >
                        <div
                          className="absolute h-[192.511px] left-[870.07px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-35.6px_-21.32px] mask-size-[128.459px_237.533px] top-[276.07px] w-[253.216px]"
                          data-node-id="348:1559"
                          style={{ maskImage: `url("${imgNotMyPobla7}")` }}
                          data-name="NOT MY POBLA 1"
                        >
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img
                              alt=""
                              className="absolute h-[-3008456456.34%] left-[1739282442.72%] max-w-none top-[-544769.46%] w-[-1738893976.92%]"
                              src={imgNotMyPobla8}
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="absolute contents left-[874.54px] top-[222.86px]"
                        data-node-id="348:1560"
                        data-name="CAP"
                      >
                        <div
                          className="absolute h-[31.894px] left-[874.54px] rounded-[1.498px] top-[222.86px] w-[49.868px]"
                          data-node-id="348:1561"
                          style={{
                            backgroundImage:
                              "linear-gradient(269.99999638930194deg, rgb(217, 217, 217) 0%, rgb(135, 135, 135) 20.673%, rgb(173, 173, 173) 51.442%, rgb(175, 175, 175) 75.952%, rgb(115, 115, 115) 100%)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute h-[71.513px] left-[933.3px] top-[451.5px] w-[73.713px]"
                  data-node-id="348:1562"
                  data-name="Union"
                >
                  <div className="absolute inset-[-15.42%_-15.01%_-15.43%_-15.05%]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgUnion10}
                    />
                  </div>
                </div>
                <div
                  className="absolute h-[14.293px] left-[944.1px] top-[481.6px] w-[44.12px]"
                  data-node-id="348:1563"
                  data-name="Union"
                >
                  <div className="absolute inset-[-3.43%_-1.11%]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgUnion11}
                    />
                  </div>
                </div>
              </div>
              <div
                className="absolute h-[71.513px] left-[487.55px] top-[444.02px] w-[73.713px]"
                data-node-id="348:1565"
                data-name="Union"
              >
                <div className="absolute inset-[-15.42%_-15.01%_-15.43%_-15.05%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgUnion12}
                  />
                </div>
              </div>
              <div
                className="absolute h-[71.513px] left-[106.8px] top-[202.57px] w-[73.713px]"
                data-node-id="348:1566"
                data-name="Union"
              >
                <div className="absolute inset-[-15.42%_-15.01%_-15.43%_-15.05%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgUnion13}
                  />
                </div>
              </div>
              <div
                className="absolute h-[15.056px] left-[500px] top-[473.6px] w-[39.252px]"
                data-node-id="348:1567"
                data-name="Union"
              >
                <div className="absolute inset-[-3.26%_-1.25%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgUnion14}
                  />
                </div>
              </div>
              <div
                className="absolute h-[14.294px] left-[117.6px] top-[232.6px] w-[44.119px]"
                data-node-id="348:1569"
                data-name="Union"
              >
                <div className="absolute inset-[-3.43%_-1.11%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgUnion15}
                  />
                </div>
              </div>
              <div
                className="absolute h-[71.513px] left-[561.27px] top-[204.31px] w-[73.713px]"
                data-node-id="348:1571"
                data-name="Union"
              >
                <div className="absolute inset-[-15.42%_-15.01%_-15.43%_-15.05%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgUnion16}
                  />
                </div>
              </div>
              <div
                className="absolute h-[14.293px] left-[572px] top-[234.4px] w-[44.913px]"
                data-node-id="348:1572"
                data-name="Union"
              >
                <div className="absolute inset-[-3.43%_-1.09%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgUnion17}
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            className="col-1 h-[781px] ml-[0.3px] mt-[636.23px] relative row-1 w-[552px]"
            data-node-id="348:1574"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                alt=""
                className="absolute left-0 max-w-none size-full top-0"
                src={imgFrame1597880616}
              />
            </div>
          </div>
          <div
            className="col-1 h-[780.286px] ml-[563.5px] mt-[636.23px] overflow-clip relative row-1 w-[551.202px]"
            data-node-id="348:1575"
          >
            <div
              className="absolute h-[780.286px] left-0 top-0 w-[551.202px]"
              data-node-id="348:1576"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgRectangle6881}
              />
            </div>
            <div
              className="absolute h-[780.405px] left-0 overflow-clip top-0 w-[624.324px]"
              data-node-id="348:1577"
              data-name="Instagram post - 19"
            >
              <div
                className="absolute flex h-[452.158px] items-center justify-center left-[155.06px] top-[113.04px] w-[334.586px]"
                data-node-id="348:1578"
              >
                <div className="flex-none rotate-4">
                  <div
                    className="bg-[#f1f0f5] h-[431.939px] overflow-clip relative shadow-[0px_4.406px_6.829px_0px_rgba(0,0,0,0.43)] w-[305.23px]"
                    data-name="A4 - 3"
                  >
                    <div
                      className="absolute h-[405.044px] left-[20.14px] top-[12.79px] w-[264.703px]"
                      data-node-id="348:1579"
                      data-name="STICKERS"
                    >
                      <div
                        className="absolute contents left-0 top-0"
                        data-node-id="348:1580"
                      >
                        <div
                          className="absolute flex h-[108.038px] items-center justify-center left-0 top-0 w-[115.575px]"
                          data-node-id="348:1581"
                        >
                          <div className="flex-none rotate-[-5.19deg]">
                            <div
                              className="h-[98.754px] relative w-[107.078px]"
                              data-name="SANS SPIRIT"
                            >
                              <div
                                className="absolute h-[87.342px] left-[8.41px] top-0 w-[100.913px]"
                                data-node-id="348:1582"
                              >
                                <div className="absolute inset-[-6.53%_-8.59%_-9.95%_-8.61%]">
                                  <img
                                    alt=""
                                    className="block max-w-none size-full"
                                    src={imgGroup1171275057}
                                  />
                                </div>
                              </div>
                              <div
                                className="absolute h-[87.557px] left-[8.08px] top-[0.32px] w-[100.561px]"
                                data-node-id="348:1588"
                              >
                                <div className="absolute inset-[0_-1.27%_-1.46%_-1.27%]">
                                  <img
                                    alt=""
                                    className="block max-w-none size-full"
                                    src={imgGroup1171275190}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute flex h-[63.252px] items-center justify-center left-[135.45px] top-[11.43px] w-[129.297px]"
                          data-node-id="348:1594"
                        >
                          <div className="flex-none rotate-[0.23deg]">
                            <div
                              className="h-[62.744px] relative w-[129.051px]"
                              data-name="#FIZZ"
                            >
                              <img
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src={imgFizz1}
                              />
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute contents left-[209.8px] top-[102.1px]"
                          data-node-id="348:1597"
                          data-name="BOTTLE"
                        >
                          <div
                            className="absolute h-[75.855px] left-[209.8px] top-[102.1px] w-[48.711px]"
                            data-node-id="348:1598"
                            data-name="Union"
                          >
                            <div className="absolute inset-[-8.31%_-12.94%]">
                              <img
                                alt=""
                                className="block max-w-none size-full"
                                src={imgUnion18}
                              />
                            </div>
                          </div>
                          <div
                            className="absolute h-[75.855px] left-[209.8px] top-[102.1px] w-[48.711px]"
                            data-node-id="348:1602"
                            data-name="Union"
                          >
                            <div className="absolute inset-[-1.79%_-2.79%]">
                              <img
                                alt=""
                                className="block max-w-none size-full"
                                src={imgUnion19}
                              />
                            </div>
                          </div>
                          <div
                            className="absolute contents left-[216.54px] top-[108.47px]"
                            data-node-id="348:1606"
                          >
                            <div
                              className="absolute h-[13.622px] left-[226.21px] top-[108.47px] w-[15.964px]"
                              data-node-id="348:1607"
                              data-name="Union"
                            >
                              <div className="absolute inset-[-1.85%_-1.58%_-1.85%_-1.53%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  height="14.126"
                                  src={imgUnion20}
                                  width="16.461"
                                />
                              </div>
                            </div>
                            <div
                              className="absolute h-[46.217px] left-[216.54px] top-[123.58px] w-[35.304px]"
                              data-node-id="348:1612"
                              data-name="Union"
                            >
                              <div className="absolute inset-[-0.55%_-0.71%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  height="46.721"
                                  src={imgUnion21}
                                  width="35.808"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute h-[35.488px] left-[88.18px] top-[295px] w-[170.516px]"
                          data-node-id="348:1616"
                          data-name="SANS CLUB"
                        >
                          <div className="absolute inset-[-12.83%_-2.67%]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgSansClub}
                            />
                          </div>
                        </div>
                        <div
                          className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[100.317px] items-center justify-center left-[calc(50%+27.05px)] top-[calc(50%-77.65px)] w-[90.442px]"
                          data-node-id="348:1623"
                        >
                          <div className="flex-none rotate-[-8.31deg]">
                            <div className="h-[89.955px] relative w-[78.269px]">
                              <div className="absolute inset-[-2.92%_-5.15%_-3.65%_-4.83%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgGroup1171275192}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute h-[93.799px] left-[175.1px] top-[195.4px] w-[87.75px]"
                          data-node-id="348:1626"
                          data-name="ILOVESPIRIT"
                        >
                          <div className="absolute inset-[-0.21%_-0.23%]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgIlovespirit1}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute contents inset-[29.53%_58.82%_60.28%_25.04%]"
                          data-node-id="348:1639"
                        >
                          <div
                            className="absolute inset-[29.53%_58.82%_60.28%_25.04%]"
                            data-node-id="348:1640"
                            data-name="FIZZ"
                          >
                            <div className="absolute inset-[-7.91%_-7.64%_-7.92%_-7.64%]">
                              <img
                                alt=""
                                className="block max-w-none size-full"
                                src={imgFizz2}
                              />
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute h-[34.891px] left-[7.08px] top-[180.5px] w-[35.925px]"
                          data-node-id="348:1643"
                        >
                          <div className="absolute inset-[-13.34%_-12.99%_-13.34%_-13.02%]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgGroup1171275195}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute h-[34.891px] left-[64.78px] top-[180.5px] w-[35.925px]"
                          data-node-id="348:1646"
                        >
                          <div className="absolute inset-[-13.34%_-12.99%_-13.34%_-13.02%]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgGroup1171275194}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute h-[34.891px] left-[125.1px] top-[180.5px] w-[35.925px]"
                          data-node-id="348:1649"
                        >
                          <div className="absolute inset-[-13.34%_-12.99%_-13.34%_-13.02%]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgGroup1171275193}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute h-[47.913px] left-[7.08px] top-[233.9px] w-[150.92px]"
                          data-node-id="348:1652"
                        >
                          <img
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src={imgFrame157}
                          />
                        </div>
                        <div
                          className="absolute left-[5.85px] size-[38.961px] top-[119.58px]"
                          data-node-id="348:1654"
                          data-name="NON ALCOHOL"
                        >
                          <div className="absolute inset-[-10.89%]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgNonAlcohol}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute contents left-[8.44px] top-[366.3px]"
                          data-node-id="348:1663"
                        >
                          <div
                            className="absolute contents left-[8.44px] top-[366.3px]"
                            data-node-id="348:1664"
                          >
                            <div
                              className="absolute flex h-[31.425px] items-center justify-center left-[8.44px] top-[366.3px] w-[70.145px]"
                              data-node-id="348:1665"
                            >
                              <div className="flex-none rotate-[-0.68deg]">
                                <div className="h-[30.597px] relative w-[69.786px]">
                                  <div className="absolute inset-[-1.98%_0_-2%_0]">
                                    <img
                                      alt=""
                                      className="block max-w-none size-full"
                                      src={imgGroup134}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            className="absolute contents left-[8.44px] top-[366.3px]"
                            data-node-id="348:1672"
                          >
                            <div
                              className="absolute h-[30.597px] left-[8.44px] top-[366.3px] w-[69.786px]"
                              data-node-id="348:1673"
                            >
                              <div className="absolute inset-[-2.13%_-0.94%_-2.14%_-0.94%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgGroup135}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute left-[8.57px] size-[65.874px] top-[293.3px]"
                          data-node-id="348:1680"
                        >
                          <img
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src={imgFrame158}
                          />
                        </div>
                        <div
                          className="-translate-x-1/2 -translate-y-1/2 absolute h-[54.571px] left-[calc(50%-6.55px)] top-[calc(50%+171.37px)] w-[47.482px]"
                          data-node-id="348:1683"
                        >
                          <div className="absolute inset-[-2.92%_-5.15%_-3.65%_-4.83%]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgGroup1171275200}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute h-[55.03px] left-[170.1px] top-[350px] w-[87.64px]"
                          data-node-id="348:1686"
                          data-name="SJT"
                        >
                          <div
                            className="-translate-x-1/2 -translate-y-1/2 absolute border-[#6febeb] border-[3.738px] border-solid h-[55.03px] left-1/2 overflow-clip rounded-[3.853px] top-1/2 w-[87.64px]"
                            data-node-id="348:1687"
                            data-name="LOYALTY CARD - BACK"
                          >
                            <div
                              className="absolute contents left-[-28.37px] top-[-2.98px]"
                              data-node-id="348:1688"
                              data-name="Mask group"
                            >
                              <div
                                className="absolute contents left-[-28.37px] top-[-2.98px]"
                                data-node-id="348:1689"
                              >
                                <div
                                  className="absolute bg-[#f1f0f5] h-[78.715px] left-[-28.37px] top-[-2.83px] w-[148.432px]"
                                  data-node-id="348:1690"
                                />
                                <div
                                  className="absolute bg-[#f9ff58] h-[10.778px] left-[-21.27px] top-[-2.98px] w-[134.438px]"
                                  data-node-id="348:1691"
                                />
                              </div>
                            </div>
                            <p
                              className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] leading-[0.72] left-[43.82px] not-italic text-[#6febeb] text-[11.113px] text-center top-[21.63px] tracking-[0.3334px] uppercase w-[64.099px]"
                              data-node-id="348:1692"
                            >
                              reyna ng gma station
                            </p>
                            <p
                              className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] leading-[0.72] left-[43.82px] not-italic text-[#6febeb] text-[3.304px] text-center top-[48.5px] tracking-[0.0991px] uppercase w-[29.497px]"
                              data-node-id="348:1693"
                            >
                              54NSP1R1T700034024
                            </p>
                            <div
                              className="absolute h-[3.12px] left-[33.47px] top-[2.69px] w-[50.197px]"
                              data-node-id="348:1694"
                              data-name="For use exclusively in interweave"
                            >
                              <img
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src={imgForUseExclusivelyInInterweave}
                              />
                            </div>
                            <div
                              className="absolute flex h-[3.143px] items-center justify-center left-[63.96px] top-[2.55px] w-[3.237px]"
                              data-node-id="348:1695"
                            >
                              <div className="flex-none rotate-[0.94deg]">
                                <div
                                  className="h-[3.091px] relative w-[3.187px]"
                                  data-name="Union"
                                >
                                  <img
                                    alt=""
                                    className="absolute block inset-0 max-w-none size-full"
                                    src={imgUnion22}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            className="-translate-x-1/2 -translate-y-1/2 absolute border-[#303030] border-[1.289px] border-solid h-[55.03px] left-1/2 overflow-clip rounded-[3.853px] top-1/2 w-[87.64px]"
                            data-node-id="348:1696"
                            data-name="sjt"
                          >
                            <div
                              className="absolute contents left-[-28.37px] top-[-2.98px]"
                              data-node-id="348:1697"
                              data-name="Mask group"
                            >
                              <div
                                className="absolute contents left-[-28.37px] top-[-2.98px]"
                                data-node-id="348:1698"
                              >
                                <div
                                  className="absolute bg-[#f1f0f5] h-[78.715px] left-[-28.37px] top-[-2.83px] w-[148.432px]"
                                  data-node-id="348:1699"
                                />
                                <div
                                  className="absolute bg-[#f9ff58] h-[10.778px] left-[-21.27px] top-[-2.98px] w-[134.438px]"
                                  data-node-id="348:1700"
                                />
                              </div>
                            </div>
                            <p
                              className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] leading-[0.72] left-[43.82px] not-italic text-[#ff0081] text-[11.113px] text-center top-[21.63px] tracking-[0.3334px] uppercase w-[64.099px]"
                              data-node-id="348:1701"
                            >
                              reyna ng gma station
                            </p>
                            <p
                              className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] leading-[0.72] left-[43.82px] not-italic text-[#ff0081] text-[3.304px] text-center top-[48.5px] tracking-[0.0991px] uppercase w-[29.497px]"
                              data-node-id="348:1702"
                            >
                              54NSP1R1T703091326
                            </p>
                            <div
                              className="absolute h-[3.12px] left-[33.47px] top-[2.69px] w-[50.197px]"
                              data-node-id="348:1703"
                              data-name="For use exclusively in interweave"
                            >
                              <img
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src={imgForUseExclusivelyInInterweave1}
                              />
                            </div>
                            <div
                              className="absolute flex h-[3.143px] items-center justify-center left-[63.96px] top-[2.55px] w-[3.237px]"
                              data-node-id="348:1704"
                            >
                              <div className="flex-none rotate-[0.94deg]">
                                <div
                                  className="h-[3.091px] relative w-[3.187px]"
                                  data-name="Union"
                                >
                                  <img
                                    alt=""
                                    className="absolute block inset-0 max-w-none size-full"
                                    src={imgUnion23}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute h-[29.227px] left-[643.3px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1705"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup19}
                />
              </div>
              <div
                className="absolute h-[29.227px] left-[731px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1707"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup21}
                />
              </div>
              <div
                className="absolute h-[29.227px] left-[818.8px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1709"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup19}
                />
              </div>
              <div
                className="absolute h-[29.227px] left-[906.6px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1711"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup25}
                />
              </div>
              <div
                className="absolute h-[29.227px] left-[994.3px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1713"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup27}
                />
              </div>
              <div
                className="absolute h-[29.227px] left-[1082.1px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1715"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup25}
                />
              </div>
              <div
                className="absolute h-[29.227px] left-[1169.9px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1717"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup31}
                />
              </div>
              <div
                className="absolute h-[29.227px] left-[1257.6px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1719"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup21}
                />
              </div>
              <div
                className="absolute h-[29.227px] left-[1345.4px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1721"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup31}
                />
              </div>
              <div
                className="absolute h-[29.227px] left-[1433.2px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1723"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup37}
                />
              </div>
              <div
                className="absolute h-[29.227px] left-[1520.9px] top-[17.75px] w-[30.116px]"
                data-node-id="348:1725"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup31}
                />
              </div>
              <div
                className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[220.312px] items-center justify-center left-[calc(50%-43.76px)] top-[calc(50%+162.79px)] w-[331.053px]"
                data-node-id="348:1727"
              >
                <div className="flex-none rotate-[3.69deg]">
                  <div
                    className="drop-shadow-[0px_3.74px_2.899px_rgba(0,0,0,0.43)] h-[200.189px] overflow-clip relative rounded-[14.017px] w-[318.819px]"
                    data-name="LOYALTY CARD - BACK"
                  >
                    <div
                      className="absolute contents left-[398.5px] top-[-412.54px]"
                      data-node-id="348:1728"
                      data-name="Mask group"
                    >
                      <div
                        className="absolute contents left-[-59.64px] top-[-272.87px]"
                        data-node-id="348:1732"
                      >
                        <div
                          className="absolute bg-[#f1f0f5] h-[238.015px] left-[-59.64px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[481.646px_-367.891px] mask-size-[403.467px_432.93px] top-[-12.92px] w-[448.82px]"
                          data-node-id="348:1733"
                          style={{ maskImage: `url("${imgRectangle192}")` }}
                        />
                        <div
                          className="absolute flex h-[247.032px] items-center justify-center left-[198.3px] top-[-272.87px] w-[335.14px]"
                          data-node-id="348:1734"
                        >
                          <div className="-scale-y-100 flex-none">
                            <div
                              className="h-[247.032px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[208.076px_-125.094px] mask-size-[403.467px_432.93px] relative w-[335.14px]"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                            >
                              <div className="absolute inset-[-2.95%_-0.5%_-2.1%_-1.52%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgGroup1171275148}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute h-[48.373px] left-[-22.54px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[435.077px_-411.656px] mask-size-[403.467px_432.93px] top-[28.54px] w-[393.852px]"
                          data-node-id="348:1737"
                          style={{ maskImage: `url("${imgRectangle192}")` }}
                        >
                          <div className="absolute inset-[-5.6%_-1.51%_-15.06%_0]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgGroup1171275149}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute h-[124.405px] left-[-34.9px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[450.256px_-379.047px] mask-size-[403.467px_432.93px] top-[-3.34px] w-[373.891px]"
                          data-node-id="348:1740"
                          style={{ maskImage: `url("${imgRectangle192}")` }}
                        >
                          <div className="absolute inset-[0_0_-5.85%_0]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgGroup1171275150}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute h-[100.718px] left-[-38.48px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[455.535px_-428.883px] mask-size-[403.467px_432.93px] top-[46.83px] w-[485.238px]"
                          data-node-id="348:1743"
                          style={{ maskImage: `url("${imgRectangle192}")` }}
                        >
                          <div className="absolute inset-[-7.23%_0]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgGroup1171275151}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute h-[92.485px] left-[-16.27px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[432.761px_-429.063px] mask-size-[403.467px_432.93px] top-[45.58px] w-[352.133px]"
                          data-node-id="348:1746"
                          style={{ maskImage: `url("${imgRectangle192}")` }}
                        >
                          <div className="absolute inset-[-7.88%_0]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgGroup1171275152}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute h-[45.934px] left-[57.72px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[356.402px_-441.242px] mask-size-[403.467px_432.93px] top-[53.01px] w-[203.262px]"
                          data-node-id="348:1749"
                          style={{ maskImage: `url("${imgRectangle192}")` }}
                        >
                          <div className="absolute inset-[-3.17%_-2.27%_-4.44%_-2.28%]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgGroup1171275143}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute contents left-[170.7px] top-[9.35px]"
                          data-node-id="348:1762"
                        >
                          <div
                            className="absolute contents left-[170.7px] top-[9.35px]"
                            data-node-id="348:1763"
                          >
                            <div
                              className="absolute h-[5.284px] left-[272.3px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[138.331px_-434.652px] mask-size-[403.467px_432.93px] top-[32.55px] w-[31.532px]"
                              data-node-id="348:1764"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                            >
                              <div className="absolute inset-[-10.41%_-1.74%_-10.45%_-1.74%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgGroup1171275141}
                                />
                              </div>
                            </div>
                            <div
                              className="absolute h-[26.752px] left-[170.7px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[239.608px_-404.953px] mask-size-[403.467px_432.93px] top-[9.35px] w-[135.511px]"
                              data-node-id="348:1770"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                            >
                              <div className="absolute inset-[0_-0.49%_-0.14%_-0.49%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgGroup1171275139}
                                />
                              </div>
                            </div>
                          </div>
                          <div
                            className="absolute contents left-[170.7px] top-[9.35px]"
                            data-node-id="348:1776"
                          >
                            <div
                              className="absolute h-[5.284px] left-[272.3px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[138.331px_-434.652px] mask-size-[403.467px_432.93px] top-[32.55px] w-[31.532px]"
                              data-node-id="348:1777"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                            >
                              <div className="absolute inset-[-7.8%_-1.3%_-7.84%_-1.31%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgGroup1171275142}
                                />
                              </div>
                            </div>
                            <div
                              className="absolute h-[26.752px] left-[170.7px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[239.608px_-404.953px] mask-size-[403.467px_432.93px] top-[9.35px] w-[135.511px]"
                              data-node-id="348:1783"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                            >
                              <div className="absolute inset-[0_-0.49%_-0.14%_-0.49%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgGroup1171275140}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute flex h-[39.26px] items-center justify-center left-[37.25px] top-[95.2px] w-[48.723px]"
                          data-node-id="348:1789"
                        >
                          <div className="flex-none rotate-[-37.28deg]">
                            <div
                              className="h-[6.481px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[378.787px_-484.913px] mask-size-[403.467px_432.93px] relative w-[56.301px]"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                              data-name="Union"
                            >
                              <div className="absolute inset-[-39.81%_-4.58%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgUnion24}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute flex h-[32.84px] items-center justify-center left-[85.09px] top-[98.94px] w-[40.775px]"
                          data-node-id="348:1791"
                        >
                          <div className="flex-none rotate-[-37.28deg]">
                            <div
                              className="h-[5.38px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[330.93px_-491.261px] mask-size-[403.467px_432.93px] relative w-[47.149px]"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                              data-name="Union"
                            >
                              <div className="absolute inset-[-47.96%_-5.47%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgUnion25}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute flex h-[35.364px] items-center justify-center left-[126.8px] top-[102.35px] w-[42.196px]"
                          data-node-id="348:1793"
                        >
                          <div className="flex-none rotate-[-37.28deg]">
                            <div
                              className="h-[9.691px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[289.467px_-497.272px] mask-size-[403.467px_432.93px] relative w-[45.653px]"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                              data-name="Union"
                            >
                              <div className="absolute inset-[-26.62%_-5.65%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgUnion26}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute flex h-[28.636px] items-center justify-center left-[173.2px] top-[100.66px] w-[34.747px]"
                          data-node-id="348:1795"
                        >
                          <div className="flex-none rotate-[-37.28deg]">
                            <div
                              className="h-[6.53px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[242.783px_-498.22px] mask-size-[403.467px_432.93px] relative w-[38.699px]"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                              data-name="Union"
                            >
                              <div className="absolute inset-[-39.51%_-6.67%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgUnion27}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute flex h-[38.355px] items-center justify-center left-[203.7px] top-[95.87px] w-[47.389px]"
                          data-node-id="348:1797"
                        >
                          <div className="flex-none rotate-[-37.28deg]">
                            <div
                              className="h-[6.813px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[212.65px_-496.203px] mask-size-[403.467px_432.93px] relative w-[54.371px]"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                              data-name="Union"
                            >
                              <div className="absolute inset-[-37.87%_-4.75%]">
                                <img
                                  alt=""
                                  className="block max-w-none size-full"
                                  src={imgUnion28}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="absolute h-[5.25px] left-[250.4px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[170.116px_-587.07px] mask-size-[403.467px_432.93px] top-[186.7px] w-[53.352px]"
                          data-node-id="348:1799"
                          style={{ maskImage: `url("${imgRectangle192}")` }}
                          data-name="Union"
                        >
                          <div className="absolute inset-[-2.03%_-0.2%]">
                            <img
                              alt=""
                              className="block max-w-none size-full"
                              src={imgUnion29}
                            />
                          </div>
                        </div>
                        <div
                          className="absolute flex h-[22.537px] items-center justify-center left-[-3.02px] top-[154.46px] w-[322.117px]"
                          data-node-id="348:1801"
                        >
                          <div className="flex-none rotate-180">
                            <div
                              className="bg-[#303030] h-[22.537px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[422.044px_-538.575px] mask-size-[403.467px_432.93px] relative w-[322.117px]"
                              style={{ maskImage: `url("${imgRectangle192}")` }}
                            />
                          </div>
                        </div>
                        <p
                          className="[word-break:break-word] absolute font-['Inter:Regular'] font-medium leading-[0.84] left-[14.57px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[405.388px_-569.086px] mask-size-[403.467px_432.93px] not-italic text-[#303030] text-[8.858px] top-[183.9px] tracking-[-0.1772px] w-[289.136px]"
                          data-node-id="348:1802"
                          style={{ maskImage: `url("${imgRectangle192}")` }}
                        >{`<<<<<<<<<<<<<`}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute flex h-[218.301px] items-center justify-center left-[46.02px] top-[323.12px] w-[328.294px]"
                data-node-id="348:1807"
              >
                <div className="flex-none rotate-[-2.78deg]">
                  <div
                    className="drop-shadow-[0px_3.74px_2.899px_rgba(0,0,0,0.43)] h-[203.076px] overflow-clip relative rounded-[14.017px] w-[318.819px]"
                    data-name="LOYALTY CARD - FRONT"
                  >
                    <div
                      className="absolute contents left-[-26.11px] top-[10.84px]"
                      data-node-id="348:1811"
                    >
                      <div
                        className="absolute bg-[#f1f0f5] h-[144.568px] left-[-26.11px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-47.723px_-32.083px] mask-size-[402.377px_428.035px] top-[34.91px] w-[354.824px]"
                        data-node-id="348:1812"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                      />
                      <div
                        className="absolute h-[135.231px] left-[-15.11px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-57.545px_-2.522px] mask-size-[402.377px_428.035px] top-[10.84px] w-[457.553px]"
                        data-node-id="348:1813"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                      >
                        <div className="absolute inset-[-9.7%_-1.57%_-8.11%_0]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            src={imgGroup136}
                          />
                        </div>
                      </div>
                      <div
                        className="absolute contents left-[13.73px] top-[42.85px]"
                        data-node-id="348:1821"
                      >
                        <div
                          className="absolute bg-[#f1f0f5] border-[#303030] border-[0.571px] border-solid left-[13.73px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-87.902px_-50.481px] mask-size-[402.377px_428.035px] size-[99.219px] top-[42.85px]"
                          data-node-id="348:1822"
                          style={{ maskImage: `url("${imgRectangle189}")` }}
                        />
                        <div
                          className="absolute bg-[#d9d9d9] left-[17.58px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-91.936px_-54.514px] mask-size-[402.377px_428.035px] size-[91.523px] top-[46.7px]"
                          data-node-id="348:1823"
                          style={{ maskImage: `url("${imgRectangle189}")` }}
                        />
                      </div>
                      <div
                        className="absolute contents left-[14.02px] top-[31.06px]"
                        data-node-id="348:1824"
                      >
                        <div
                          className="absolute bg-[#f9ff58] border-[#303030] border-[0.55px] border-dashed h-[41.227px] left-[14.02px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-87.619px_-40.407px] mask-size-[402.377px_428.035px] top-[31.06px] w-[63.764px]"
                          data-node-id="348:1825"
                          style={{ maskImage: `url("${imgRectangle189}")` }}
                        />
                        <div
                          className="absolute bg-[#f9ff58] border-[#303030] border-[0.55px] border-dashed h-[41.227px] left-[77.78px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-151.305px_-37.317px] mask-size-[402.377px_428.035px] top-[31.06px] w-[63.764px]"
                          data-node-id="348:1826"
                          style={{ maskImage: `url("${imgRectangle189}")` }}
                        />
                        <div
                          className="absolute bg-[#f9ff58] border-[#303030] border-[0.55px] border-dashed h-[41.227px] left-[141.52px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-214.969px_-34.224px] mask-size-[402.377px_428.035px] top-[31.06px] w-[63.764px]"
                          data-node-id="348:1827"
                          style={{ maskImage: `url("${imgRectangle189}")` }}
                        />
                        <div
                          className="absolute bg-[#f9ff58] border-[#303030] border-[0.55px] border-dashed h-[41.227px] left-[205.32px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-278.693px_-31.13px] mask-size-[402.377px_428.035px] top-[31.06px] w-[63.764px]"
                          data-node-id="348:1828"
                          style={{ maskImage: `url("${imgRectangle189}")` }}
                        />
                        <div
                          className="absolute bg-[#f9ff58] border-[#303030] border-[0.55px] border-dashed h-[41.227px] left-[269.12px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-342.418px_-28.036px] mask-size-[402.377px_428.035px] top-[31.06px] w-[63.764px]"
                          data-node-id="348:1829"
                          style={{ maskImage: `url("${imgRectangle189}")` }}
                        />
                      </div>
                      <div
                        className="absolute h-[37.737px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-79.963px_-166.935px] mask-size-[402.377px_428.035px] top-[161.9px] w-[163.532px]"
                        data-node-id="348:1830"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                        data-name="Union"
                      >
                        <div className="absolute inset-[-0.25%_0]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            src={imgUnion30}
                          />
                        </div>
                      </div>
                      <div
                        className="absolute h-[4.998px] left-[133.8px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-210.59px_-104.128px] mask-size-[402.377px_428.035px] top-[99.72px] w-[44.16px]"
                        data-node-id="348:1834"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                        data-name="Union"
                      >
                        <div className="absolute inset-[-2.13%_-0.24%]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            src={imgUnion31}
                          />
                        </div>
                      </div>
                      <div
                        className="absolute h-[5.5px] left-[14.02px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-92.82px_-149.058px] mask-size-[402.377px_428.035px] top-[138.3px] w-[32.153px]"
                        data-node-id="348:1836"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                        data-name="Union"
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={imgUnion32}
                        />
                      </div>
                      <div
                        className="absolute h-[49.343px] left-[14.57px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-93.754px_-150.351px] mask-size-[402.377px_428.035px] top-[146.2px] w-[167.517px]"
                        data-node-id="348:1843"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                      >
                        <div className="absolute inset-[-0.13%_-0.59%_-1.52%_-0.6%]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            src={imgGroup1171275153}
                          />
                        </div>
                      </div>
                      <div
                        className="absolute h-[22.952px] left-[20.06px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-100.354px_-180.045px] mask-size-[402.377px_428.035px] top-[169.2px] w-[23.564px]"
                        data-node-id="348:1851"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={imgGroup1171275169}
                        />
                      </div>
                      <div
                        className="absolute h-[22.646px] left-[20.06px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-100.354px_-180.041px] mask-size-[402.377px_428.035px] top-[169.2px] w-[23.564px]"
                        data-node-id="348:1855"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={imgGroup1171275168}
                        />
                      </div>
                      <div
                        className="absolute h-[22.952px] left-[83.83px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-164.066px_-177.334px] mask-size-[402.377px_428.035px] top-[169.6px] w-[23.87px]"
                        data-node-id="348:1859"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={imgGroup1171275167}
                        />
                      </div>
                      <div
                        className="absolute h-[23.258px] left-[147.6px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-227.742px_-173.857px] mask-size-[402.377px_428.035px] top-[169.2px] w-[23.564px]"
                        data-node-id="348:1863"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={imgGroup1171275166}
                        />
                      </div>
                      <div
                        className="absolute h-[23.258px] left-[211.4px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-291.453px_-170.463px] mask-size-[402.377px_428.035px] top-[168.9px] w-[23.564px]"
                        data-node-id="348:1867"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={imgGroup1171275165}
                        />
                      </div>
                      <div
                        className="absolute h-[15.701px] left-[275.1px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-355.078px_-166.461px] mask-size-[402.377px_428.035px] top-[168.9px] w-[42.37px]"
                        data-node-id="348:1871"
                        style={{ maskImage: `url("${imgRectangle189}")` }}
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={imgGroup1171275090}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="col-1 h-[469px] ml-0 mt-[2062px] overflow-clip relative row-1 w-[1115px]"
            data-node-id="348:1887"
          >
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              <img
                alt=""
                className="absolute max-w-none object-bottom size-full"
                src={imgFrame1597880619}
              />
              <img
                alt=""
                className="absolute max-w-none object-bottom size-full"
                src={imgFrame1597880620}
              />
            </div>
            <div
              className="absolute h-[648.212px] left-0 top-[-89px] w-[1114.62px]"
              data-node-id="348:1888"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="648.212"
                src={imgRectangle6883}
                width="1114.62"
              />
            </div>
            <div
              className="absolute h-[143.975px] left-[204px] top-[163px] w-[706.137px]"
              data-node-id="348:1889"
            >
              <div className="absolute inset-[-13.79%_-3.46%_-20.14%_-3.46%]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgGroup1171275253}
                />
              </div>
            </div>
          </div>
          <div
            className="col-1 h-[627px] ml-[0.23px] mt-[2540px] relative row-1 w-[552px]"
            data-node-id="348:1895"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                alt=""
                className="absolute left-0 max-w-none size-full top-0"
                src={imgFrame1597880621}
              />
            </div>
          </div>
          <div
            className="col-1 h-[627.349px] ml-[563.54px] mt-[2540px] overflow-clip relative row-1 w-[551.306px]"
            data-node-id="348:1896"
          >
            <div
              className="absolute h-[627.349px] left-0 top-0 w-[551.306px]"
              data-node-id="348:1897"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgRectangle6884}
              />
            </div>
            <div
              className="absolute h-[689.133px] left-0 overflow-clip top-[-1.38px] w-[551.306px]"
              data-node-id="348:1898"
              data-name="Instagram post - 17"
            >
              <div aria-hidden className="absolute inset-0 pointer-events-none">
                <div className="absolute bg-[#ff0081] inset-0" />
                <img
                  alt=""
                  className="absolute max-w-none object-bottom size-full"
                  src={imgInstagramPost17}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[568px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1899"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup20}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[645.5px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1901"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup22}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[723px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1903"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup23}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[800.5px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1905"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup20}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[878px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1907"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup22}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[955.5px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1909"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup29}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[1033px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1911"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup32}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[1110.5px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1913"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup33}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[1188px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1915"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup35}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[1265.5px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1917"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup32}
                />
              </div>
              <div
                className="absolute h-[25.809px] left-[1343px] top-[15.67px] w-[26.593px]"
                data-node-id="348:1919"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgGroup39}
                />
              </div>
              <div
                className="absolute h-[453.014px] left-[89.05px] top-[100.98px] w-[372.855px]"
                data-node-id="348:1921"
                data-name="Union"
              >
                <div className="absolute inset-[-0.48%_-0.58%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    height="457.376"
                    src={imgUnion33}
                    width="377.217"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="project-section bg-[#efefef] content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full"
        id="project-chune"
        data-node-id="348:1923"
        data-name="PAANO KA MAMAMATAY"
      >
        <div
          className="bg-[#efefef] content-stretch flex flex-col h-[1070px] items-start justify-center overflow-clip px-[145px] py-[204px] shrink-0 sticky top-0 w-[806px]"
          data-node-id="348:1924"
          data-name="Spine"
        >
          <div
            className="content-stretch flex flex-col gap-[40px] items-center relative shrink-0 w-full"
            data-node-id="I348:1924;311:3851"
          >
            <div
              className="content-stretch flex flex-col gap-[67px] items-start relative shrink-0 w-full"
              data-node-id="I348:1924;311:3850"
              data-name="Hero Section"
            >
              <p
                className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['SF_Pro:Regular'] font-semibold leading-[66px] not-italic relative shrink-0 text-[#343434] text-[64px] w-[440px]"
                data-node-id="I348:1924;310:1090"
              >
                CHUNE
              </p>
              <div
                className="content-stretch flex gap-[16px] items-center relative shrink-0"
                data-node-id="I348:1924;310:1091"
                data-name="Project Description"
              >
                <div
                  className="h-[48px] relative shrink-0 w-0"
                  data-node-id="I348:1924;311:3848"
                >
                  <div className="absolute inset-[0_-2.5px]">
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src={imgChuneAccent}
                    />
                  </div>
                </div>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['SF_Pro:Regular'] font-bold leading-[34px] not-italic relative shrink-0 text-[#343434] text-[24px] tracking-[0.036px] w-[420.887px]"
                  data-node-id="I348:1924;310:1092"
                >
                  A social music app turning playlist curation into
                  self-expression.
                </p>
              </div>
            </div>
            <div
              className="h-0 relative shrink-0 w-[516px]"
              data-node-id="I348:1924;311:3898"
            >
              <div className="absolute inset-[-1px_0]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgVector81}
                />
              </div>
            </div>
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[60px] items-start not-italic relative shrink-0 text-[20px] tracking-[0.03px] w-full"
              data-node-id="I348:1924;311:3849"
              data-name="Spine Section"
            >
              <div
                className="content-stretch flex gap-[90px] items-start leading-[34px] relative shrink-0 w-full"
                data-node-id="I348:1924;310:1095"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1924;310:1096"
                >
                  Brief
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex-[1_0_0] font-['SF_Pro:Regular'] font-medium min-w-px relative text-[#343434]"
                  data-node-id="I348:1924;310:1097"
                >
                  Create a playlist-sharing app that makes music discovery more
                  personal.
                </p>
              </div>
              <div
                className="content-stretch flex gap-[70px] items-start leading-[34px] relative shrink-0 w-full"
                data-node-id="I348:1924;310:1105"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1924;310:1106"
                >
                  Insight
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex-[1_0_0] font-['SF_Pro:Regular'] font-medium min-w-px relative text-[#343434]"
                  data-node-id="I348:1924;310:1107"
                >
                  We express who we are through what we choose to share, and
                  music is no exception.
                </p>
              </div>
              <div
                className="content-stretch flex gap-[92px] items-start relative shrink-0 w-full"
                data-node-id="I348:1924;311:1108"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold leading-[34px] relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1924;311:1109"
                >
                  Shift
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-bold leading-[0] relative shrink-0 text-[#343434] w-[385px]"
                  data-node-id="I348:1924;311:1110"
                >
                  <span className="leading-[34px]">{`Curate Who You Are: `}</span>
                  <span className="font-['SF_Pro:Regular'] font-medium leading-[34px]">
                    Turning the act of choosing and sharing songs into a way of
                    expressing yourself through music.
                  </span>
                </p>
              </div>
            </div>
            <div
              className="h-0 relative shrink-0 w-[516px]"
              data-node-id="I348:1924;311:3900"
            >
              <div className="absolute inset-[-1px_0]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgVector81}
                />
              </div>
            </div>
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[31px] h-[74px] items-center justify-center not-italic relative shrink-0 w-[516px]"
              data-node-id="I348:1924;311:3901"
              data-name="Credits Section"
            >
              <div
                className="content-stretch flex h-[11px] items-start justify-between leading-[34px] relative shrink-0 text-[16px] tracking-[0.024px] w-full"
                data-node-id="I348:1924;311:3902"
                data-name="Brief"
              >
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-medium relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1924;311:3903"
                >
                  2026
                </p>
                <p
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-bold relative shrink-0 text-[#343434] text-right w-[385px]"
                  data-node-id="I348:1924;311:3904"
                >
                  Art Direction, Product Design
                </p>
              </div>
              <div
                className="content-stretch flex items-start justify-between leading-[0] relative shrink-0 text-[14px] tracking-[0.21px] w-[516px]"
                data-node-id="I348:1924;312:3915"
                data-name="Brief"
              >
                <div
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-semibold relative shrink-0 text-[#3d3a37] whitespace-nowrap"
                  data-node-id="I348:1924;312:3916"
                >
                  <p className="leading-[20px] mb-0">Illustration</p>
                  <p className="leading-[20px]">Graphic Design</p>
                </div>
                <div
                  className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['SF_Pro:Regular'] font-medium relative shrink-0 text-[#343434] text-right w-[306px]"
                  data-node-id="I348:1924;312:3917"
                >
                  <p className="leading-[20px] mb-0">
                    Yamika Montemayor, Trisha De Ocampo
                  </p>
                  <p className="leading-[20px]">Jotham Bunda</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="h-[2249px] relative shrink-0 w-[1114px]"
          data-node-id="348:1925"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              alt=""
              className="absolute left-0 max-w-none size-full top-0"
              src={imgGroup1171275351}
            />
          </div>
        </div>
      </div>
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
