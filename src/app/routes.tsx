import { createBrowserRouter, Link, Outlet, redirect, ScrollRestoration } from "react-router"
import Portfolio from "../App"
import ProjectCollectionPage from "../ProjectCollectionPage"
import { ProjectTitle } from "../ProjectSection"
import { PROJECT_COLLECTIONS, PROJECTS_PATH, projectCollectionPath } from "../projectCollections"

function PortfolioLayout() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}

function NotFound() {
  return (
    <main className="project-section project-category-empty">
      <div className="project-spine" data-name="Spine">
        <div className="project-spine-content">
          <ProjectTitle title="Page not found" heading="h1" animate={false} />
          <Link className="project-subtitle" to="/">home</Link>
        </div>
      </div>
    </main>
  )
}

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: PortfolioLayout,
      children: [
        { index: true, Component: Portfolio },
        { path: PROJECTS_PATH, Component: ProjectCollectionPage },
        ...Object.values(PROJECT_COLLECTIONS).map(({ id }) => ({
          path: `${PROJECTS_PATH}/${id}`,
          loader: () => redirect(projectCollectionPath(id)),
        })),
        { path: "*", Component: NotFound },
      ],
    },
  ],
  { basename: new URL(import.meta.env.BASE_URL, window.location.href).pathname },
)
