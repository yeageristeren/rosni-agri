import React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'accent'
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'primary',
  ...props
}) => {
  const variants = {
    primary: 'bg-cyan-blue/10 text-cyan-blue border border-cyan-blue/20',
    secondary: 'bg-leaf-green/10 text-leaf-green border border-leaf-green/20',
    accent: 'bg-sky-tint text-deep-forest-green border border-cyan-blue/10',
    outline: 'border border-light-gray text-muted-gray'
  }

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold font-roboto select-none transition-colors focus:outline-none',
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
