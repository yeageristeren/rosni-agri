import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AccordionItemProps {
  title: string
  children: React.ReactNode
  id: string
}

export const Accordion: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  return <div className={cn('space-y-space-4 w-full', className)}>{children}</div>
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ title, children, id }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-light-gray rounded-card bg-pure-white overflow-hidden shadow-subtle">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-space-6 text-left font-roboto font-medium text-body text-deep-forest-green hover:bg-sky-tint/20 transition-colors focus:outline-none"
        aria-expanded={isOpen}
      >
        <span>{title}</span>
        <ChevronDown
          className={cn(
            'w-5 h-5 text-muted-gray transition-transform duration-300',
            isOpen && 'transform rotate-180 text-cyan-blue'
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="p-space-6 pt-0 border-t border-light-gray/40 text-body-small text-muted-gray leading-relaxed font-roboto">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
