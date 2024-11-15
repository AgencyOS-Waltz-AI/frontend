import * as React from 'react'
import Label from '@/components/ui/Label'
import FormError from '@/components/ui/Forms/FormError'
import { FieldErrors, Controller, Control } from 'react-hook-form'
import { cn } from '@/lib/classMerge'
import { useState, useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'

export interface IFormSelectProps {
  id: string
  label?: string
  options: { value: string; text: string }[]
  wrapperClassName?: string
  className?: string
  labelClassName?: string
  error?: string | FieldErrors<FormData>
  placeholder?: string
  disabled?: boolean
  control: Control
  name: string
}

const FormSelect = ({
  label,
  wrapperClassName,
  labelClassName,
  id,
  className,
  options,
  error,
  placeholder = 'Select an option',
  disabled,
  control,
  name
}: IFormSelectProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const selectRef = useRef<HTMLDivElement | null>(null)

  const handleClickOutside = (event: MouseEvent) => {
    if (
      selectRef.current &&
      !selectRef.current.contains(event.target as Node)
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

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div className={cn('relative', wrapperClassName)} ref={selectRef}>
          {!!label && <Label text={label} className={labelClassName} />}
          <div
            id={id}
            className={cn(
              'flex w-full cursor-pointer items-center justify-between rounded-md border border-gray-300 p-3',
              disabled && 'cursor-not-allowed opacity-50',
              className
            )}
            onClick={() => !disabled && setIsOpen(!isOpen)}
          >
            <span>
              {field.value
                ? options.find(opt => opt.value === field.value)?.text
                : placeholder}
            </span>
            <ChevronDown
              className={cn(
                'h-4 w-4 transition-transform',
                isOpen && 'rotate-180'
              )}
            />
          </div>
          {isOpen && (
            <div className='absolute z-10 mt-1 w-full rounded-md border border-gray-300 bg-white shadow-lg'>
              {options.map(option => (
                <div
                  key={option.value}
                  className={cn(
                    'cursor-pointer p-3 hover:bg-gray-100',
                    field.value === option.value && 'bg-gray-200'
                  )}
                  onClick={() => {
                    field.onChange(option.value)
                    setIsOpen(false)
                  }}
                >
                  {option.text}
                </div>
              ))}
            </div>
          )}
          {!!error && <FormError wrapperClassName='mt-2' text={error} />}
        </div>
      )}
    />
  )
}

export default FormSelect
