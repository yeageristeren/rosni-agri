import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Activity, Globe, MessageSquare } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSolutionsDropdownOpen, setIsSolutionsDropdownOpen] = useState(false)
  const location = useLocation()

  // Track scroll position for transparent -> solid transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menus on path change
  useEffect(() => {
    setIsMobileMenuOpen(false)
    setIsSolutionsDropdownOpen(false)
  }, [location.pathname])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Solutions', path: '/solutions', hasDropdown: true },
    { name: 'Impact', path: '/impact' },
    { name: 'Careers', path: '/careers' },
    { name: 'News', path: '/news' },
  ]

  const solutionsSubmenu = [
    { name: 'Farm Intelligence', desc: 'Data-driven crop analytics & monitoring', path: '/solutions#farm-intelligence', icon: Activity },
    { name: 'Agri Marketplace', desc: 'Direct supply chain & market linkages', path: '/solutions#marketplace', icon: Globe },
    { name: 'Farmer Advisory', desc: 'Local weather, soil, and yield guidance', path: '/solutions#advisory', icon: MessageSquare }
  ]

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-roboto select-none',
        isScrolled 
          ? 'bg-pure-white/95 backdrop-blur-md border-b border-light-gray shadow-subtle py-3' 
          : 'bg-transparent py-5'
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-space-2 group">
          <div className="w-10 h-10 rounded-full bg-cyan-blue flex items-center justify-center text-pure-white font-black text-xl shadow-subtle group-hover:shadow-card-hover transition-all">
            R
          </div>
          <div>
            <span className="text-body-large font-bold tracking-tight text-deep-forest-green group-hover:text-cyan-blue transition-colors">
              ROSNI
            </span>
            <span className="text-xs block leading-none font-medium text-leaf-green">AGRITECH</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-space-8">
          {navLinks.map((link) => {
            if (link.hasDropdown) {
              return (
                <div 
                  key={link.name} 
                  className="relative"
                  onMouseEnter={() => setIsSolutionsDropdownOpen(true)}
                  onMouseLeave={() => setIsSolutionsDropdownOpen(false)}
                >
                  <button
                    className={cn(
                      'flex items-center gap-1 font-medium text-body-small transition-colors py-2 focus:outline-none',
                      location.pathname.startsWith('/solutions')
                        ? 'text-cyan-blue'
                        : 'text-near-black hover:text-cyan-blue'
                    )}
                  >
                    {link.name}
                    <ChevronDown className={cn('w-4 h-4 transition-transform duration-200', isSolutionsDropdownOpen && 'transform rotate-180')} />
                  </button>
                  
                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {isSolutionsDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 w-80 bg-pure-white rounded-card-custom border border-light-gray shadow-overlay-custom p-space-6 grid gap-space-4"
                      >
                        {solutionsSubmenu.map((sub) => {
                          const Icon = sub.icon
                          return (
                            <Link
                              key={sub.name}
                              to={sub.path}
                              className="flex items-start gap-space-4 p-space-3 rounded-md hover:bg-sky-tint/40 transition-colors group"
                            >
                              <div className="w-8 h-8 rounded-full bg-cyan-blue/10 flex items-center justify-center text-cyan-blue group-hover:bg-cyan-blue group-hover:text-pure-white transition-all">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="text-body-small font-semibold text-deep-forest-green">{sub.name}</h4>
                                <p className="text-caption text-muted-gray line-clamp-1">{sub.desc}</p>
                              </div>
                            </Link>
                          )
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            }

            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  'font-medium text-body-small transition-colors py-2',
                  isActive ? 'text-cyan-blue' : 'text-near-black hover:text-cyan-blue'
                )}
              >
                {link.name}
              </Link>
            )
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Link to="/contact">
            <Button variant="primary" size="sm">
              Get in Touch
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-near-black hover:text-cyan-blue transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 top-[60px] bg-near-black/30 backdrop-blur-sm z-40 lg:hidden"
            />
            {/* Drawer sheet */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-[60px] bottom-0 w-80 bg-pure-white border-l border-light-gray shadow-lifted-custom z-50 p-space-8 lg:hidden flex flex-col gap-space-6"
            >
              <div className="flex flex-col gap-space-4">
                {navLinks.map((link) => {
                  if (link.hasDropdown) {
                    return (
                      <div key={link.name} className="flex flex-col">
                        <button
                          onClick={() => setIsSolutionsDropdownOpen(!isSolutionsDropdownOpen)}
                          className="flex justify-between items-center py-2 font-medium text-body text-near-black border-b border-light-gray/30 text-left focus:outline-none"
                        >
                          <span>{link.name}</span>
                          <ChevronDown className={cn('w-4 h-4 transition-transform duration-200', isSolutionsDropdownOpen && 'transform rotate-180')} />
                        </button>
                        
                        {/* Submenu drawer */}
                        <div className={cn('pl-space-4 overflow-hidden transition-all duration-300', isSolutionsDropdownOpen ? 'max-h-60 mt-2' : 'max-h-0')}>
                          {solutionsSubmenu.map((sub) => (
                            <Link
                              key={sub.name}
                              to={sub.path}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block py-2 text-body-small text-muted-gray hover:text-cyan-blue"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )
                  }

                  const isActive = location.pathname === link.path
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        'block py-2 font-medium text-body border-b border-light-gray/30',
                        isActive ? 'text-cyan-blue' : 'text-near-black'
                      )}
                    >
                      {link.name}
                    </Link>
                  )
                })}
              </div>

              <div className="mt-auto">
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="primary" className="w-full">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
