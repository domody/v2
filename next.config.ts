import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Lets a phone on the LAN load dev-only chunks/HMR; without it hydration fails and the footer canvas never draws.
  allowedDevOrigins: ["192.168.*.*"],
}

export default nextConfig
