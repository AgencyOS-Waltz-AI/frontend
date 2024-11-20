import { cn } from '@/lib/classMerge'
import Label from './Label'
import { ChangeEvent, HTMLInputTypeAttribute } from 'react'
import { cva, VariantProps } from 'class-variance-authority'
import FormError from './Forms/FormError'
import { FieldErrors } from 'react-hook-form'

export const inputStyles = cva('', {
  variants: {
    variant: {
      default: [
        'rounded-2xl bg-ui-lightGray px-4 py-[14px] text-base font-medium outline-none focus:border-blue-500'
      ],
      black: [
        'rounded-md bg-transparent px-4 py-[15px] text-base font-medium outline-none border border-gray-300 focus:border-ui-black'
      ]
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

export interface IInputProps extends VariantProps<typeof inputStyles> {
  type: HTMLInputTypeAttribute
  value: string
  onChange: (value: string) => void
  placeholder: string
  name: string
  disabled?: boolean
  id: string
  label?: string
  wrapperClassName?: string
  className?: string
  labelClassName?: string
  iconClassName?: string
  icon?: React.ElementType
  error?: string | FieldErrors<FormData>
}

export default function Input({
  placeholder,
  label,
  wrapperClassName,
  labelClassName,
  id,
  className,
  variant,
  onChange,
  disabled = false,
  icon: Icon,
  iconClassName,
  error,
  ...props
}: IInputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  return (
    <div className={cn('relative', wrapperClassName)}>
      {!!label && <Label text={label} className={labelClassName} />}
      <input
        id={id}
        placeholder={placeholder}
        className={cn(inputStyles({ variant }), 'w-full', className)}
        onChange={handleChange}
        {...props}
        disabled={disabled}
      />
      {Icon && (
        <Icon
          className={
            iconClassName
              ? iconClassName
              : 'absolute right-4 top-1/2 text-ui-gray'
          }
        />
      )}
      {!!error && <FormError wrapperClassName='mt-2' text={error} />}
    </div>
  )
}
