import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  UseFormRegister
} from 'react-hook-form'
import Label from '@/components/ui/Label'
import FormError from '@/components/ui/Forms/FormError'
import { cn } from '@/lib/classMerge'
import { Check } from 'lucide-react'
import FormInput from './FormInput'

interface IFormRadioGroupProps {
  id: string
  label?: string
  options: { value: string; text: string }[]
  wrapperClassName?: string
  labelClassName?: string
  error?: string | FieldErrors<FormData>
  disabled?: boolean
  control: Control<FieldValues>
  name: string
  register: UseFormRegister<FieldValues>
}

const FormRadioGroup: React.FC<IFormRadioGroupProps> = ({
  id,
  label,
  options,
  wrapperClassName,
  labelClassName,
  error,
  disabled,
  control,
  name,
  register
}: IFormRadioGroupProps) => {
  return (
    <div className={cn('flex flex-col', wrapperClassName)}>
      {label && <Label text={label} className={labelClassName} />}
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className='mt-2 space-y-2'>
            {options.map(option => (
              <label
                key={option.value}
                className={cn(
                  'flex cursor-pointer items-center space-x-2',
                  disabled && 'cursor-not-allowed opacity-50'
                )}
              >
                <div
                  className={cn(
                    'flex h-5 w-5 items-center justify-center rounded-md border border-gray-300',
                    field.value === option.value
                      ? 'border-orange-500 bg-orange-500 text-white'
                      : 'bg-white',
                    'hover:bg-gray-100'
                  )}
                >
                  {field.value === option.value && (
                    <Check className='h-4 w-4' />
                  )}
                </div>
                <input
                  type='radio'
                  id={`${id}-${option.value}`}
                  value={option.value}
                  checked={field.value === option.value}
                  onChange={() => field.onChange(option.value)}
                  disabled={disabled}
                  className='hidden'
                />
                <span className='text-sm text-gray-700'>{option.text}</span>
                {option.value.toLowerCase() === 'other' && (
                  <FormInput
                    type={'text'}
                    placeholder={'Please Specify'}
                    id={'form-radio-group-input-other-option'}
                    disabled={
                      disabled || field.value?.toLowerCase() !== 'other'
                    }
                    variant={'plain'}
                    className='!py-1.5'
                    wrapperClassName='w-full'
                    {...register('otherReason')}
                  />
                )}
              </label>
            ))}
          </div>
        )}
      />
      {error && <FormError text={error} className='mt-2' />}
    </div>
  )
}

export default FormRadioGroup
