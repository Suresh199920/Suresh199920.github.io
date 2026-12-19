import { useEffect, useRef } from 'react'

interface StrandFieldProps {
  className?: string
  /** Number of filaments drawn across the canvas. Defaults to 16. */
  density?: number
  /** Let the pointer gently bend the strands. Defaults to true. */
  interactive?: boolean
}

interface Strand {
  base: number
  amp: number
  freq: number
  phase: number
  speed: number
  width: number
  color: number
  alpha: number
  pulse: number
}

function seeded(seed: number) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

function buildStrands(count: number): Strand[] {
  const random = seeded(20260317)
  return Array.from({ length: count }, (_, index) => ({
    base: 0.1 + random() * 0.86,
    amp: 16 + random() * 58,
    freq: 0.55 + random() * 1.35,
    phase: random() * Math.PI * 2,
    speed: 0.1 + random() * 0.32,
    width: 0.55 + random() * 1.15,
    color: index % 5 === 4 ? 3 : index % 3,
    alpha: 0.14 + random() * 0.34,
    pulse: 0.03 + random() * 0.07,
  }))
}

/**
 * Warm print-ink palette: terracotta, olive and ochre filaments with a
 * graphite trueliner. Light and dark papers each get their own ink set.
 */
const PALETTES = {
  dark: [
    [228, 106, 76],
    [162, 176, 118],
    [224, 173, 88],
    [214, 200, 180],
  ],
  light: [
    [200, 69, 43],
    [95, 107, 58],
    [177, 124, 26],
    [74, 62, 50],
  ],
} as const

/**
 * Living background of flowing filaments — the "strands" motif. Draws once and
 * stops when reduced motion is requested, pauses off-screen, and caps DPR so
 * it stays cheap on low-power devices.
 */
export function StrandField({ className, density = 16, interactive = true }: StrandFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduceMotion = motionQuery.matches
    let theme: 'dark' | 'light' = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
    const strands = buildStrands(Math.max(8, Math.min(26, density)))
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }

    let width = 0
    let height = 0
    let raf = 0
    let visible = true
    let startedAt = performance.now()

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduceMotion) draw(3.4)
    }

    const draw = (time: number) => {
      const palette = PALETTES[theme]
      const scale = Math.max(0.72, Math.min(1.25, height / 620))
      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04
      const bend = reduceMotion ? 0 : (pointer.x - 0.5) * 0.9
      const drift = reduceMotion ? 0 : (pointer.y - 0.5) * 26

      context.clearRect(0, 0, width, height)

      for (let index = 0; index < strands.length; index += 1) {
        const strand = strands[index]
        const [r, g, b] = palette[strand.color]
        const amplitude = strand.amp * scale
        const baseY = strand.base * height + drift * (0.4 + (index % 3) * 0.25)
        const phase = strand.phase + bend * (0.6 + (index % 4) * 0.3)

        const gradient = context.createLinearGradient(0, 0, width, 0)
        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`)
        gradient.addColorStop(0.16, `rgba(${r}, ${g}, ${b}, ${strand.alpha * 0.55})`)
        gradient.addColorStop(0.48, `rgba(${r}, ${g}, ${b}, ${strand.alpha})`)
        gradient.addColorStop(0.8, `rgba(${r}, ${g}, ${b}, ${strand.alpha * 0.45})`)
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)

        context.beginPath()
        context.strokeStyle = gradient
        context.lineWidth = strand.width
        context.lineCap = 'round'

        const steps = Math.max(40, Math.min(130, Math.round(width / 12)))
        for (let step = 0; step <= steps; step += 1) {
          const u = step / steps
          const x = u * width
          const envelope = 0.55 + 0.45 * Math.sin(Math.min(1, u * 1.15) * Math.PI)
          const y =
            baseY +
            Math.sin(u * Math.PI * 2 * strand.freq + phase + time * strand.speed) *
              amplitude *
              envelope +
            Math.sin(u * Math.PI * 2 * strand.freq * 0.5 - time * strand.speed * 0.62 + phase * 1.6) *
              amplitude *
              0.34
          if (step === 0) context.moveTo(x, y)
          else context.lineTo(x, y)
        }
        context.stroke()

        // A single bright signal travelling along every third strand.
        if (index % 3 === 0 && !reduceMotion) {
          const travel = (time * strand.pulse + index * 0.137) % 1.12
          const u = travel - 0.06
          if (u > 0 && u < 1) {
            const x = u * width
            const envelope = 0.55 + 0.45 * Math.sin(Math.min(1, u * 1.15) * Math.PI)
            const y =
              baseY +
              Math.sin(u * Math.PI * 2 * strand.freq + phase + time * strand.speed) *
                amplitude *
                envelope +
              Math.sin(
                u * Math.PI * 2 * strand.freq * 0.5 - time * strand.speed * 0.62 + phase * 1.6,
              ) *
                amplitude *
                0.34
            const fade = Math.sin(u * Math.PI)
            const halo = context.createRadialGradient(x, y, 0, x, y, 16)
            halo.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.7 * fade})`)
            halo.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, ${0.22 * fade})`)
            halo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)
            context.fillStyle = halo
            context.beginPath()
            context.arc(x, y, 16, 0, Math.PI * 2)
            context.fill()
            context.fillStyle = `rgba(255, 255, 255, ${0.75 * fade})`
            context.beginPath()
            context.arc(x, y, 1.5, 0, Math.PI * 2)
            context.fill()
          }
        }
      }
    }

    const loop = (now: number) => {
      if (!visible || reduceMotion) return
      draw((now - startedAt) / 1000 + 2)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      startedAt = performance.now()
      if (reduceMotion) {
        draw(3.4)
        return
      }
      if (visible && !document.hidden) raf = requestAnimationFrame(loop)
    }

    resize()
    start()

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (reduceMotion) draw(3.4)
    })
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement)

    const intersection = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
        if (visible) start()
        else cancelAnimationFrame(raf)
      },
      { threshold: 0.02 },
    )
    intersection.observe(canvas)

    const themeObserver = new MutationObserver(() => {
      theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
      if (reduceMotion) draw(3.4)
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    const onMotionChange = () => {
      reduceMotion = motionQuery.matches
      start()
    }
    motionQuery.addEventListener('change', onMotionChange)

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }
    document.addEventListener('visibilitychange', onVisibility)

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      pointer.tx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
      pointer.ty = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
    }
    if (interactive) window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersection.disconnect()
      themeObserver.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
      document.removeEventListener('visibilitychange', onVisibility)
      if (interactive) window.removeEventListener('pointermove', onPointerMove)
    }
  }, [density, interactive])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  )
}
