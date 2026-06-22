import React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
  size?: 'sm' | 'md' | 'lg'
  pill?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', pill = true, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-roboto font-medium transition-all-custom focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none active:scale-[0.98]'
    
    const variants = {
      primary: 'bg-cyan-blue text-pure-white hover:bg-cyan-blue/90 shadow-subtle hover:shadow-lifted-custom border border-transparent',
      secondary: 'bg-leaf-green text-pure-white hover:bg-leaf-green/90 shadow-subtle hover:shadow-lifted-custom border border-transparent',
      outline: 'border border-light-gray bg-pure-white hover:bg-light-gray/20 text-near-black hover:border-muted-gray',
      ghost: 'hover:bg-light-gray/30 text-near-black',
      link: 'text-cyan-blue underline-offset-4 hover:underline bg-transparent p-0 h-auto'
    }

    const sizes = {
      sm: 'h-9 px-space-6 text-caption',
      md: 'h-10 px-space-8 text-body-small',
      lg: 'h-12 px-space-9 text-body'
    }

    return (
      <button
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          pill ? 'rounded-full' : 'rounded-card',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'
