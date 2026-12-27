import type { ComponentPropsWithRef, ReactNode } from 'react'
import './button.css'

export type ButtonVariant =
  'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link'
export type ButtonSize = 'small' | 'medium' | 'large'

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
  startIcon?: ReactNode
  endIcon?: ReactNode
  loading?: boolean
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'medium',
  type = 'button',
  startIcon,
  endIcon,
  loading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  'aria-busy': ariaBusy,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={['button', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-size={size}
      data-full-width={fullWidth || undefined}
      data-loading={loading || undefined}
      disabled={disabled || loading}
      aria-busy={loading || ariaBusy}
    >
      {loading && <span className="button-spinner" aria-hidden="true" />}
      {!loading && startIcon != null && (
        <span className="button-icon" aria-hidden="true">
          {startIcon}
        </span>
      )}
      {children}
      {endIcon != null && (
        <span className="button-icon" aria-hidden="true">
          {endIcon}
        </span>
      )}
    </button>
  )
}
