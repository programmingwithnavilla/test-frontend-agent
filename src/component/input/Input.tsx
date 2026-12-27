import { useId, useState } from 'react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import './input.css'

export type InputType =
  'text' | 'password' | 'email' | 'number' | 'search' | 'tel' | 'url'
export type InputSize = 'small' | 'medium' | 'large'
export type InputStatus = 'default' | 'error' | 'success'

export interface InputProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'size'
> {
  type?: InputType
  size?: InputSize
  status?: InputStatus
  label?: ReactNode
  description?: ReactNode
  errorMessage?: string
  startIcon?: ReactNode
  endIcon?: ReactNode
}

export function Input({
  id,
  type = 'text',
  size = 'medium',
  status = 'default',
  label,
  description,
  errorMessage,
  startIcon,
  endIcon,
  disabled,
  readOnly,
  className,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const descriptionId = `${inputId}-description`
  const errorId = `${inputId}-error`
  const [passwordVisible, setPasswordVisible] = useState(false)
  const invalid = Boolean(errorMessage) || status === 'error'
  const effectiveStatus = invalid ? 'error' : status
  const descriptions = [
    describedBy,
    description != null && descriptionId,
    errorMessage && errorId,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="input-field" data-size={size} data-status={effectiveStatus}>
      {label != null && <label htmlFor={inputId}>{label}</label>}
      <div
        className="input-control"
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
      >
        {startIcon != null && (
          <span className="input-icon" aria-hidden="true">
            {startIcon}
          </span>
        )}
        <input
          {...props}
          id={inputId}
          className={['input-element', className].filter(Boolean).join(' ')}
          type={type === 'password' && passwordVisible ? 'text' : type}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={invalid ? true : ariaInvalid}
          aria-describedby={descriptions || undefined}
        />
        {endIcon != null && (
          <span className="input-icon" aria-hidden="true">
            {endIcon}
          </span>
        )}
        {type === 'password' && (
          <button
            type="button"
            className="input-password-toggle"
            disabled={disabled}
            aria-label={passwordVisible ? 'Hide password' : 'Show password'}
            aria-controls={inputId}
            onClick={() => setPasswordVisible((visible) => !visible)}
          >
            {passwordVisible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {description != null && (
        <div id={descriptionId} className="input-description">
          {description}
        </div>
      )}
      {errorMessage && (
        <div id={errorId} className="input-error" role="alert">
          {errorMessage}
        </div>
      )}
    </div>
  )
}
