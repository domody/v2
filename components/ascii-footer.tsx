"use client"

import { useEffect, useRef } from "react"

type Item = [char: string, x: number, y: number, z: number, color: string]

const REF_WIDTH = 800 // canvas width (px) the pixel constants below are tuned at
const PARALLAX = 6 // max px shift per unit of depth (z is 0-1), at REF_WIDTH
const PARALLAX_EASE = 0.08 // fraction of the remaining parallax gap closed per frame
const PARALLAX_SETTLE = 0.001 // stop animating once parallax is this close to target
const RADIUS = 0.1 // pointer repel radius, as a fraction of canvas width
const STRENGTH = 0.007 // max repel distance, as a fraction of canvas width
const PUSH_EASE = 0.15 // fraction of the remaining push gap closed per frame
const PUSH_SETTLE = 0.01 // px: a glyph closer than this to its target counts as settled
const CELL_W = 0.6 // glyph cell width in scene units (height is 1)
const OFFSCREEN = -9999 // pointer position meaning "no pointer"
const SCRAMBLE = "*o0/+#%@&x=:;|<>" // glyphs cycled through while "deciphering"
const SCRAMBLE_STEP = 70 // ms between scramble glyph changes
const DECODE_MS = 600 // how long each glyph scrambles before settling
const SWEEP_MS = 700 // left-to-right sweep across the scene
const JITTER_MS = 500 // extra random start delay per glyph

