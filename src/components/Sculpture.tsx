import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Move3d, Pause, Play } from 'lucide-react'
import { drawFigure, figures, makeFigure } from './geometry'

export default function Sculpture({ dark }: { dark: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const camera = useRef({ yaw: .18, pitch: .18, time: 0 })
  const drag = useRef<{ id: number, x: number, y: number } | null>(null)
  const redraw = useRef(() => {})

  function switchTo(step: number) {
    setIndex(current => (current + step + figures.length) % figures.length)
    camera.current = { yaw: .18, pitch: .18, time: 0 }
  }

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setPaused(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])

  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')
    if (!ctx) return
    const figure = makeFigure(index)
    let frame = 0, last = 0, visible = false
    const paint = () => {
      const { yaw, pitch, time } = camera.current
      drawFigure(ctx, figure, yaw - .34 * Math.sin(time * .27),
        pitch - .32 * Math.sin(time * .34), .18 + .28 * Math.sin(time * .22), dark)
    }
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (now - last < 1000 / 32) return
      if (!drag.current) {
        camera.current.time += Math.min(now - last, 50) / 1000
        paint()
      }
      last = now
    }
    const update = () => {
      cancelAnimationFrame(frame)
      if (visible && !paused && !document.hidden) frame = requestAnimationFrame(tick)
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      el.width = Math.round(el.clientWidth * ratio)
      el.height = Math.round(el.clientHeight * ratio)
      if (el.width && el.height) paint()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(el)
    resize.observe(el)
    document.addEventListener('visibilitychange', update)
    redraw.current = paint
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [dark, index, paused])

  function rotate(dx: number, dy: number) {
    camera.current.yaw += dx
    camera.current.pitch -= dy
    redraw.current()
  }

  return <figure className="sculpture" aria-label="Interactive mathematical sculpture">
    <div className="plot">
      <span className="cross tl" /><span className="cross tr" />
      <span className="cross bl" /><span className="cross br" />
      <canvas ref={canvas} role="img" tabIndex={0}
        aria-label={figures[index] + ' wire sculpture. Drag or use arrow keys to rotate.'}
        onKeyDown={event => {
          const keys: Record<string, [number, number]> = {
            ArrowLeft: [-.16, 0], ArrowRight: [.16, 0], ArrowUp: [0, -.16], ArrowDown: [0, .16],
          }
          if (keys[event.key]) {
            event.preventDefault()
            rotate(...keys[event.key])
          }
        }}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
        }}
        onPointerMove={event => {
          const start = drag.current
          if (start?.id !== event.pointerId) return
          rotate((event.clientX - start.x) * .009, (event.clientY - start.y) * .009)
          start.x = event.clientX
          start.y = event.clientY
        }}
        onLostPointerCapture={() => { drag.current = null }}
      />
    </div>
    <figcaption>
      <span className="figure-name mono" aria-live="polite">Fig. 0{index + 1} <span>/</span> {figures[index]}</span>
      <span className="drag-hint"><Move3d size={16} /> Drag to rotate</span>
      <span className="figure-controls">
        <button aria-label="Previous sculpture" onClick={() => switchTo(-1)}><ArrowLeft /></button>
        <button aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
        </button>
        <button aria-label="Next sculpture" onClick={() => switchTo(1)}><ArrowRight /></button>
      </span>
    </figcaption>
  </figure>
}
