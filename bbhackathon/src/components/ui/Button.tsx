import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', children, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-mono font-semibold rounded transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer border-0 outline-none'

    const variants = {
      primary:
        'bg-[#00F5C4] text-black hover:bg-[#00d4aa] active:scale-95',
      secondary:
        'bg-[#1a2235] text-[#e2e8f0] border border-[#1e2a3b] hover:border-[#00F5C4] hover:text-[#00F5C4]',
      danger:
        'bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/40 hover:bg-[#EF4444]/25',
      ghost:
        'bg-transparent text-[#94a3b8] hover:text-[#e2e8f0]',
    }

    const sizes = {
      sm: 'text-xs px-3 py-1.5',
      md: 'text-sm px-4 py-2',
      lg: 'text-base px-6 py-3',
    }

    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  },
)
Button.displayName = 'Button'
