export const PROJECT_COLLECTIONS = {
  "1": {
    key: "1",
    title: "Graphic Design",
    path: "/projects/graphic-design",
    description: "Typography, layouts, and visual communication.",
  },
  "2": {
    key: "2",
    title: "Illustration",
    path: "/projects/illustration",
    description: "Image-making, drawing, and visual storytelling.",
  },
  "3": {
    key: "3",
    title: "Branding",
    path: "/projects/branding",
    description: "Visual identities, packaging, and brand systems.",
  },
} as const

export type ProjectKey = keyof typeof PROJECT_COLLECTIONS
export type ProjectCollection = (typeof PROJECT_COLLECTIONS)[ProjectKey]

export function isProjectKey(key: string): key is ProjectKey {
  return Object.prototype.hasOwnProperty.call(PROJECT_COLLECTIONS, key)
}
