import { cn } from '@/utils/utils'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

export type IPhoneInputProps = {
  value?: string
  id?: string
  placeholder?: string
  required?: boolean
  className?: string
  name?: string
  disabled?: boolean
  onChange: (value: string) => void
  defaultCountry?: string
  error?: string
}

function BasePhoneInput({
  name,
  className = '',
  onChange,
  value,
  defaultCountry = 'us',
  error,
  ...rest
}: IPhoneInputProps) {
  return (
    <>
      <PhoneInput
        {...rest}
        value={value ? value.trim().replace(/^\+?/, '+') : undefined}
        enableSearch
        disableSearchIcon
        country={defaultCountry}
        inputProps={{
          name: name,
          required: rest.required,
          placeholder: rest.placeholder
        }}
        onChange={value => {
          onChange(`+${value}`)
        }}
        containerClass={cn(
          'hover:border-emphasis dark:focus:border-emphasis border-default !bg-default rounded-md border outline-none focus:border-blue-500 disabled:cursor-not-allowed',
          className
        )}
        inputClass='focus:ring-0 !bg-ui-lightGray rounded-2xl text-base font-medium placeholder:text-muted'
        buttonClass='text-emphasis !bg-default hover:!bg-emphasis'
        searchClass='!text-default !bg-default hover:!bg-emphasis'
        dropdownClass='!text-default !bg-default'
        inputStyle={{ width: 'inherit', border: 0 }}
        searchStyle={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          padding: '6px 12px',
          gap: '8px',
          width: '296px',
          height: '28px',
          marginLeft: '-4px'
        }}
        dropdownStyle={{ width: 'max-content' }}
      />
      {error && <div className='mt-1 text-xs text-red-500'>{error}</div>}
    </>
  )
}

export default BasePhoneInput
