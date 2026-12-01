import { createBrowserRouter, Link, Outlet, ScrollRestoration } from "react-router"
import Portfolio from "../App"
import ProjectCollectionPage from "../ProjectCollectionPage"
import { PROJECT_COLLECTIONS } from "../projectCollections"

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
    <main className="collection-page collection-not-found">
      <p className="collection-kicker">404 / Work archive</p>
      <h1>Page not found</h1>
      <Link className="collection-return" to="/">
        <span aria-hidden>←</span> Back to keyboard
      </Link>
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
        ...Object.values(PROJECT_COLLECTIONS).map((collection) => ({
          path: collection.path.slice(1),
          Component: () => <ProjectCollectionPage collection={collection} />,
        })),
        { path: "*", Component: NotFound },
      ],
    },
  ],
  { basename: new URL(import.meta.env.BASE_URL, window.location.href).pathname },
)
