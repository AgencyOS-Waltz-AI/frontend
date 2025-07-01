import * as React from 'react'
import { forwardRef, useState, useEffect, useRef } from 'react'
import Label from '@/components/ui/Label'
import FormError from '@/components/ui/Forms/FormError'
import { FieldErrors, Controller, Control, FieldValues } from 'react-hook-form'
import { cn } from '@/lib/classMerge'
import { Check, ChevronDown, X, Minus } from 'lucide-react'
import { LucideIcon } from 'lucide-react'

export interface IFormSelectProps {
  id: string
  label?: string
  options: {
    value: string
    text: string
    icon?: LucideIcon
    isIntermediate?: boolean
  }[]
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
  errorWrapperClassName?: string
  selectionStyle?: 'default' | 'checkbox' | 'radio' | 'chip'
  renderSelectedValue?: (option: {
    value: string
    text: string
    icon?: LucideIcon
  }) => React.ReactNode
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
      selectionStyle = 'default',
      renderSelectedValue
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
      opts: { value: string; text: string; icon?: LucideIcon }[]
    ) => {
      if (!value || (Array.isArray(value) && value.length === 0)) {
        return placeholder
      }
      if (Array.isArray(value)) {
        const selectedOptions = opts.filter(opt => value.includes(opt.value))
        return selectedOptions.map(opt => opt.text).join(', ')
      }
      return opts.find(opt => opt.value === value)?.text || placeholder
    }

    const renderSelectionIndicator = (
      option: {
        value: string
        text: string
        icon?: LucideIcon
        isIntermediate?: boolean
      },
      fieldValue: string | string[]
    ) => {
      const isSelected = Array.isArray(fieldValue)
        ? fieldValue.includes(option.value)
        : fieldValue === option.value
      if (selectionStyle === 'checkbox') {
        return (
          <div
            className={cn(
              'flex h-4 w-4 items-center justify-center rounded border border-gray-300',
              'gap-3',
              'bg-gray-50',
              'focus:outline-none focus:ring-2 focus:ring-primary-700/20',
              !isSelected && ['hover:bg-gray-50', 'focus:border-primary-700'],
              isSelected && [
                'border-2 border-primary-500 bg-primary-500',
                'hover:border-primary-400',
                'focus:border-primary-700 focus:bg-primary-500'
              ],
              'flex items-center justify-center'
            )}
            tabIndex={0}
          >
            {isSelected &&
              (option.isIntermediate ? (
                <Minus className='h-3 w-3 text-white' />
              ) : (
                <Check className='h-3 w-3 text-white' />
              ))}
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
                'bg-gray-50',
                'focus:outline-none focus:ring-2 focus:ring-primary-700/20',
                !isSelected && ['hover:bg-gray-50', 'focus:border-primary-700'],
                isSelected && [
                  'border-2 border-primary-500 bg-primary-500',
                  'hover:border-primary-400',
                  'focus:border-primary-700 focus:bg-primary-500'
                ],
                'flex items-center justify-center'
              )}
              tabIndex={0}
            >
              {isSelected && (
                <div className='h-1.5 w-1.5 rounded-full bg-[#fff]' />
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
        render={({ field }) => {
          const { value, onChange } = field
          const removeChip = (val: string) => {
            if (Array.isArray(value)) {
              onChange(value.filter(v => v !== val))
            }
          }
          const toggleMultiValue = (optionValue: string) => {
            const currentValue = Array.isArray(value) ? value : []
            const newValue = currentValue.includes(optionValue)
              ? currentValue.filter(v => v !== optionValue)
              : [...currentValue, optionValue]
            onChange(newValue)
          }
          const selectOption = (optionValue: string) => {
            if (isMulti) {
              toggleMultiValue(optionValue)
            } else {
              onChange(optionValue)
              setIsOpen(false)
            }
          }
          const isChipMode = isMulti && selectionStyle === 'chip'
          const isPlaceholder =
            (!value || (Array.isArray(value) && value.length === 0)) &&
            !isChipMode
          return (
            <div className={cn('relative', wrapperClassName)} ref={setRefs}>
              {label && <Label text={label} className={labelClassName} />}
              <div
                id={id}
                className={cn(
                  'flex w-full cursor-pointer items-center rounded-md border border-gray-300 p-3',
                  disabled && 'cursor-not-allowed opacity-50',
                  isOpen ? '!border-ui-black' : '',
                  className
                )}
                onClick={() => !disabled && setIsOpen(!isOpen)}
              >
                {isChipMode ? (
                  <div className='flex w-full flex-wrap items-center gap-2'>
                    {Array.isArray(value) && value.length > 0 ? (
                      value.map(val => {
                        const foundOption = options.find(o => o.value === val)
                        return (
                          <span
                            key={val}
                            className='inline-flex items-center rounded-full bg-[#E0F4FF] px-3 py-1 text-xs font-semibold text-[#3762D0]'
                          >
                            {foundOption?.text || val}
                            <X
                              className='ml-2 h-3 w-3 cursor-pointer text-[#3762D0]'
                              onClick={e => {
                                e.stopPropagation()
                                removeChip(val)
                              }}
                            />
                          </span>
                        )
                      })
                    ) : (
                      <span className='text-neutral-500'>{placeholder}</span>
                    )}
                  </div>
                ) : (
                  <span
                    className={cn(
                      'truncate',
                      isPlaceholder && 'text-neutral-500'
                    )}
                  >
                    {renderSelectedValue
                      ? renderSelectedValue(
                          options.find(opt => opt.value === value) || {
                            value: '',
                            text: ''
                          }
                        )
                      : getDisplayValue(value, options)}
                  </span>
                )}
                <ChevronDown
                  className={cn(
                    'ml-auto h-4 w-4 transition-transform',
                    isOpen && 'rotate-180'
                  )}
                />
              </div>
              {isOpen && (
                <div
                  className={cn(
                    'absolute z-10 mt-1 max-h-[200px] w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg',
                    dropdownClassName
                  )}
                >
                  {options.map(option => {
                    const isSelected = Array.isArray(value)
                      ? value.includes(option.value)
                      : value === option.value
                    return (
                      <div
                        key={option.value}
                        className={cn(
                          'flex cursor-pointer items-center p-3 hover:bg-[#fff0eb]',
                          'gap-2',
                          selectionStyle === 'default'
                            ? value === option.value && 'bg-[#EAF0FF]'
                            : isSelected && 'bg-[#fff0eb]'
                        )}
                        onClick={e => {
                          e.stopPropagation()
                          if (!disabled) {
                            selectOption(option.value)
                          }
                        }}
                      >
                        {renderSelectionIndicator(option, value)}
                        {option.icon && (
                          <option.icon className='h-4 w-4 text-gray-500' />
                        )}
                        <span
                          className={cn('pl-2', isSelected && 'text-[#5C6167]')}
                        >
                          {option.text}
                        </span>
                      </div>
                    )
                  })}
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
        }}
      />
    )
  }
)

FormSelect.displayName = 'FormSelect'
export default FormSelect
