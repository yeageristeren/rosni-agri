import React, { createContext, useContext, useState } from 'react'
import { cn } from '@/lib/utils'

const TabsContext = createContext<{
  activeTab: string
  setActiveTab: (val: string) => void
} | null>(null)

export const Tabs: React.FC<{ defaultValue: string; children: React.ReactNode; className?: string }> = ({
  defaultValue,
  children,
  className
}) => {
  const [activeTab, setActiveTab] = useState(defaultValue)
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={cn('w-full', className)}>{children}</div>
    </TabsContext.Provider>
  )
}

export const TabsList: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  return (
    <div className={cn('inline-flex items-center justify-center rounded-full bg-light-gray/60 p-1 border border-light-gray/40 shadow-subtle', className)}>
      {children}
    </div>
  )
}

export const TabsTrigger: React.FC<{ value: string; children: React.ReactNode; className?: string }> = ({
  value,
  children,
  className
}) => {
  const context = useContext(TabsContext)
  if (!context) throw new Error('TabsTrigger must be used within Tabs')
  const { activeTab, setActiveTab } = context
  const isActive = activeTab === value

  return (
    <button
      onClick={() => setActiveTab(value)}
      type="button"
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-full px-space-6 py-2 text-body-small font-medium font-roboto transition-all duration-200 select-none focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
        isActive 
          ? 'bg-cyan-blue text-pure-white shadow-card' 
          : 'text-muted-gray hover:text-near-black hover:bg-light-gray/30',
        className
      )}
    >
      {children}
    </button>
  )
}

export const TabsContent: React.FC<{ value: string; children: React.ReactNode; className?: string }> = ({
  value,
  children,
  className
}) => {
  const context = useContext(TabsContext)
  if (!context) throw new Error('TabsContent must be used within Tabs')
  const { activeTab } = context
  if (activeTab !== value) return null

  return (
    <div className={cn('mt-space-6 focus-visible:outline-none', className)}>
      {children}
    </div>
  )
}
