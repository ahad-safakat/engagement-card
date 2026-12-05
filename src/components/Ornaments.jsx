// Hand-drawn style botanical and gold ornaments, all inline SVG.

export function Sprig({ className = "", flip = false }) {
  const leaves = [18, 34, 50, 66, 82, 98]
  return (
    <svg
      className={`sprig ${className}`}
      viewBox="0 0 120 36"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M6 22 C 36 14, 78 14, 114 20" fill="none" stroke="var(--metal)" strokeWidth="0.9" />
      {leaves.map((x, i) => {
        const up = i % 2 === 0
        const y = 18 - Math.sin((x / 120) * Math.PI) * 2
        return (
          <ellipse
            key={x}
            cx={x}
            cy={up ? y - 5 : y + 5}
            rx="7"
            ry="2.6"
            fill="var(--leaf)"
            opacity={0.55 + (i % 3) * 0.12}
            transform={`rotate(${up ? -32 : 32} ${x} ${up ? y - 5 : y + 5})`}
          />
        )
      })}
      <circle cx="114" cy="20" r="1.8" fill="var(--metal)" />
    </svg>
  )
}

export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span />
      <svg viewBox="0 0 20 20">
        <path d="M10 1 L13 10 L10 19 L7 10 Z" fill="var(--metal)" />
      </svg>
      <span />
    </div>
  )
}

export function Rings({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 48 36" aria-hidden="true">
      <circle cx="18" cy="22" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="30" cy="22" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M30 4 L34 8 L30 12 L26 8 Z" fill="currentColor" />
      <path d="M27.5 12 L30 10.5 L32.5 12" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}
