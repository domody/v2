import createMDX from "@next/mdx"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Lets a phone on the LAN load dev-only chunks/HMR; without it hydration fails and the footer canvas never draws.
  allowedDevOrigins: ["192.168.*.*"],
  pageExtensions: ["ts", "tsx", "mdx"],
}

// Plugins are named by string so Turbopack can load them; frontmatter is stripped here and read by lib/projects.ts.
const withMDX = createMDX({ options: { remarkPlugins: ["remark-frontmatter"] } })

export default withMDX(nextConfig)
