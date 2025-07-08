import { IFormFieldProps } from '@/components/calcom/types/booking'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import { User, X } from 'lucide-react'

export const DefaultFormFields = ({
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
  return (
    <>
      {/* Name field */}
      <div>
        <Label
          htmlFor='booking-name'
          text={
            <>
              Your name <span className='text-orange-500'>*</span>
            </>
          }
          className='mb-1 block text-sm font-medium text-gray-900'
        />
        <Input
          id='booking-name'
          name='name'
          type='text'
          className='w-full rounded border px-3 py-2 text-base'
          value={formData.name || ''}
          onChange={value => onInputChange('name', value)}
          placeholder='Enter your name'
          disabled={disableAllFields}
        />
        {errors.name && (
          <div className='mt-1 text-xs text-red-500'>{errors.name}</div>
        )}
      </div>

      {/* Email field */}
      <div>
        <Label
          htmlFor='booking-email'
          text={
            <>
              Email address <span className='text-orange-500'>*</span>
            </>
          }
          className='mb-1 block text-sm font-medium text-gray-900'
        />
        <Input
          id='booking-email'
          name='email'
          type='email'
          className='w-full rounded border px-3 py-2 text-base'
          value={formData.email || ''}
          onChange={value => onInputChange('email', value)}
          placeholder='Enter your email'
          disabled={disableAllFields}
        />
        {errors.email && (
          <div className='mt-1 text-xs text-red-500'>{errors.email}</div>
        )}
      </div>

      {/* Location field */}
      {booking.singleEvent?.locations &&
        booking.singleEvent.locations.length > 1 && (
          <div>
            <Label
              htmlFor='booking-location'
              text={
                <>
                  Location <span className='text-orange-500'>*</span>
                </>
              }
              className='mb-1 block text-sm font-medium text-gray-900'
            />
            <select
              id='booking-location'
              name='location'
              className='w-full rounded border px-3 py-2 text-base'
              value={formData.location || ''}
              onChange={e => onInputChange('location', e.target.value)}
              disabled={disableAllFields && !rescheduleBooking}
            >
              <option value=''>Select a location</option>
              {booking.singleEvent.locations.map(location => (
                <option key={location.type} value={location.type}>
                  {location.type}
                </option>
              ))}
            </select>
            {errors.location && (
              <div className='mt-1 text-xs text-red-500'>{errors.location}</div>
            )}
          </div>
        )}

      {/* Notes field */}
      <div>
        <Label
          htmlFor='booking-notes'
          text='Additional notes'
          className='mb-1 block text-sm font-medium text-gray-900'
        />
        <textarea
          id='booking-notes'
          name='notes'
          className='w-full rounded border px-3 py-2 text-base'
          value={formData.notes || ''}
          onChange={e => onInputChange('notes', e.target.value)}
          placeholder='Add any additional information'
          rows={4}
          disabled={disableAllFields}
        />
      </div>

      {/* Title field */}
      <div>
        <Label
          htmlFor='booking-title'
          text={
            <>
              What is this meeting about{' '}
              <span className='text-orange-500'>*</span>
            </>
          }
          className='mb-1 block text-sm font-medium text-gray-900'
        />
        <Input
          id='booking-title'
          name='title'
          type='text'
          className='w-full rounded border px-3 py-2 text-base'
          value={formData.title || ''}
          onChange={value => onInputChange('title', value)}
          placeholder='Enter meeting title'
          disabled={disableAllFields}
        />
        {errors.title && (
          <div className='mt-1 text-xs text-red-500'>{errors.title}</div>
        )}
      </div>

      {/* Guest field for reschedule bookings */}
      {rescheduleBooking && (
        <div className='w-full'>
          <Label
            htmlFor='booking-guests'
            text='Guests'
            className='mb-1 block text-sm font-medium text-gray-900'
          />
          <div className='flex w-full flex-col gap-2'>
            {formData.guests.length > 0 &&
              formData.guests.map((guest: string, idx: number) => (
                <div key={idx} className='flex w-full items-center gap-2'>
                  <div className='flex-1'>
                    <Input
                      type='email'
                      placeholder='Enter guest email'
                      name={`guests_${idx}`}
                      id={`guests_${idx}`}
                      value={guest}
                      onChange={value => onGuestChange(idx, value)}
                      className='w-full rounded border px-3 py-2 text-base'
                    />
                  </div>
                  <Button
                    type='button'
                    className='flex-shrink-0 text-gray-400 hover:text-red-500'
                    onClick={() => onRemoveGuest(idx)}
                    aria-label='Remove guest'
                    variant='clear'
                  >
                    <X className='h-4 w-4' />
                  </Button>
                </div>
              ))}
            <Button
              type='button'
              variant='clear'
              className='flex justify-start gap-1 p-0 text-sm text-orange-500 hover:underline'
              onClick={onAddGuest}
            >
              <User className='mr-1 inline-block h-4 w-4' /> Add Guest
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
