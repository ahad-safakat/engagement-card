import { useEffect, useRef, useState } from "react"

// Brush is a share of the card height, so one swipe clears a wide band.
const BRUSH_RATIO = 0.5
const BRUSH_MIN = 60
// Once this share of the foil is scratched, the rest clears by itself.
const REVEAL_AT = 0.3

// Gold foil layer drawn on a canvas over its children. Scratching erases the
// foil; once about half of it is gone, the whole layer fades away.
export default function ScratchReveal({
  revealed,
  onReveal,
  children,
  prompt = "When's the big day?",
  label = "Scratch card hiding the date. Press Enter to reveal.",
}) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const last = useRef(null)
  const strokes = useRef(0)
  const [touched, setTouched] = useState(false)
  const [petals] = useState(() =>
    Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.6,
      dur: 2.2 + Math.random() * 1.6,
      drift: (Math.random() - 0.5) * 120,
      spin: (Math.random() - 0.5) * 540,
      gold: i % 3 === 0,
    })),
  )

  useEffect(() => {
    if (revealed) return
    const canvas = canvasRef.current
    const wrap = wrapRef.current

    const paint = () => {
      if (strokes.current > 0) return
      const { width, height } = wrap.getBoundingClientRect()
      if (!width || !height) return
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      const ctx = canvas.getContext("2d")
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = "source-over"

      const g = ctx.createLinearGradient(0, 0, width, height)
      g.addColorStop(0, "#f3b9c8")
      g.addColorStop(0.28, "#fff1f5")
      g.addColorStop(0.5, "#eba5b8")
      g.addColorStop(0.74, "#fde3ea")
      g.addColorStop(1, "#e292a8")
      ctx.fillStyle = g
      ctx.fillRect(0, 0, width, height)

      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)"
      ctx.lineWidth = 1
      for (let x = -height; x < width + height; x += 14) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x + height, height)
        ctx.moveTo(x + height, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let i = 0; i < (width * height) / 45; i++) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.28})`
        ctx.fillRect(Math.random() * width, Math.random() * height, 1.2, 1.2)
      }

      ctx.strokeStyle = "rgba(160, 70, 100, 0.4)"
      ctx.strokeRect(8.5, 8.5, width - 17, height - 17)

      const size = Math.max(16, Math.min(24, width / 13))
      ctx.fillStyle = "rgba(120, 45, 72, 0.82)"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.font = `italic 500 ${size}px "Cormorant Garamond", Georgia, serif`
      ctx.fillText(prompt, width / 2, height / 2 - size * 0.55)
      ctx.font = `500 ${size * 0.6}px "EB Garamond", Georgia, serif`
      ctx.fillText("✦  SCRATCH TO REVEAL  ✦", width / 2, height / 2 + size * 0.75)
    }

    paint()
    document.fonts?.ready.then(paint)
    const ro = new ResizeObserver(paint)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [revealed, prompt])

  const point = (e) => {
    const r = canvasRef.current.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const scratch = (from, to) => {
    const ctx = canvasRef.current.getContext("2d")
    ctx.globalCompositeOperation = "destination-out"
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    const h = canvasRef.current.getBoundingClientRect().height
    ctx.lineWidth = Math.max(BRUSH_MIN, h * BRUSH_RATIO)
    // Feathered edge so the scratch looks soft rather than cut out.
    ctx.shadowColor = "rgba(0, 0, 0, 1)"
    ctx.shadowBlur = 14
    ctx.beginPath()
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(to.x + 0.01, to.y)
    ctx.stroke()
  }

  const clearedRatio = () => {
    const canvas = canvasRef.current
    const { data } = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height)
    let clear = 0
    let total = 0
    for (let i = 3; i < data.length; i += 4 * 20) {
      total++
      if (data[i] < 128) clear++
    }
    return total ? clear / total : 0
  }

  const check = () => {
    if (!revealed && clearedRatio() >= REVEAL_AT) onReveal()
  }

  const onPointerDown = (e) => {
    if (revealed) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawing.current = true
    setTouched(true)
    const p = point(e)
    last.current = p
    strokes.current++
    scratch(p, p)
  }

  const onPointerMove = (e) => {
    if (!drawing.current) return
    const p = point(e)
    scratch(last.current, p)
    last.current = p
    strokes.current++
    if (strokes.current % 4 === 0) check()
  }

  const onPointerUp = () => {
    if (!drawing.current) return
    drawing.current = false
    check()
  }

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onReveal()
    }
  }

  return (
    <div ref={wrapRef} className={`scratch${revealed ? " is-revealed" : ""}`}>
      <div className="scratch-content" aria-hidden={!revealed}>
        {children}
      </div>

      <canvas
        ref={canvasRef}
        className="scratch-foil"
        role="button"
        tabIndex={revealed ? -1 : 0}
        aria-label={label}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      />

      {!touched && !revealed && (
        <svg className="scratch-finger" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="rgba(255,255,255,0.7)" />
          <circle cx="12" cy="12" r="4" fill="rgba(160,70,100,0.75)" />
        </svg>
      )}

      {revealed && (
        <div className="petals" aria-hidden="true">
          {petals.map((p) => (
            <span
              key={p.id}
              className={`petal${p.gold ? " gold" : ""}`}
              style={{
                left: `${p.left}%`,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.dur}s`,
                "--drift": `${p.drift}px`,
                "--spin": `${p.spin}deg`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