export function AsciiFooter({
  src = "/ascii-footer.json",
  className,
  flip = false,
  background,
  glyphBackground,
  lightTint,
  maxHeight,
}: {
  /** In light mode, each glyph's background is its own text color at this opacity (0-1). */
  lightTint?: number
  /** Cap the rendered height (px); width is capped to keep the aspect ratio. */
  maxHeight?: number
  /** JSON scene in /public: { items: [char, x, y, z, color][] }. */
  src?: string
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
    let mx = OFFSCREEN
    let my = OFFSCREEN
    let ox = new Float32Array(0)
    let oy = new Float32Array(0)
    let gx = new Float32Array(0)
    let gy = new Float32Array(0)
    let frame = 0
    let dead = false
    let t0 = Infinity // reveal start (performance.now); Infinity = nothing visible yet
    let revealEnd = 0
    let delay = new Float32Array(0)
    let pr = new Float32Array(0) // per-glyph reveal progress, 0 hidden .. 1 settled

    const draw = () => {
      const { width, height } = canvas
      const radius = RADIUS * width
      const strength = STRENGTH * width
      let moving = performance.now() < revealEnd
      const now = performance.now()

      const s = width / box.w // px per scene unit
      const k = PARALLAX * (width / REF_WIDTH)
      ctx.clearRect(0, 0, width, height)
      ctx.font = `${s}px monospace`
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      const tinted =
        lightTint !== undefined &&
        !document.documentElement.classList.contains("dark")
      // pass 1: physics + backgrounds (one style setup per frame when untinted)
      ctx.globalAlpha = tinted ? lightTint! : 1
      if (!tinted && glyphBackground) ctx.fillStyle = glyphBackground
      for (let i = 0; i < items.length; i++) {
        const [, x, y, z, color] = items[i]
        const dx = x - box.x0
        let cx = (flip ? box.w - dx : dx) * s + px * z * k
        let cy = (box.y1 - y) * s + py * z * k

        const ddx = cx - mx
        const ddy = cy - my
        let tpx = 0
        let tpy = 0
        // cheap box test first: sqrt only for glyphs that can be in range
        if (Math.abs(ddx) < radius && Math.abs(ddy) < radius) {
          const dist = Math.hypot(ddx, ddy)
          if (dist > 0 && dist < radius) {
            const force = (1 - dist / radius) * strength
            tpx = (ddx / dist) * force
            tpy = (ddy / dist) * force
          }
        }
        // at rest with no push: nothing to ease
        if (tpx !== 0 || tpy !== 0 || ox[i] !== 0 || oy[i] !== 0) {
          ox[i] += (tpx - ox[i]) * PUSH_EASE
          oy[i] += (tpy - oy[i]) * PUSH_EASE
          if (Math.abs(tpx - ox[i]) + Math.abs(tpy - oy[i]) > PUSH_SETTLE)
            moving = true
          // float32 easing never reaches exactly 0; snap so the skip above kicks in
          if (tpx === 0 && tpy === 0 && Math.abs(ox[i]) + Math.abs(oy[i]) < 1e-3)
            ox[i] = oy[i] = 0
        }
        cx += ox[i]
        cy += oy[i]
        gx[i] = cx
        gy[i] = cy
        pr[i] = Math.min(1, Math.max(0, (now - t0 - delay[i]) / DECODE_MS))

        if (tinted) ctx.fillStyle = color
        if (pr[i] > 0 && (tinted || glyphBackground)) {
          ctx.globalAlpha = (tinted ? lightTint! : 1) * pr[i]
          // +1px overdraw hides hairline seams between neighbouring cells
          ctx.fillRect(
            cx - (CELL_W / 2) * s,
            cy - 0.5 * s,
            CELL_W * s + 1,
            s + 1
          )
        }
      }
      // pass 2: glyphs
      for (let i = 0; i < items.length; i++) {
        if (pr[i] === 0) continue
        ctx.globalAlpha = pr[i] < 1 ? 0.3 + 0.7 * pr[i] : 1
        ctx.fillStyle = items[i][4]
        const ch =
          pr[i] < 1
            ? SCRAMBLE[
                (i * 7 + Math.floor((pr[i] * DECODE_MS) / SCRAMBLE_STEP) * 13) %
                  SCRAMBLE.length
              ]
            : items[i][0]
        ctx.fillText(ch, gx[i], gy[i])
      }
      ctx.globalAlpha = 1
      return moving
    }

    const tick = () => {
      px += (tx - px) * PARALLAX_EASE
      py += (ty - py) * PARALLAX_EASE
      const moving = draw()
      frame =
        moving || Math.abs(tx - px) + Math.abs(ty - py) > PARALLAX_SETTLE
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
      const rect = canvas.getBoundingClientRect()
      tx = (e.clientX / window.innerWidth - 0.5) * 2
      ty = (e.clientY / window.innerHeight - 0.5) * 2
      mx = (e.clientX - rect.left) * (canvas.width / rect.width)
      my = (e.clientY - rect.top) * (canvas.height / rect.height)
      kick()
    }

    const onLeave = () => {
      mx = my = OFFSCREEN
      kick()
    }

    fetch(src)
      .then((r) => r.json())
      .then((d: { items: Item[] }) => {
        if (dead) return
        items = d.items
        ox = new Float32Array(items.length)
        oy = new Float32Array(items.length)
        gx = new Float32Array(items.length)
        gy = new Float32Array(items.length)
        pr = new Float32Array(items.length)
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
        delay = Float32Array.from(items, (it) => {
          const nx = (it[1] - x0) / (box.w || 1)
          return ((flip ? 1 - nx : nx) * SWEEP_MS + Math.random() * JITTER_MS)
        })
        t0 = performance.now()
        revealEnd = t0 + SWEEP_MS + JITTER_MS + DECODE_MS
        canvas.style.aspectRatio = `${box.w} / ${box.h}`
        if (maxHeight) {
          canvas.style.maxWidth = `${(maxHeight * box.w) / box.h}px`
          canvas.style.minWidth = "0"
        }
        resize()
        kick()
      })

    // redraw when the theme class flips
    const themeObserver = new MutationObserver(() => draw())
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onMove)
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      dead = true
      themeObserver.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [src, flip, glyphBackground, lightTint, maxHeight])

  return (
    <footer className={className} style={{ background }}>
      <canvas
        ref={ref}
        role="img"
        aria-label="ASCII art landscape"
        className="block w-screen min-w-5xl"
      />
    </footer>
  )
}
