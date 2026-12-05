import { useEffect, useRef, useState } from "react"

// Fades its content up into view the first time it scrolls on screen.
export default function FadeIn({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`fade-in${shown ? " is-shown" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
