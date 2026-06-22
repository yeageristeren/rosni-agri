import React, { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface AnimatedCounterProps {
  value: number
  duration?: number // in seconds
  suffix?: string
  prefix?: string
  decimals?: number
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  duration = 2.0,
  suffix = '',
  prefix = '',
  decimals = 0
}) => {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement | null>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const end = value
    const totalMiliseconds = duration * 1000
    const frameRate = 1000 / 60 // 60fps
    const totalFrames = Math.round(totalMiliseconds / frameRate)
    let currentFrame = 0

    const timer = setInterval(() => {
      currentFrame++
      const progress = currentFrame / totalFrames
      
      // Easing out quadratic
      const easeOutQuad = progress * (2 - progress)
      
      const nextCount = start + (end - start) * easeOutQuad
      setCount(nextCount)

      if (currentFrame >= totalFrames) {
        setCount(end)
        clearInterval(timer)
      }
    }, frameRate)

    return () => clearInterval(timer)
  }, [isInView, value, duration])

  return (
    <span ref={ref} className="font-roboto font-bold tabular-nums">
      {prefix}
      {count.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      })}
      {suffix}
    </span>
  )
}
