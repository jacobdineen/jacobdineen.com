import React, { useEffect, useState } from "react"
import styled from "styled-components"

// Thin editorial progress bar at the top of publication detail pages.
// Uses GPU-composited scaleX via inline style to avoid styled-components class churn on scroll.
const Bar = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: ${({ theme }) => theme.colors[theme.mode].accent};
  transform-origin: left center;
  z-index: 900;
  transition: transform 0.08s linear;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

const ReadingProgress = () => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const main = document.getElementById("content")
      const isMainScrollable =
        main && main.scrollHeight - main.clientHeight > 10
      const scrollTop = isMainScrollable ? main.scrollTop : window.scrollY
      const scrollHeight = isMainScrollable
        ? main.scrollHeight - main.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight
      if (scrollHeight <= 0) {
        setProgress(0)
        return
      }
      const ratio = Math.max(0, Math.min(1, scrollTop / scrollHeight))
      setProgress(ratio)
    }
    update()
    const main = document.getElementById("content")
    window.addEventListener("scroll", update, { passive: true })
    if (main) main.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      if (main) main.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return <Bar style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
}

export default ReadingProgress
