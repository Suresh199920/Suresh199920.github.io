import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

export type ButtonVariant = 'primary' | 'ghost' | 'subtle'
export type ButtonSize = 'sm' | 'md' | 'lg'

export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
) {
  return cn(
    'btn',
    {
      'btn-primary': variant === 'primary',
      'btn-ghost': variant === 'ghost',
      'bg-accent/10 text-accent hover:bg-accent/15': variant === 'subtle',
      'px-4 py-2 text-[13px]': size === 'sm',
      'px-5 py-2.5': size === 'md',
      'px-6 py-3 text-[15px]': size === 'lg',
    },
    className,
  )
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonStyles(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}
