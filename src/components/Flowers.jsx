// Soft pink blossoms: a swaying corner cluster and a few slowly falling flowers.

function Blossom({ size = 24, x = 0, y = 0, rotate = 0, tone = "var(--petal)" }) {
  const s = size / 24
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-5.6" rx="4.2" ry="6" fill={tone} transform={`rotate(${a})`} />
      ))}
      <circle r="2.6" fill="#fffdf6" />
      <circle r="1.3" fill="var(--emerald)" />
    </g>
  )
}

function Leaf({ x, y, rotate }) {
  return (
    <path
      d="M0 0 C 6 -6, 16 -6, 22 0 C 16 6, 6 6, 0 0 Z"
      fill="var(--leaf)"
      opacity="0.55"
      transform={`translate(${x} ${y}) rotate(${rotate})`}
    />
  )
}

function CornerBloom({ className }) {
  return (
    <svg className={`corner-bloom ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <Leaf x={40} y={46} rotate={-20} />
      <Leaf x={36} y={52} rotate={70} />
      <Leaf x={56} y={34} rotate={-60} />
      <Blossom x={34} y={36} size={34} rotate={10} />
      <Blossom x={62} y={22} size={22} rotate={40} tone="var(--petal-deep)" />
      <Blossom x={22} y={66} size={20} rotate={-20} tone="var(--petal-deep)" />
      <circle cx="70" cy="44" r="2.2" fill="var(--metal)" />
      <circle cx="48" cy="70" r="1.6" fill="var(--metal)" />
    </svg>
  )
}

// Fixed layout so every render matches; varied enough to look natural.
const FALLING = [
  { left: 8, size: 16, dur: 14, delay: 0, drift: 30 },
  { left: 24, size: 11, dur: 18, delay: 5, drift: -25 },
  { left: 46, size: 14, dur: 16, delay: 9, drift: 20 },
  { left: 63, size: 10, dur: 20, delay: 2, drift: -30 },
  { left: 80, size: 15, dur: 15, delay: 7, drift: 25 },
  { left: 92, size: 9, dur: 19, delay: 12, drift: -20 },
]

export default function Flowers() {
  return (
    <div className="flowers" aria-hidden="true">
      <CornerBloom className="cb-tr" />
      <CornerBloom className="cb-bl" />
      {FALLING.map((f) => (
        <span
          key={f.left}
          className="falling"
          style={{
            left: `${f.left}%`,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          <svg
            className="falling-inner"
            viewBox="-12 -12 24 24"
            style={{ width: f.size, height: f.size, "--drift": `${f.drift}px` }}
          >
            <Blossom tone={f.left % 2 ? "var(--petal)" : "var(--petal-deep)"} />
          </svg>
        </span>
      ))}
    </div>
  )
}
