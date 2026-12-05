import { useEffect, useState } from "react"
import Opening from "./components/Opening.jsx"
import EngagementCard from "./pages/EngagementCard.jsx"

export default function App() {
  const [opened, setOpened] = useState(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden"
  }, [opened])

  return (
    <div className="site">
      <EngagementCard revealed={revealed} onReveal={() => setRevealed(true)} />
      {!opened && <Opening onOpened={() => setOpened(true)} />}
    </div>
  )
}
