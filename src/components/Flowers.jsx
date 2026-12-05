import { RoseCluster } from "./Watercolor.jsx"

// Pages 3 & 4: a swaying watercolour rose cluster in two corners and a few
// rose petals drifting slowly down the page.

const FALLING = [
  { left: 8, size: 14, dur: 14, delay: 0, drift: 30 },
  { left: 24, size: 10, dur: 18, delay: 5, drift: -25 },
  { left: 46, size: 12, dur: 16, delay: 9, drift: 20 },
  { left: 63, size: 9, dur: 20, delay: 2, drift: -30 },
  { left: 80, size: 13, dur: 15, delay: 7, drift: 25 },
  { left: 92, size: 8, dur: 19, delay: 12, drift: -20 },
]

export default function Flowers() {
  return (
    <div className="flowers" aria-hidden="true">
      <RoseCluster className="cb-tr" />
      <RoseCluster className="cb-bl" />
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
            viewBox="-10 -10 20 20"
            style={{ width: f.size, height: f.size, "--drift": `${f.drift}px` }}
          >
            <path
              d="M0 -8 C 7 -6, 8 4, 0 8 C -8 4, -7 -6, 0 -8 Z"
              fill={f.left % 2 ? "var(--rose-1)" : "var(--rose-3)"}
              opacity="0.85"
            />
          </svg>
        </span>
      ))}
    </div>
  )
}
