import { IFormFieldProps } from '@/components/calcom/types/booking'
import { getLocationText } from '@/components/calcom/utils/commonUtils'
import Button from '@/components/ui/Button'
import FormTextArea from '@/components/ui/Forms/FormTextArea'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import BasePhoneInput from '@/components/ui/PhoneInput'
import { cn } from '@/utils/utils'
import { MapPin, User, X } from 'lucide-react'

export const FormField = ({
  field,
  formData,
  errors,
  booking,
  disableAllFields,
  rescheduleBooking,
  onInputChange,
  onGuestChange,
  onAddGuest,
  onRemoveGuest
}: IFormFieldProps) => {
  // For reschedule bookings, enable location and guest fields, disable others
  const isReschedule = !!rescheduleBooking
  const shouldDisableField =
    disableAllFields &&
    !(
      isReschedule &&
      (field.type === 'radioInput' || field.type === 'multiemail')
    )

  const renderFieldContent = () => {
    switch (field.type) {
      case 'name':
        return (
          <Input
            id={`booking-${field.name}`}
            name={field.name}
            type='text'
            className={cn(
              'w-full rounded border px-3 py-2 text-base',
              shouldDisableField && 'cursor-not-allowed opacity-50'
            )}
            value={(formData[field.name] as string) || ''}
            onChange={value => onInputChange(field.name, value)}
            placeholder={field.defaultPlaceholder || ''}
            disabled={shouldDisableField}
          />
        )

      case 'email':
        return (
          <Input
            id={`booking-${field.name}`}
            name={field.name}
            type='email'
            className={cn(
              'w-full rounded border px-3 py-2 text-base',
              shouldDisableField && 'cursor-not-allowed opacity-50'
            )}
            value={(formData[field.name] as string) || ''}
            onChange={value => onInputChange(field.name, value)}
            placeholder={field.defaultPlaceholder || ''}
            disabled={shouldDisableField}
          />
        )

      case 'radioInput':
        if (
          field.getOptionsAt === 'locations' &&
          booking.singleEvent?.locations
        ) {
          return (
            <div className='mt-1 flex flex-col gap-2'>
              {booking.singleEvent.locations.length === 1 ? (
                <div className='flex items-center gap-2 text-base font-semibold text-gray-700'>
                  <MapPin className='h-4 w-4 text-gray-400' />
                  {getLocationText(booking.singleEvent.locations[0].type)}
                </div>
              ) : (
                booking.singleEvent.locations.map(loc => (
                  <div
                    key={loc.type}
                    className='group flex cursor-pointer items-center gap-2'
                    onClick={() => {
                      if (!shouldDisableField)
                        onInputChange(field.name, loc.type)
                    }}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${formData[field.name] === loc.type ? 'border-orange-500 bg-orange-500' : 'border-gray-300 bg-white'} `}
                    >
                      {formData[field.name] === loc.type && (
                        <span className='block h-2.5 w-2.5 rounded-full bg-white' />
                      )}
                    </span>
                    <Input
                      type='radio'
                      id={`location-${loc.type}`}
                      name={field.name}
                      value={loc.type}
                      onChange={() => onInputChange(field.name, loc.type)}
                      className='hidden'
                      disabled={shouldDisableField}
                      placeholder=''
                    />
                    <span
                      className={`text-base font-semibold ${formData[field.name] === loc.type ? 'text-black' : 'font-normal text-gray-400'}`}
                    >
                      {getLocationText(loc.type)}
                    </span>
                  </div>
                ))
              )}
              {/* Conditional fields after radio group */}
              {formData[field.name] === 'attendeeInPerson' && (
                <div className='mt-2'>
                  <Input
                    id='attendeeInPersonAddress'
                    name='attendeeInPersonAddress'
                    type='text'
                    className='w-full rounded border px-3 py-2 text-base'
                    value={formData.attendeeInPersonAddress || ''}
                    onChange={value =>
                      onInputChange('attendeeInPersonAddress', value)
                    }
                    placeholder='Enter address'
                    disabled={shouldDisableField}
                  />
                  {errors.attendeeInPersonAddress && (
                    <div className='mt-1 text-xs text-red-500'>
                      {errors.attendeeInPersonAddress}
                    </div>
                  )}
                </div>
              )}
              {formData[field.name] === 'phone' && (
                <div className='mt-2'>
                  <BasePhoneInput
                    id='phoneNumber'
                    name='phoneNumber'
                    value={formData.phoneNumber || ''}
                    onChange={value => onInputChange('phoneNumber', value)}
                    placeholder='Enter phone number'
                    disabled={shouldDisableField}
                    error={errors.phoneNumber}
                  />
                </div>
              )}
              {formData[field.name] === 'somewhereElse' && (
                <div className='mt-2'>
                  <Input
                    id='somewhereElseLocation'
                    name='somewhereElseLocation'
                    type='text'
                    className='w-full rounded border px-3 py-2 text-base'
                    value={formData.somewhereElseLocation || ''}
                    onChange={value =>
                      onInputChange('somewhereElseLocation', value)
                    }
                    placeholder='Any location'
                    disabled={shouldDisableField}
                  />
                  {errors.somewhereElseLocation && (
                    <div className='mt-1 text-xs text-red-500'>
                      {errors.somewhereElseLocation}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        }
        return null

      case 'textarea':
        return (
          <FormTextArea
            id={`booking-${field.name}`}
            className='w-full rounded border px-3 py-2 text-base'
            placeholder={(field.defaultPlaceholder || '').split('_').join(' ')}
            value={(formData[field.name] as string) || ''}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              onInputChange(field.name, e.target.value)
            }
            rows={3}
            disabled={shouldDisableField}
          />
        )

      case 'multiemail':
        return (
          <div className='flex w-full flex-col gap-2'>
            {(formData[field.name] as string[]).length > 0 &&
              (formData[field.name] as string[]).map(
                (guest: string, idx: number) => (
                  <div key={idx} className='flex w-full items-center gap-2'>
                    <div className='flex-1'>
                      <Input
                        type='email'
                        placeholder={field.defaultPlaceholder || ''}
                        name={`${field.name}_${idx}`}
                        id={`${field.name}_${idx}`}
                        value={guest}
                        onChange={value => onGuestChange(idx, value)}
                        className='w-full rounded border px-3 py-2 text-base'
                        disabled={shouldDisableField}
                      />
                    </div>
                    <Button
                      type='button'
                      className='flex-shrink-0 text-gray-400'
                      onClick={() => onRemoveGuest(idx)}
                      variant='clear'
                      aria-label='Remove guest'
                      disabled={shouldDisableField}
                    >
                      <X className='h-4 w-4' />
                    </Button>
                  </div>
                )
              )}
            <Button
              type='button'
              variant='clear'
              className='flex justify-start gap-1 p-0 text-sm text-orange-500 hover:underline'
              onClick={onAddGuest}
              disabled={shouldDisableField}
            >
              <User className='mr-1 inline-block h-4 w-4' /> Add Guest
            </Button>
          </div>
        )

      case 'text':
        return (
          <Input
            id={`booking-${field.name}`}
            name={field.name}
            type='text'
            className={cn(
              'w-full rounded border px-3 py-2 text-base',
              shouldDisableField && 'cursor-not-allowed opacity-50'
            )}
            value={(formData[field.name] as string) || ''}
            onChange={value => onInputChange(field.name, value)}
            placeholder={field.defaultPlaceholder || ''}
            disabled={shouldDisableField}
          />
        )

      default:
        return null
    }
  }

  return (
    <div key={field.name}>
      <Label
        htmlFor={`booking-${field.name}`}
        text={
          <>
            {field.label ||
              field.name.charAt(0).toUpperCase() +
                field.name.slice(1).toLowerCase()}{' '}
            {field.required && <span className='text-orange-500'>*</span>}
          </>
        }
        className='mb-1 block text-sm font-medium text-gray-900'
      />
      {renderFieldContent()}
      {errors[field.name] && (
        <div className='mt-1 text-xs text-red-500'>{errors[field.name]}</div>
      )}
    </div>
  )
}
