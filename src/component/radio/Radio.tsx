import { useId } from 'react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import './radio.css'

export type RadioSize = 'small' | 'medium' | 'large'
export type RadioStatus = 'default' | 'error'

export interface RadioProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'size' | 'value'
> {
  value?: string
  size?: RadioSize
  status?: RadioStatus
  label?: ReactNode
  description?: ReactNode
}

export function Radio({
  id,
  size = 'medium',
  status = 'default',
  label,
  description,
  className,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: RadioProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const descriptionId =
    description == null ? undefined : `${inputId}-description`
  return (
    <div className="radio" data-size={size} data-status={status}>
      <input
        {...props}
        id={inputId}
        type="radio"
        className={['radio-input', className].filter(Boolean).join(' ')}
        aria-invalid={status === 'error' ? true : invalid}
        aria-describedby={
          [describedBy, descriptionId].filter(Boolean).join(' ') || undefined
        }
      />
      <div className="radio-content">
        {label != null && <label htmlFor={inputId}>{label}</label>}
        {descriptionId && (
          <div id={descriptionId} className="radio-description">
            {description}
          </div>
        )}
      </div>
    </div>
  )
}
