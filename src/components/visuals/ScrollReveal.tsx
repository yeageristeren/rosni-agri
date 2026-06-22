import React, { useEffect, useState } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'

interface ScrollRevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode
  variant?: 'fade' | 'slide-up' | 'slide-in-left' | 'slide-in-right' | 'scale' | 'stagger-container'
  delay?: number
  duration?: number
  threshold?: number
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'slide-up',
  delay = 0,
  duration = 0.6,
  threshold = 0.1,
  className,
  ...props
}) => {
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mediaQuery.matches)
  }, [])

  if (reduceMotion) {
    return (
      <div className={className} {...(props as any)}>
        {children}
      </div>
    )
  }

  const getVariants = () => {
    switch (variant) {
      case 'fade':
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 }
        }
      case 'slide-up':
        return {
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 }
        }
      case 'slide-in-left':
        return {
          hidden: { opacity: 0, x: -50 },
          visible: { opacity: 1, x: 0 }
        }
      case 'slide-in-right':
        return {
          hidden: { opacity: 0, x: 50 },
          visible: { opacity: 1, x: 0 }
        }
      case 'scale':
        return {
          hidden: { opacity: 0, scale: 0.95 },
          visible: { opacity: 1, scale: 1 }
        }
      case 'stagger-container':
        return {
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
              delayChildren: delay
            }
          }
        }
    }
  }

  const motionVariants = getVariants()

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: threshold }}
      variants={motionVariants}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1.0] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export const StaggerItem: React.FC<HTMLMotionProps<'div'>> = ({ children, className, ...props }) => {
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mediaQuery.matches)
  }, [])

  if (reduceMotion) {
    return <div className={className}>{children as React.ReactNode}</div>
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  }

  return (
    <motion.div variants={itemVariants} className={className} {...props}>
      {children}
    </motion.div>
  )
}
