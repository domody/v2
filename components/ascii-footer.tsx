"use client"

import { useEffect, useRef } from "react"

type Item = [char: string, x: number, y: number, z: number, color: string]

const PARALLAX = 6 // max px shift per unit of depth (z is 0-1), at 800px wide

export function AsciiFooter({
  className,
  flip = false,
  background,
  glyphBackground,
}: {
  className?: string
  /** Mirror the scene left/right (parallax direction stays correct). */
  flip?: boolean
  /** Any CSS color: "transparent", "#000", or rgba()/#rrggbbaa for partial transparency. */
  background?: string
  /** Color of a block drawn behind every glyph (cells are 0.6 x 1 scene units). */
  glyphBackground?: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    let items: Item[] = []
    let box = { x0: 0, y1: 0, w: 1, h: 1 }
    let px = 0
    let py = 0
    let tx = 0
    let ty = 0
    let frame = 0
    let dead = false

    const draw = () => {
      const { width, height } = canvas
      const s = width / box.w // px per scene unit
      const k = PARALLAX * (width / 800)
      ctx.clearRect(0, 0, width, height)
      ctx.font = `${s}px monospace`
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      for (const [ch, x, y, z, color] of items) {
        const dx = x - box.x0
        const cx = (flip ? box.w - dx : dx) * s + px * z * k
        const cy = (box.y1 - y) * s + py * z * k
        if (glyphBackground) {
          ctx.fillStyle = glyphBackground
          // +1px overdraw hides hairline seams between neighbouring cells
          ctx.fillRect(cx - 0.3 * s, cy - 0.5 * s, 0.6 * s + 1, s + 1)
        }
        ctx.fillStyle = color
        ctx.fillText(ch, cx, cy)
      }
    }

    const tick = () => {
      px += (tx - px) * 0.08
      py += (ty - py) * 0.08
      draw()
      frame =
        Math.abs(tx - px) + Math.abs(ty - py) > 0.001
          ? requestAnimationFrame(tick)
          : 0
    }
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = canvas.clientWidth * dpr
      canvas.height = (canvas.clientWidth * box.h * dpr) / box.w
      draw()
    }

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2
      ty = (e.clientY / window.innerHeight - 0.5) * 2
      kick()
    }

    fetch("/ascii-footer.json")
      .then((r) => r.json())
      .then((d: { items: Item[] }) => {
        if (dead) return
        items = d.items
        const xs = items.map((i) => i[1])
        const ys = items.map((i) => i[2])
        const pad = 1
        const x0 = Math.min(...xs) - pad
        const y1 = Math.max(...ys) + pad
        box = {
          x0,
          y1,
          w: Math.max(...xs) + pad - x0,
          h: y1 - (Math.min(...ys) - pad),
        }
        canvas.style.aspectRatio = `${box.w} / ${box.h}`
        resize()
      })

    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onMove)
    return () => {
      dead = true
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onMove)
    }
  }, [flip, glyphBackground])

  return (
    <footer className={className} style={{ background }}>
      <canvas
        ref={ref}
        role="img"
        aria-label="ASCII art landscape"
        className="block w-screen"
      />
    </footer>
  )
}
