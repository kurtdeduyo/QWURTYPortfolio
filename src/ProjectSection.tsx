import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react"

export type ProjectMedia = {
  src: string
  alt: string
  width?: number
  height?: number
}

export type ProjectSectionProps = {
  caretColor?: string
  id: string
  title: string
  subtitle: string
  brief?: string
  insight?: string
  shiftLead?: string
  shiftBody?: string
  year?: string
  role: string
  credits?: ReadonlyArray<{ label: string; names: string }>
  images: readonly ProjectMedia[]
  prioritizeCover?: boolean
  visualLeft?: boolean
}

export function ProjectTitle({
  title,
  animate = true,
  heading: Heading = "h2",
  className,
}: {
  title: string
  animate?: boolean
  heading?: "h1" | "h2"
  className?: string
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const characters = useMemo(() => Array.from(title), [title])
  // -1 waits offscreen; null shows the finished title without a caret.
  const [typedLength, setTypedLength] = useState<number | null>(null)

  useEffect(() => {
    const heading = headingRef.current
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!animate || !heading || !("IntersectionObserver" in window)) {
      return
    }

    let hasPlayed = false
    let timer: number | undefined
    const stopTyping = () => {
      window.clearTimeout(timer)
      timer = undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (preference.matches) return
        const { intersectionRatio } = entries[entries.length - 1]
        if (intersectionRatio < 0.15) {
          stopTyping()
          hasPlayed = false
          setTypedLength(-1)
          return
        }
        if (intersectionRatio < 0.65 || hasPlayed) return

        hasPlayed = true
        let typed = 0
        const typeNext = () => {
          typed += 1
          setTypedLength(typed)
          if (typed === characters.length) {
            timer = window.setTimeout(() => setTypedLength(null), 550)
          } else {
            const delay =
              characters[typed] === " " ? 110 : 48 + ((typed * 17) % 27)
            timer = window.setTimeout(typeNext, delay)
          }
        }
        setTypedLength(0)
        timer = window.setTimeout(typeNext, 160)
      },
      { threshold: [0.15, 0.65] },
    )

    const handlePreference = () => {
      observer.disconnect()
      stopTyping()
      hasPlayed = false
      setTypedLength(preference.matches ? null : -1)
      if (!preference.matches) observer.observe(heading)
    }
    handlePreference()
    preference.addEventListener("change", handlePreference)

    return () => {
      observer.disconnect()
      stopTyping()
      preference.removeEventListener("change", handlePreference)
    }
  }, [animate, characters])

  if (!animate) return <Heading className={className}>{title}</Heading>

  const caretIndex =
    typedLength === null || typedLength < 0 ? -1 : Math.max(0, typedLength - 1)

  return (
    <Heading ref={headingRef} className={className} aria-label={title}>
      <span aria-hidden>
        {characters.map((character, index) => (
          <span
            key={index}
            className={
              typedLength !== null && index >= typedLength ? "invisible" : undefined
            }
            data-caret={
              index === caretIndex ? (typedLength === 0 ? "before" : "after") : undefined
            }
          >
            {character}
          </span>
        ))}
      </span>
    </Heading>
  )
}

export default function ProjectSection({
  caretColor,
  id,
  title,
  subtitle,
  brief,
  insight,
  shiftLead,
  shiftBody,
  year,
  role,
  credits = [],
  images,
  prioritizeCover = false,
  visualLeft = false,
}: ProjectSectionProps) {
  return (
    <section
      className={`project-section ${visualLeft ? "is-visual-left" : ""}`}
      id={id}
      style={caretColor ? ({ "--project-caret-color": caretColor } as CSSProperties) : undefined}
    >
      <div className="project-spine" data-name="Spine">
        <div className="project-spine-content">
          <div data-name="Hero Section">
            <ProjectTitle title={title} />
            <p className="project-subtitle">{subtitle}</p>
          </div>
          {(brief || insight || shiftLead || shiftBody) && (
            <>
              <div className="project-rule" />
              <div className="project-details" data-name="Spine Section">
                {brief && (
                  <div>
                    <strong>Brief</strong>
                    <p>{brief}</p>
                  </div>
                )}
                {insight && (
                  <div>
                    <strong>Insight</strong>
                    <p>{insight}</p>
                  </div>
                )}
                {(shiftLead || shiftBody) && (
                  <div>
                    <strong>Shift</strong>
                    <p>
                      <b>{shiftLead}</b> {shiftBody}
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
          <div className="project-credit-block" data-name="Credits Section">
            <p className="project-meta">
              {year && <time dateTime={year}>{year}</time>}
              <strong className="ms-auto">{role}</strong>
            </p>
            {credits.length > 0 && (
              <ul className="project-credits" role="list">
                {credits.map(({ label, names }) => (
                  <li key={label}>
                    <strong>{label}</strong>
                    <span>{names}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <figure className="project-visual">
        {images.map(({ src, alt, width, height }, index) => (
          <img
            key={src}
            alt={alt}
            width={width}
            height={height}
            loading={prioritizeCover && index === 0 ? "eager" : "lazy"}
            src={src}
          />
        ))}
      </figure>
    </section>
  )
}
