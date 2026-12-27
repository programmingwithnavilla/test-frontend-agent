import { useId } from 'react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { Radio } from './Radio'
import type { RadioProps, RadioSize, RadioStatus } from './Radio'

export type RadioOrientation = 'horizontal' | 'vertical'

export interface RadioOption<Value extends string = string> extends Omit<
  RadioProps,
  'name' | 'value' | 'checked' | 'defaultChecked' | 'onChange'
> {
  value: Value
  label: ReactNode
}

export interface RadioGroupProps<Value extends string = string> extends Omit<
  ComponentPropsWithRef<'fieldset'>,
  'onChange' | 'defaultValue' | 'value' | 'children' | 'name'
> {
  options: readonly RadioOption<Value>[]
  name?: string
  label?: ReactNode
  value?: NoInfer<Value>
  defaultValue?: NoInfer<Value>
  onChange?: (value: NoInfer<Value>) => void
  size?: RadioSize
  status?: RadioStatus
  orientation?: RadioOrientation
  required?: boolean
}

export function RadioGroup<Value extends string>({
  options,
  name,
  label,
  value,
  defaultValue,
  onChange,
  size = 'medium',
  status = 'default',
  orientation = 'vertical',
  disabled,
  required,
  className,
  'aria-invalid': invalid,
  ...props
}: RadioGroupProps<Value>) {
  const id = useId()
  const groupName = name ?? id

  return (
    <fieldset
      {...props}
      className={['radio-group', className].filter(Boolean).join(' ')}
      disabled={disabled}
      aria-invalid={status === 'error' ? true : invalid}
    >
      {label != null && <legend>{label}</legend>}
      <div className="radio-options" data-orientation={orientation}>
        {options.map((option) => (
          <Radio
            {...option}
            key={option.value}
            name={groupName}
            disabled={disabled || option.disabled}
            required={required || option.required}
            size={option.size ?? size}
            status={status === 'error' ? status : option.status}
            aria-invalid={invalid ?? option['aria-invalid']}
            checked={value === undefined ? undefined : option.value === value}
            defaultChecked={
              value === undefined ? option.value === defaultValue : undefined
            }
            onChange={(event) => {
              if (event.currentTarget.checked) onChange?.(option.value)
            }}
          />
        ))}
      </div>
    </fieldset>
  )
}
