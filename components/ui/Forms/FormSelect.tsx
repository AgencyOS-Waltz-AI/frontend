import * as React from 'react'
import { forwardRef, useState, useEffect, useRef } from 'react'
import Label from '@/components/ui/Label'
import FormError from '@/components/ui/Forms/FormError'
import { FieldErrors, Controller, Control, FieldValues } from 'react-hook-form'
import { cn } from '@/lib/classMerge'
import { Check, ChevronDown } from 'lucide-react'

export interface IFormSelectProps {
  id: string
  label?: string
  options: { value: string; text: string }[]
  wrapperClassName?: string
  dropdownClassName?: string
  className?: string
  labelClassName?: string
  error?: string | FieldErrors<FormData>
  placeholder?: string
  disabled?: boolean
  control: Control<FieldValues>
  name: string
  isMulti?: boolean
  checkboxStyle?: boolean
  errorWrapperClassName?: string
  selectionStyle?: 'default' | 'checkbox' | 'radio'
}

const FormSelect = forwardRef<HTMLDivElement, IFormSelectProps>(
  (
    {
      label,
      wrapperClassName,
      labelClassName,
      id,
      className,
      dropdownClassName,
      options,
      error,
      placeholder = 'Select an option',
      disabled,
      control,
      name,
      isMulti = false,
      errorWrapperClassName,
      selectionStyle = 'default'
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false)
    const localRef = useRef<HTMLDivElement | null>(null)

    const setRefs = (node: HTMLDivElement) => {
      localRef.current = node
      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ;(ref as React.MutableRefObject<HTMLDivElement | null>).current = node
      }
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        localRef.current &&
        !localRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    useEffect(() => {
      document.addEventListener('click', handleClickOutside)
      return () => {
        document.removeEventListener('click', handleClickOutside)
      }
    }, [])

    const getDisplayValue = (
      value: string | string[],
      options: { value: string; text: string }[]
    ) => {
      if (!value) return placeholder
      if (Array.isArray(value)) {
        if (value.length === 0) return placeholder
        const selectedOptions = options.filter(opt => value.includes(opt.value))
        return selectedOptions.map(opt => opt.text).join(', ')
      }
      return options.find(opt => opt.value === value)?.text || placeholder
    }

    const renderSelectionIndicator = (
      option: { value: string; text: string },
      field: { value: string | string[] }
    ) => {
      const isSelected = Array.isArray(field.value)
        ? field.value.includes(option.value)
        : field.value === option.value

      if (selectionStyle === 'checkbox') {
        return (
          <div
            className={cn(
              'flex h-4 w-4 items-center justify-center rounded border border-gray-300',
              'gap-3',
              'hover:bg-[#EAF0FF]',
              isSelected && 'border-blue-500 bg-blue-500'
            )}
          >
            {isSelected && <Check className='h-3 w-3 text-white' />}
          </div>
        )
      }

      if (selectionStyle === 'radio') {
        return (
          <div className='flex h-4 w-4 items-center justify-center'>
            <div
              className={cn(
                'h-4 w-4 rounded-full border border-gray-300',
                'gap-3',
                'hover:bg-[#EAF0FF]',
                isSelected && 'border-2 border-blue-500'
              )}
            >
              {isSelected && (
                <div className='m-[2px] h-2 w-2 rounded-full bg-blue-500' />
              )}
            </div>
          </div>
        )
      }

      return null
    }

    return (
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className={cn('relative', wrapperClassName)} ref={setRefs}>
            {label && <Label text={label} className={labelClassName} />}
            <div
              id={id}
              className={cn(
                'flex w-full cursor-pointer items-center justify-between rounded-md border border-gray-300 p-3',
                disabled && 'cursor-not-allowed opacity-50',
                isOpen ? '!border-ui-black' : '',
                className
              )}
              onClick={() => !disabled && setIsOpen(!isOpen)}
            >
              <span
                className={`truncate ${getDisplayValue(field.value, options) === placeholder && 'text-neutral-500'}`}
              >
                {getDisplayValue(field.value, options)}
              </span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform',
                  isOpen && 'rotate-180'
                )}
              />
            </div>
            {isOpen && (
              <div
                className={cn(
                  'absolute z-10 mt-1 w-full rounded-md border border-gray-300 bg-white shadow-lg',
                  dropdownClassName
                )}
              >
                {options.map(option => (
                  <div
                    key={option.value}
                    className={cn(
                      'flex cursor-pointer items-center p-3 hover:bg-[#EAF0FF]',
                      'gap-2',
                      selectionStyle === 'default' &&
                        field.value === option.value &&
                        'bg-[#EAF0FF]'
                    )}
                    onClick={() => {
                      if (isMulti) {
                        const currentValue = Array.isArray(field.value)
                          ? field.value
                          : []
                        const newValue = currentValue.includes(option.value)
                          ? currentValue.filter(v => v !== option.value)
                          : [...currentValue, option.value]
                        field.onChange(newValue)
                      } else {
                        field.onChange(option.value)
                        setIsOpen(false)
                      }
                    }}
                  >
                    {renderSelectionIndicator(option, field)}
                    <span
                      className={cn(
                        'pl-2',
                        (Array.isArray(field.value)
                          ? field.value.includes(option.value)
                          : field.value === option.value) && 'text-[#2E6CFF]'
                      )}
                    >
                      {option.text}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {error && (
              <FormError
                wrapperClassName={`mt-2 ${errorWrapperClassName || ''}`}
                text={error}
              />
            )}
          </div>
        )}
      />
    )
  }
)

FormSelect.displayName = 'FormSelect'

export default FormSelect
