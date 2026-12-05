// Hand-drawn watercolour florals and thin gold geometric frames (inline SVG).

// Soft, slightly ragged watercolour edge.
function WatercolorFilter({ id }) {
  return (
    <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" />
      <feGaussianBlur stdDeviation="0.35" />
    </filter>
  )
}

export function Rose({ x = 0, y = 0, r = 20, rotate = 0 }) {
  const s = r / 20
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy="-11"
          rx="11.5"
          ry="9"
          fill="var(--rose-1)"
          opacity="0.88"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="12.5" fill="var(--rose-2)" opacity="0.95" />
      {[45, 135, 225, 315].map((a) => (
        <ellipse key={a} cx="0" cy="-6" rx="7.5" ry="5.6" fill="var(--rose-3)" transform={`rotate(${a})`} />
      ))}
      <circle r="6.6" fill="var(--rose-4)" />
      <path
        d="M-4 1 C -4 -5, 5 -5, 4 1 C 3 5, -2 5, -2 1"
        fill="none"
        stroke="var(--rose-line)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path d="M-10 4 C -8 11, 8 12, 11 3" fill="none" stroke="var(--rose-line)" strokeWidth="1" opacity="0.55" />
      <path d="M-11 -5 C -7 -12, 5 -13, 10 -7" fill="none" stroke="var(--rose-line)" strokeWidth="1" opacity="0.45" />
      <ellipse cx="-5" cy="-9" rx="4" ry="2" fill="#fff" opacity="0.35" transform="rotate(-25 -5 -9)" />
    </g>
  )
}

function Leaf({ x, y, rotate, len = 34, tone = "var(--leaf)" }) {
  const k = len / 34
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${k})`}>
      <path d="M0 0 C 8 -8, 24 -8, 34 0 C 24 8, 8 8, 0 0 Z" fill={tone} opacity="0.85" />
      <path d="M2 0 L 30 0" stroke="var(--leaf-vein)" strokeWidth="0.7" opacity="0.6" />
    </g>
  )
}

function Berries({ x, y, rotate }) {
  const dots = [
    [10, -3], [16, 2], [22, -4], [27, 1], [32, -3], [36, 2], [40, -2],
  ]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d="M0 0 C 14 -2, 30 1, 44 -1" stroke="var(--leaf-vein)" strokeWidth="0.8" fill="none" />
      {dots.map(([dx, dy]) => (
        <circle key={dx} cx={dx} cy={dy} r="2.1" fill="var(--berry)" opacity="0.8" />
      ))}
    </g>
  )
}

// A corner bouquet: roses with sage leaves and berry sprigs fanning outward.
export function RoseCluster({ className = "" }) {
  return (
    <svg className={`rose-cluster ${className}`} viewBox="0 0 220 170" aria-hidden="true">
      <defs>
        <WatercolorFilter id="wc-cluster" />
      </defs>
      <g filter="url(#wc-cluster)">
        <Leaf x={112} y={78} rotate={192} len={52} />
        <Leaf x={104} y={86} rotate={160} len={44} tone="var(--leaf-2)" />
        <Leaf x={118} y={92} rotate={118} len={42} />
        <Leaf x={150} y={66} rotate={-28} len={46} tone="var(--leaf-2)" />
        <Leaf x={160} y={60} rotate={8} len={40} />
        <Leaf x={140} y={96} rotate={60} len={38} tone="var(--leaf-2)" />
        <Leaf x={92} y={110} rotate={140} len={34} />
        <Berries x={110} y={70} rotate={205} />
        <Berries x={160} y={78} rotate={-10} />
        <Berries x={120} y={100} rotate={128} />
        <Rose x={128} y={74} r={27} rotate={10} />
        <Rose x={168} y={48} r={18} rotate={40} />
        <Rose x={92} y={100} r={15} rotate={-20} />
      </g>
    </svg>
  )
}

// Two overlapping thin gold polygons, stretched to fill their box.
export function GeoFrame({ className = "" }) {
  return (
    <svg className={`geo-frame ${className}`} viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">
      <polygon
        points="150,8 288,78 292,300 162,392 16,332 10,92"
        fill="none"
        stroke="var(--metal)"
        strokeWidth="1.1"
        vectorEffect="non-scaling-stroke"
      />
      <polygon
        points="58,18 272,36 296,222 232,388 28,372 6,164"
        fill="none"
        stroke="var(--metal)"
        strokeWidth="0.8"
        opacity="0.75"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
