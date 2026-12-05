import { useEffect, useState } from "react"

const parts = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  return [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor((s % 86400) / 3600)],
    ["Minutes", Math.floor((s % 3600) / 60)],
    ["Seconds", s % 60],
  ]
}

export default function Countdown({ to }) {
  const target = new Date(to).getTime()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  if (target - now <= 0) {
    return <p className="countdown-done">The day is here — we can't wait to see you.</p>
  }

  return (
    <div className="countdown" role="timer" aria-live="off">
      {parts(target - now).map(([label, value]) => (
        <div key={label} className="countdown-cell">
          <span className="countdown-num">{String(value).padStart(2, "0")}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  )
}
