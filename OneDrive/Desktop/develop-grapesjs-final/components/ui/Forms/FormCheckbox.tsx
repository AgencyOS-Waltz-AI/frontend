import { FieldErrors } from 'react-hook-form'
import FormError from '@/components/ui/Forms/FormError'
import React from 'react'
import { cn } from '@/lib/classMerge'

interface IFormCheckboxProps {
  id: string
  text: string
  className?: string
  wrapperClassName?: string
  labelClassName?: string
  error?: string | FieldErrors<FormData>
  disabled?: boolean
}

const FormCheckbox = React.forwardRef<HTMLInputElement, IFormCheckboxProps>(
  (
    {
      id,
      text,
      className,
      wrapperClassName,
      labelClassName,
      error,
      disabled,
      ...props
    }: IFormCheckboxProps,
    ref
  ) => {
    return (
      <div className={cn('', wrapperClassName)}>
        <div className='flex items-baseline'>
          <input
            type='checkbox'
            id={id}
            ref={ref}
            disabled={disabled}
            className={cn('relative top-0.5', className)}
            {...props}
          />
          <label
            htmlFor={id}
            className={cn('text-sm text-gray-700', labelClassName)}
          >
            {text}
          </label>
        </div>
        {!!error && <FormError wrapperClassName='mt-2' text={error} />}
      </div>
    )
  }
)

FormCheckbox.displayName = 'FormCheckbox'

export default FormCheckbox
