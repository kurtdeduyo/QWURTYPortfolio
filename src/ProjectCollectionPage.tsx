import { useEffect, useRef } from "react"
import { Link, NavLink } from "react-router"
import {
  PROJECT_COLLECTIONS,
  type ProjectCollection,
} from "./projectCollections"

export default function ProjectCollectionPage({
  collection,
}: {
  collection: ProjectCollection
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${collection.title} — Kurt Deduyo`
    headingRef.current?.focus({ preventScroll: true })
    return () => {
      document.title = previousTitle
    }
  }, [collection.title])

  return (
    <div className="collection-page">
      <header className="collection-header">
        <Link className="collection-return" to="/">
          <span aria-hidden>←</span> Back to keyboard
        </Link>
        <span>Kurt Deduyo</span>
      </header>

      <main className="collection-main">
        <div className="collection-hero">
          <div className="collection-intro">
            <p className="collection-kicker">Work archive / 0{collection.key}</p>
            <h1 ref={headingRef} tabIndex={-1}>
              {collection.title}
            </h1>
            <p className="collection-description">{collection.description}</p>
          </div>
          <div aria-hidden className="collection-mat">
            <div className="collection-keycap">{collection.key}</div>
          </div>
        </div>

        <nav aria-label="Project categories" className="collection-nav">
          {Object.values(PROJECT_COLLECTIONS).map(({ key, path, title }) => (
            <NavLink key={key} to={path} end>
              <span aria-hidden>0{key}</span>
              {title}
            </NavLink>
          ))}
        </nav>

        <section
          className="collection-work"
          aria-labelledby="collection-work-title"
        >
          <h2 id="collection-work-title">Projects</h2>
          <div className="collection-empty">
            <p>No additional projects have been added here yet.</p>
            <Link to="/#works">
              View featured work <span aria-hidden>↗</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
