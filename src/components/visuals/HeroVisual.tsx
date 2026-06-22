import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export const HeroVisual: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  // Mouse position values for parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Spring animations to smooth out mouse movement
  const springConfig = { damping: 25, stiffness: 120 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)

  // Transforms for layered elements (parallax coefficients)
  const layer1X = useTransform(smoothX, [-300, 300], [-15, 15])
  const layer1Y = useTransform(smoothY, [-300, 300], [-15, 15])
  
  const layer2X = useTransform(smoothX, [-300, 300], [-35, 35])
  const layer2Y = useTransform(smoothY, [-300, 300], [-35, 35])

  const layer3X = useTransform(smoothX, [-300, 300], [-60, 60])
  const layer3Y = useTransform(smoothY, [-300, 300], [-60, 60])

  useEffect(() => {
    // Detect mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    // Check reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mediaQuery.matches)
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    const handleMouseMove = (e: MouseEvent) => {
      if (mediaQuery.matches || window.innerWidth < 1024) return
      
      const width = window.innerWidth
      const height = window.innerHeight
      
      // Normalize coordinate offset around screen center (-300 to 300 range roughly)
      const x = (e.clientX - width / 2) / (width / 600)
      const y = (e.clientY - height / 2) / (height / 600)
      
      mouseX.set(x)
      mouseY.set(y)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('resize', checkMobile)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [mouseX, mouseY])

  // If user prefers reduced motion or is on small mobile screen, render optimized static/subtle styles
  const isInteractive = !isMobile && !reduceMotion

  return (
    <div className="relative w-full h-[350px] md:h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden rounded-card-custom select-none">
      {/* Background Gradient Base */}
      <div className="absolute inset-0 bg-gradient-to-tr from-sky-tint/50 via-pure-white to-sky-tint/30 z-0" />
      
      {/* Layer 1: Background grid/curves (Deep/Far Horizon) */}
      <motion.div 
        style={{
          x: isInteractive ? layer1X : 0,
          y: isInteractive ? layer1Y : 0
        }}
        className="absolute inset-0 flex items-center justify-center z-10 opacity-70"
      >
        <svg 
          viewBox="0 0 800 600" 
          fill="none" 
          className="w-[120%] h-[120%] max-w-none text-leaf-green/20"
        >
          {/* Conversive field rows / lines */}
          <path d="M400,600 C400,450 300,300 200,200" stroke="currentColor" strokeWidth="1.5" />
          <path d="M400,600 C400,450 350,300 300,200" stroke="currentColor" strokeWidth="1" />
          <path d="M400,600 C400,450 400,300 400,200" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M400,600 C400,450 450,300 500,200" stroke="currentColor" strokeWidth="1" />
          <path d="M400,600 C400,450 500,300 600,200" stroke="currentColor" strokeWidth="1.5" />
          
          {/* Concentric agricultural circular waves */}
          <circle cx="400" cy="600" r="400" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
          <circle cx="400" cy="600" r="300" stroke="currentColor" strokeWidth="1" />
          <circle cx="400" cy="600" r="200" stroke="currentColor" strokeWidth="0.75" strokeDasharray="6 6" />
        </svg>
      </motion.div>

      {/* Layer 2: Midground Agricultural Shapes and Data Nodes (Middle Horizon) */}
      <motion.div 
        style={{
          x: isInteractive ? layer2X : 0,
          y: isInteractive ? layer2Y : 0
        }}
        className="absolute inset-0 flex items-center justify-center z-20"
      >
        <svg 
          viewBox="0 0 800 600" 
          fill="none" 
          className="w-[110%] h-[110%] max-w-none"
        >
          {/* Connectivity lines */}
          <motion.path 
            d="M 180 320 L 320 200 L 480 250 L 620 180" 
            stroke="url(#line-grad)" 
            strokeWidth="2.5" 
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.path 
            d="M 320 200 L 380 380 L 520 400" 
            stroke="url(#line-grad-2)" 
            strokeWidth="1.5" 
            strokeLinecap="round"
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.4 }}
            transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatType: "reverse", delay: 0.5 }}
          />

          {/* Leaf / Seed Abstract Shapes as SVG paths */}
          <g transform="translate(180, 320) scale(0.8)">
            <circle cx="0" cy="0" r="10" fill="#e4f8ff" stroke="#12a5da" strokeWidth="2" />
            <circle cx="0" cy="0" r="4" className="fill-cyan-blue animate-pulse" />
          </g>
          <g transform="translate(320, 200) scale(0.9)">
            <path d="M 0,-15 C 10,-5 10,15 0,25 C -10,15 -10,-5 0,-15 Z" fill="#79c25c" fillOpacity="0.25" stroke="#79c25c" strokeWidth="2" />
            <circle cx="0" cy="5" r="5" fill="#134300" />
          </g>
          <g transform="translate(480, 250) scale(0.8)">
            <circle cx="0" cy="0" r="10" fill="#e4f8ff" stroke="#12a5da" strokeWidth="2" />
            <circle cx="0" cy="0" r="4" className="fill-cyan-blue animate-pulse" />
          </g>
          <g transform="translate(620, 180) scale(1)">
            <path d="M 0,-10 C 8,0 8,10 0,18 C -8,10 -8,0 0,-10 Z" fill="#79c25c" fillOpacity="0.25" stroke="#79c25c" strokeWidth="2" />
            <circle cx="0" cy="4" r="4" fill="#79c25c" />
          </g>

          <g transform="translate(380, 380) scale(0.7)">
            <circle cx="0" cy="0" r="10" fill="#e4f8ff" stroke="#12a5da" strokeWidth="2" />
            <circle cx="0" cy="0" r="4" className="fill-cyan-blue animate-pulse" />
          </g>
          
          <g transform="translate(520, 400) scale(0.8)">
            <circle cx="0" cy="0" r="10" fill="#e4f8ff" stroke="#79c25c" strokeWidth="2" />
            <circle cx="0" cy="0" r="4" className="fill-leaf-green animate-ping" style={{ animationDuration: '2s' }} />
          </g>

          <defs>
            <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#12a5da" />
              <stop offset="50%" stopColor="#79c25c" />
              <stop offset="100%" stopColor="#12a5da" />
            </linearGradient>
            <linearGradient id="line-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#79c25c" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#134300" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Layer 3: Foreground Floating Nodes (High Parallax) */}
      <motion.div 
        style={{
          x: isInteractive ? layer3X : 0,
          y: isInteractive ? layer3Y : 0
        }}
        className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
      >
        <div className="absolute top-[15%] left-[10%] w-6 h-6 md:w-8 md:h-8 flex items-center justify-center">
          <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-blue/20 animate-ping" />
          <div className="relative rounded-full h-3 w-3 md:h-4 md:w-4 bg-cyan-blue shadow-lifted-custom" />
        </div>
        
        <div className="absolute bottom-[20%] left-[25%] w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
          <span className="absolute inline-flex h-full w-full rounded-full bg-leaf-green/20 animate-ping" style={{ animationDelay: '0.7s' }} />
          <div className="relative rounded-full h-4 w-4 md:h-5 md:w-5 bg-leaf-green shadow-lifted-custom" />
        </div>

        <div className="absolute top-[25%] right-[15%] w-7 h-7 md:w-9 md:h-9 flex items-center justify-center">
          <span className="absolute inline-flex h-full w-full rounded-full bg-leaf-green/10 animate-ping" style={{ animationDelay: '1.2s' }} />
          <div className="relative rounded-full h-3 w-3 md:h-4 md:w-4 bg-leaf-green shadow-lifted-custom" />
        </div>

        <div className="absolute bottom-[28%] right-[8%] w-10 h-10 flex items-center justify-center">
          <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-blue/15 animate-ping" style={{ animationDelay: '0.3s' }} />
          <div className="relative rounded-full h-5 w-5 bg-cyan-blue shadow-lifted-custom" />
        </div>
      </motion.div>

      {/* Premium Glassmorphic Floating Panel (representing data capture card) */}
      <motion.div
        initial={reduceMotion ? { opacity: 0.9, y: 0 } : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-6 left-6 right-6 md:left-auto md:right-10 md:w-80 p-space-6 bg-pure-white/80 backdrop-blur-md border border-light-gray rounded-card-custom shadow-lifted-custom z-40 select-none hidden sm:block"
      >
        <div className="flex items-center gap-space-3">
          <div className="w-8 h-8 rounded-full bg-cyan-blue/10 flex items-center justify-center text-cyan-blue font-bold text-sm">
            %
          </div>
          <div>
            <h4 className="text-body-small font-semibold text-deep-forest-green">Real-time Soil Analytics</h4>
            <p className="text-caption text-muted-gray">Moisture: 42% · Nitrogen: Optimum</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
