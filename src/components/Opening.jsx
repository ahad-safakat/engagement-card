import { useState } from "react"
import { Rings } from "./Ornaments.jsx"
import { RoseCluster } from "./Watercolor.jsx"

// Two ivory doors closed over the card, sealed with a wax seal.
export default function Opening({ onOpened }) {
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    window.setTimeout(onOpened, 1700)
  }

  return (
    <div className={`opening${opening ? " is-opening" : ""}`}>
      <div className="door door-left">
        <span className="door-frame" />
        <RoseCluster className="door-roses dr-tl" />
      </div>
      <div className="door door-right">
        <span className="door-frame" />
        <RoseCluster className="door-roses dr-br" />
      </div>

      <div className="opening-center">
        <p className="opening-eyebrow">You're cordially invited to</p>
        <p className="opening-title">Our Engagement</p>
        <button type="button" className="seal" onClick={open} aria-label="Open the invitation">
          <svg className="seal-wax" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <radialGradient id="wax" cx="38%" cy="32%" r="75%">
                <stop offset="0" stopColor="#fbe0d6" />
                <stop offset="0.55" stopColor="#eca999" />
                <stop offset="1" stopColor="#c8705f" />
              </radialGradient>
            </defs>
            <path
              fill="url(#wax)"
              d="M50 3 C58 3 60 9 67 10 C74 11 79 7 85 13 C91 19 87 25 89 32 C91 39 97 42 97 50 C97 58 91 61 89 68 C87 75 91 81 85 87 C79 93 74 89 67 90 C60 91 58 97 50 97 C42 97 40 91 33 90 C26 89 21 93 15 87 C9 81 13 75 11 68 C9 61 3 58 3 50 C3 42 9 39 11 32 C13 25 9 19 15 13 C21 7 26 11 33 10 C40 9 42 3 50 3 Z"
            />
            <circle cx="50" cy="50" r="31" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.85" />
            <circle cx="50" cy="50" r="27" fill="none" stroke="#a9584a" strokeWidth="0.8" opacity="0.45" />
          </svg>
          <Rings className="seal-mark" />
        </button>
        <p className="opening-hint">
          <span className="ping" aria-hidden="true" />
          Tap the seal to open
        </p>
      </div>
    </div>
  )
}
