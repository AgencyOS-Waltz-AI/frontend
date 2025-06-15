import { useState } from 'react'
import { MapPin, Globe, User, X } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import FormTextArea from '@/components/ui/Forms/FormTextArea'
import CalendarIcon from '@/components/icons/CalendarIcon'
import Clock3 from '@/components/icons/Clock3'
import {
  IBookingConfirmationFormProps,
  IBookingFormData
} from '../types/booking'
import Label from '@/components/ui/Label'
import { getLocationText } from '../utils/commonUtils'
import { IBookingField } from '../types/event'

interface IFormData {
  name: string
  email: string
  guests: string[]
  location: string
  notes: string
  [key: string]: string | string[] // For dynamic fields from bookingFields
}

const BookingConfirmationForm = ({
  booking,
  selectedDate,
  selectedSlot,
  onBack,
  onSubmit,
  selectedTimezone
}: IBookingConfirmationFormProps) => {
  // Get duration from singleEvent if available, otherwise from details
  const duration =
    booking.singleEvent?.length ||
    (typeof booking.details.find(
      d => typeof d.text === 'string' && d.text.endsWith('m')
    )?.text === 'string'
      ? parseInt(
          booking.details.find(
            d => typeof d.text === 'string' && d.text.endsWith('m')
          )?.text as string
        )
      : 15)

  const end = selectedSlot.clone().add(Number(duration), 'minute')
  // Format: Friday, May 23, 2025 09:45 – 10:00
  const dateTimeStr = `${selectedDate.format('dddd, MMMM D, YYYY')} ${selectedSlot.format('HH:mm')} – ${end.format('HH:mm')}`

  // Get user name from singleEvent if available, otherwise from booking
  const userName = booking.singleEvent?.users?.[0]?.name || booking.user || ''

  // Use selectedTimezone prop if provided
  const timezoneToShow =
    selectedTimezone ||
    booking.singleEvent?.timeZone ||
    (typeof booking.details.find(
      d => typeof d.text === 'string' && d.text.includes('USA')
    )?.text === 'string'
      ? booking.details.find(
          d => typeof d.text === 'string' && d.text.includes('USA')
        )?.text
      : Intl.DateTimeFormat().resolvedOptions().timeZone)

  // Get booking fields from singleEvent if available
  const bookingFields = booking.singleEvent?.bookingFields || []

  // Initialize form state based on booking fields
  const [formData, setFormData] = useState<IFormData>(() => {
    const initialData: IFormData = {
      name: userName,
      email: 'example@example.com',
      guests: [],
      location:
        booking.singleEvent?.locations &&
        booking.singleEvent.locations.length === 1
          ? booking.singleEvent.locations[0].type
          : booking.singleEvent?.locations?.[0]?.type || '',
      notes: ''
    }
    return initialData
  })

  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email)
  }

  const handleInputChange = (fieldName: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }))
  }

  const handleGuestChange = (idx: number, value: string) => {
    const updated = [...formData.guests]
    updated[idx] = value
    handleInputChange('guests', updated)
  }

  const handleAddGuest = () => {
    handleInputChange('guests', [...formData.guests, ''])
  }

  const handleRemoveGuest = (idx: number) => {
    handleInputChange(
      'guests',
      formData.guests.filter((_: string, i: number) => i !== idx)
    )
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    // Validate based on booking fields if available
    if (bookingFields.length > 0) {
      bookingFields.forEach(field => {
        if (field.required) {
          const value = formData[field.name]
          if (!value || (Array.isArray(value) && value.length === 0)) {
            newErrors[field.name] = `${field.defaultLabel} is required.`
          }
          if (field.type === 'email' && value && !validateEmail(value as string)) {
            newErrors[field.name] = 'Invalid email address.'
          }
        }
      })
    } else {
      // Fallback to default validation
      if (!formData.name?.trim()) newErrors.name = 'Name is required.'
      if (!formData.email?.trim()) newErrors.email = 'Email is required.'
      else if (!validateEmail(formData.email))
        newErrors.email = 'Invalid email.'
      if (
        booking.singleEvent?.locations &&
        booking.singleEvent.locations.length > 1 &&
        !formData.location
      ) {
        newErrors.location = 'Please select a location.'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validateForm()) return

    const data: IBookingFormData = {
      name: formData.name,
      email: formData.email,
      location: formData.location,
      notes: formData.notes,
      guests: formData.guests.filter((g: string) => g.trim())
    }
    onSubmit?.(data)
  }

  const renderField = (field: IBookingField) => {
    switch (field.type) {
      case 'name':
        return (
          <div key={field.name}>
            <Label
              htmlFor={`booking-${field.name}`}
              text={
                <>
                  {field.name}{' '}
                  {field.required && <span className='text-orange-500'>*</span>}
                </>
              }
              className='mb-1 block text-sm font-medium text-gray-900'
            />
            <Input
              id={`booking-${field.name}`}
              name={field.name}
              type='text'
              className='w-full rounded border px-3 py-2 text-base'
              value={(formData[field.name] as string) || ''}
              onChange={value => handleInputChange(field.name, value)}
              placeholder={field.defaultPlaceholder || ''}
            />
            {errors[field.name] && (
              <div className='mt-1 text-xs text-red-500'>
                {errors[field.name]}
              </div>
            )}
          </div>
        )

      case 'email':
        return (
          <div key={field.name}>
            <Label
              htmlFor={`booking-${field.name}`}
              text={
                <>
                  {field.name}{' '}
                  {field.required && <span className='text-orange-500'>*</span>}
                </>
              }
              className='mb-1 block text-sm font-medium text-gray-900'
            />
            <Input
              id={`booking-${field.name}`}
              name={field.name}
              type='email'
              className='w-full rounded border px-3 py-2 text-base'
              value={(formData[field.name] as string) || ''}
              onChange={value => handleInputChange(field.name, value)}
              placeholder={field.defaultPlaceholder || ''}
            />
            {errors[field.name] && (
              <div className='mt-1 text-xs text-red-500'>
                {errors[field.name]}
              </div>
            )}
          </div>
        )

      case 'radioInput':
        if (
          field.getOptionsAt === 'locations' &&
          booking.singleEvent?.locations
        ) {
          return (
            <div key={field.name}>
              <Label
                htmlFor={`booking-${field.name}`}
                text={field.name}
                className='mb-1 block text-sm font-medium text-gray-900'
              />
              <div className='mt-1 flex flex-col gap-2'>
                {booking.singleEvent.locations.length === 1 ? (
                  <div className='flex items-center gap-2 text-base font-semibold text-gray-700'>
                    <MapPin className='h-4 w-4 text-gray-400' />
                    {getLocationText(booking.singleEvent.locations[0].type)}
                  </div>
                ) : (
                  booking.singleEvent.locations.map(loc => (
                    <label
                      key={loc.type}
                      className='group flex cursor-pointer items-center gap-2'
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${formData[field.name] === loc.type ? 'border-orange-500 bg-orange-500' : 'border-gray-300 bg-white'}`}
                      >
                        {formData[field.name] === loc.type && (
                          <span className='block h-2.5 w-2.5 rounded-full bg-white' />
                        )}
                      </span>
                      <input
                        type='radio'
                        id={`location-${loc.type}`}
                        name={field.name}
                        value={loc.type}
                        onChange={() => handleInputChange(field.name, loc.type)}
                        className='hidden'
                      />
                      <span
                        className={`text-base font-semibold ${formData[field.name] === loc.type ? 'text-black' : 'font-normal text-gray-400'}`}
                      >
                        {getLocationText(loc.type)}
                      </span>
                    </label>
                  ))
                )}
                {errors[field.name] && (
                  <div className='text-xs text-red-500'>
                    {errors[field.name]}
                  </div>
                )}
              </div>
            </div>
          )
        }
        return null

      case 'textarea':
        return (
          <div key={field.name}>
            <Label
              htmlFor={`booking-${field.name}`}
              text={field.name}
              className='mb-1 block text-sm font-medium text-gray-900'
            />
            <FormTextArea
              id={`booking-${field.name}`}
              className='w-full rounded border px-3 py-2 text-base'
              placeholder={(field.defaultPlaceholder || '').split('_').join(' ')}
              value={(formData[field.name] as string) || ''}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                handleInputChange(field.name, e.target.value)
              }
              rows={3}
            />
            {errors[field.name] && (
              <div className='mt-1 text-xs text-red-500'>
                {errors[field.name]}
              </div>
            )}
          </div>
        )

      case 'multiemail':
        return (
          <div key={field.name}>
            <Label
              htmlFor={`booking-${field.name}`}
              text={field.name}
              className='mb-1 block text-sm font-medium text-gray-900'
            />
            <div className='flex flex-col gap-2'>
              {(formData[field.name] as string[]).length > 0 &&
                (formData[field.name] as string[]).map((guest: string, idx: number) => (
                  <div key={idx} className='flex items-center gap-2'>
                    <Input
                      type='email'
                      placeholder={field.defaultPlaceholder || ''}
                      name={`${field.name}_${idx}`}
                      id={`${field.name}_${idx}`}
                      value={guest}
                      onChange={value => handleGuestChange(idx, value)}
                      className='w-full rounded border px-3 py-2 text-base'
                    />
                    <button
                      type='button'
                      className='text-gray-400 hover:text-red-500'
                      onClick={() => handleRemoveGuest(idx)}
                      aria-label='Remove guest'
                    >
                      <X className='h-4 w-4' />
                    </button>
                  </div>
                ))}
              <button
                type='button'
                className='mt-1 flex items-center gap-1 text-sm text-orange-500 hover:underline'
                onClick={handleAddGuest}
              >
                <User className='mr-1 inline-block h-4 w-4' /> Add another
              </button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className='flex h-full w-full items-center justify-center'>
      <div className='mx-auto flex w-[800px] overflow-hidden rounded-xl border bg-white shadow'>
        {/* Left: Booking details */}
        <div className='flex w-[320px] flex-col items-start border-r bg-white px-8 py-10'>
          {/* Initials and user name */}
          <div className='mb-6 flex w-full flex-col items-start'>
            <div className='mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100'>
              <span className='text-lg font-semibold text-orange-600'>
                {userName.slice(0, 2).toUpperCase()}
              </span>
            </div>
            <div className='mb-1 text-sm font-semibold text-gray-500'>
              {userName}
            </div>
          </div>
          {/* Meeting name/title */}
          <div className='mb-6 text-lg font-semibold text-gray-900'>
            {booking.singleEvent?.title || booking.title}
          </div>
          {/* Date and time */}
          <div className='mb-4 flex gap-2 text-sm text-gray-700'>
            <CalendarIcon className='h-5 w-5 text-gray-400' />
            <span className='text-sm font-normal text-gray-500'>
              {dateTimeStr}
            </span>
          </div>
          {/* Duration */}
          <div className='mb-4 flex items-center gap-2 text-sm text-gray-700'>
            <Clock3 className='h-5 w-5 text-gray-400' />
            <span className='text-sm font-normal text-gray-500'>
              {duration}m
            </span>
          </div>
          {/* Location options */}
          <div className='mb-4 flex items-center gap-2 text-sm text-gray-700'>
            <MapPin className='h-5 w-5 text-gray-400' />
            <span className='text-sm font-normal text-gray-500'>
              {booking.singleEvent?.locations
                ? booking.singleEvent.locations.length === 1
                  ? getLocationText(booking.singleEvent.locations[0].type)
                  : `${booking.singleEvent.locations.length} location options`
                : typeof booking.details.find(
                      d =>
                        typeof d.text === 'string' &&
                        d.text.includes('location')
                    )?.text === 'string'
                  ? booking.details.find(
                      d =>
                        typeof d.text === 'string' &&
                        d.text.includes('location')
                    )?.text
                  : '2 location options'}
            </span>
          </div>
          {/* Timezone */}
          <div className='mb-4 flex items-center gap-2 text-sm text-gray-700'>
            <Globe className='h-5 w-5 text-gray-400' />
            <span className='text-sm font-normal text-gray-500'>
              {timezoneToShow}
            </span>
          </div>
        </div>
        {/* Right: Confirmation form */}
        <div className='flex flex-1 flex-col px-8 py-10'>
          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            {bookingFields.length > 0 ? (
              <>
                {/* Name field */}
                {bookingFields.find(field => field.type === 'name') &&
                  renderField(
                    bookingFields.find(field => field.type === 'name') as IBookingField
                  )}
                {/* Email field */}
                {bookingFields.find(field => field.type === 'email') &&
                  renderField(
                    bookingFields.find(field => field.type === 'email') as IBookingField
                  )}
                {/* Location field */}
                {bookingFields.find(
                  field =>
                    field.type === 'radioInput' &&
                    field.getOptionsAt === 'locations'
                ) &&
                  renderField(
                    bookingFields.find(
                      field =>
                        field.type === 'radioInput' &&
                        field.getOptionsAt === 'locations'
                    ) as IBookingField
                  )}
                {/* Other fields */}
                {bookingFields
                  .filter(
                    field =>
                      !['name', 'email'].includes(field.type) &&
                      !(
                        field.type === 'radioInput' &&
                        field.getOptionsAt === 'locations'
                      )
                  )
                  .map(field => renderField(field))}
              </>
            ) : (
              <>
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
                    value={formData.name}
                    onChange={value => handleInputChange('name', value)}
                    placeholder='Your name'
                  />
                  {errors.name && (
                    <div className='mt-1 text-xs text-red-500'>
                      {errors.name}
                    </div>
                  )}
                </div>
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
                    value={formData.email}
                    onChange={value => handleInputChange('email', value)}
                    placeholder='example@example.com'
                  />
                  {errors.email && (
                    <div className='mt-1 text-xs text-red-500'>
                      {errors.email}
                    </div>
                  )}
                </div>
                <div>
                  <Label
                    htmlFor='booking-location'
                    text='Location'
                    className='mb-1 block text-sm font-medium text-gray-900'
                  />
                  <div className='mt-1 flex flex-col gap-2'>
                    {booking.singleEvent?.locations &&
                    booking.singleEvent.locations.length === 1 ? (
                      <div className='flex items-center gap-2 text-base font-semibold text-gray-700'>
                        <MapPin className='h-4 w-4 text-gray-400' />
                        {getLocationText(booking.singleEvent.locations[0].type)}
                      </div>
                    ) : (
                      booking.singleEvent?.locations?.map(loc => (
                        <label
                          key={loc.type}
                          className='group flex cursor-pointer items-center gap-2'
                        >
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${formData.location === loc.type ? 'border-orange-500 bg-orange-500' : 'border-gray-300 bg-white'}`}
                          >
                            {formData.location === loc.type && (
                              <span className='block h-2.5 w-2.5 rounded-full bg-white' />
                            )}
                          </span>
                          <input
                            type='radio'
                            id={`location-${loc.type}`}
                            name='location'
                            value={loc.type}
                            onChange={() =>
                              handleInputChange('location', loc.type)
                            }
                            className='hidden'
                          />
                          <span
                            className={`text-base font-semibold ${formData.location === loc.type ? 'text-black' : 'font-normal text-gray-400'}`}
                          >
                            {getLocationText(loc.type)}
                          </span>
                        </label>
                      ))
                    )}
                    {errors.location && (
                      <div className='text-xs text-red-500'>
                        {errors.location}
                      </div>
                    )}
                  </div>
                </div>
                <div>
                  <Label
                    htmlFor='booking-notes'
                    text='Additional notes'
                    className='mb-1 block text-sm font-medium text-gray-900'
                  />
                  <FormTextArea
                    id='booking-notes'
                    className='w-full rounded border px-3 py-2 text-base'
                    placeholder='Please share anything that will help prepare for our meeting.'
                    value={formData.notes}
                    onChange={e => handleInputChange('notes', e.target.value)}
                    rows={3}
                  />
                </div>
                <div>
                  <Label
                    htmlFor='booking-guests'
                    text='Add guests'
                    className='mb-1 block text-sm font-medium text-gray-900'
                  />
                  <div className='flex flex-col gap-2'>
                    {formData.guests.length > 0 &&
                      formData.guests.map((guest: string, idx: number) => (
                        <div key={idx} className='flex items-center gap-2'>
                          <Input
                            type='email'
                            placeholder='Email'
                            name={`guest_${idx}`}
                            id={`guest_${idx}`}
                            value={guest}
                            onChange={value => handleGuestChange(idx, value)}
                            className='w-full rounded border px-3 py-2 text-base'
                          />
                          <button
                            type='button'
                            className='text-gray-400 hover:text-red-500'
                            onClick={() => handleRemoveGuest(idx)}
                            aria-label='Remove guest'
                          >
                            <X className='h-4 w-4' />
                          </button>
                        </div>
                      ))}
                    <button
                      type='button'
                      className='mt-1 flex items-center gap-1 text-sm text-orange-500 hover:underline'
                      onClick={handleAddGuest}
                    >
                      <User className='mr-1 inline-block h-4 w-4' /> Add another
                    </button>
                  </div>
                </div>
              </>
            )}
            <div className='mb-2 mt-2 text-xs text-gray-400'>
              By proceeding, you agree to our{' '}
              <a
                href='#'
                className='font-medium text-orange-500 hover:underline'
              >
                Terms
              </a>{' '}
              and{' '}
              <a
                href='#'
                className='font-medium text-orange-500 hover:underline'
              >
                Privacy Policy
              </a>
              .
            </div>
            <div className='mt-4 flex items-center justify-end gap-4'>
              <Button
                type='button'
                className='rounded px-4 py-2 font-medium text-gray-700 hover:bg-gray-100'
                onClick={onBack}
                variant='clear'
              >
                Back
              </Button>
              <Button
                type='submit'
                className='rounded-full bg-orange-500 px-6 py-2 text-base font-semibold text-white hover:bg-orange-600'
              >
                Confirm
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BookingConfirmationForm
