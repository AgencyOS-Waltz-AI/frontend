import * as React from 'react'
import { VariantProps } from 'class-variance-authority'
import Label from '@/components/ui/Label'
import { inputStyles } from '@/components/ui/Input'
import FormError from '@/components/ui/Forms/FormError'
import { FieldErrors } from 'react-hook-form'
import { cn } from '@/lib/classMerge'

export interface IFormTextAreaProps extends VariantProps<typeof inputStyles> {
  placeholder: string
  id: string
  label?: string
  wrapperClassName?: string
  className?: string
  labelClassName?: string
  error?: string | FieldErrors<FormData>
  disabled?: boolean
  errorWrapperClassName?: string
  isDummy?: boolean
  rows?: number
  value?: string
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>
}

const FormTextArea = React.forwardRef<HTMLTextAreaElement, IFormTextAreaProps>(
  (
    {
      placeholder,
      label,
      wrapperClassName,
      labelClassName,
      id,
      className,
      variant,
      error,
      disabled = false,
      errorWrapperClassName,
      isDummy = false,
      rows = 3,
      ...props
    },
    ref
  ) => {
    return (
      <div className={cn('relative', wrapperClassName)}>
        {label && <Label text={label} className={labelClassName} />}
        {!isDummy ? (
          <textarea
            id={id}
            ref={ref}
            placeholder={placeholder}
            rows={rows}
            className={cn(
              inputStyles({ variant }),
              'w-full',
              className,
              disabled && 'cursor-not-allowed opacity-50'
            )}
            disabled={disabled}
            {...props}
          />
        ) : (
          <div
            className={cn(
              inputStyles({ variant }),
              'w-full',
              className,
              'cursor-not-allowed opacity-50'
            )}
          >
            {placeholder}
          </div>
        )}
        {error && (
          <FormError
            wrapperClassName={`mt-2 ${errorWrapperClassName || ''}`}
            text={error}
          />
        )}
      </div>
    )
  }
)

FormTextArea.displayName = 'FormTextArea'

export default FormTextArea
