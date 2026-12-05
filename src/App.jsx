import { useEffect, useState } from "react"
import Opening from "./components/Opening.jsx"
import { engagement } from "./data/engagement.js"
import EngagementCard from "./pages/EngagementCard.jsx"

export default function App() {
  const [opened, setOpened] = useState(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden"
  }, [opened])

  useEffect(() => {
    document.title = `Engagement · ${engagement.bride.first} & ${engagement.groom.first}`
  }, [])

  return (
    <div className="site">
      <EngagementCard revealed={revealed} onReveal={() => setRevealed(true)} />
      {!opened && <Opening onOpened={() => setOpened(true)} />}
    </div>
  )
}
