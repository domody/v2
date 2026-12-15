import type { MetadataRoute } from "next"

import { getProjects } from "@/lib/projects"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/contact", ...getProjects().map((p) => `/projects/${p.slug}`)].map(
    (url) => ({ url })
  )
}
