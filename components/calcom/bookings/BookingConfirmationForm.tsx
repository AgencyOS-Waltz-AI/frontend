import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import CalendarIcon from '@/components/icons/CalendarIcon'
import Clock3 from '@/components/icons/Clock3'
import Button from '@/components/ui/Button'
import FormTextArea from '@/components/ui/Forms/FormTextArea'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import BasePhoneInput from '@/components/ui/PhoneInput'
import { cn } from '@/utils/utils'
import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import { isValidPhoneNumber } from 'libphonenumber-js'
import { Globe, MapPin, User, X } from 'lucide-react'
import { useCallback, useState } from 'react'
import { bookingApi } from '../api/booking'
import { calcomApi } from '../api/client'
import {
  IApiBookingResponse,
  IBookingConfirmationFormPropsFixed,
  IFormData
} from '../types/booking'
import { IBookingField } from '../types/event'
import { getLocationText } from '../utils/commonUtils'

if (!dayjs.prototype.tz) {
  dayjs.extend(utc)
  dayjs.extend(timezone)
}

const BookingConfirmationForm = ({
  booking,
  selectedDate,
  selectedSlot,
  onBack,
  onSubmit,
  selectedTimezone,
  rescheduleBooking,
  disableAllFields = false
}: IBookingConfirmationFormPropsFixed) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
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
    if (rescheduleBooking) {
      // Safely extract location info for reschedule
      let locationValue = ''
      let locationOptionValue = ''
      if (
        rescheduleBooking.bookingFieldsResponses &&
        typeof rescheduleBooking.bookingFieldsResponses.location === 'object' &&
        rescheduleBooking.bookingFieldsResponses.location !== null
      ) {
        const locObj = rescheduleBooking.bookingFieldsResponses.location as {
          value?: string
          optionValue?: string
        }
        locationValue = locObj.value || ''
        locationOptionValue = locObj.optionValue || ''
      }
      return {
        name: rescheduleBooking.attendees?.[0]?.name || '',
        email: rescheduleBooking.attendees?.[0]?.email || '',
        guests:
          (rescheduleBooking.attendees || [])
            .filter(
              attendee =>
                attendee.email !==
                rescheduleBooking.bookingFieldsResponses?.email
            )
            .map(attendee => attendee.email) || [],
        location: locationValue,
        notes: rescheduleBooking.metadata?.notes || '',
        rescheduleReason: rescheduleBooking?.reschedulingReason || '',
        title: rescheduleBooking.metadata?.title || '',
        attendeeInPersonAddress:
          locationValue === 'attendeeInPerson'
            ? locationOptionValue
            : rescheduleBooking.metadata?.attendeeInPersonAddress || '',
        phoneNumber:
          locationValue === 'phone'
            ? locationOptionValue
            : rescheduleBooking.metadata?.phoneNumber || '',
        somewhereElseLocation:
          locationValue === 'somewhereElse'
            ? locationOptionValue
            : rescheduleBooking.metadata?.somewhereElseLocation || ''
      }
    }
    // Initialize with default values
    const initialData: IFormData = {
      name: booking.singleEvent?.users?.[0]?.name || booking.user || '',
      email: '',
      guests: [],
      location:
        booking.singleEvent?.locations &&
        booking.singleEvent.locations.length === 1
          ? booking.singleEvent.locations[0].type
          : booking.singleEvent?.locations?.[0]?.type || '',
      notes: '',
      title: '',
      attendeeInPersonAddress: '',
      phoneNumber: '',
      somewhereElseLocation: ''
    }

    // Add any additional fields from bookingFields
    bookingFields.forEach(field => {
      if (
        ![
          'name',
          'email',
          'guests',
          'location',
          'notes',
          'title',
          'attendeeInPersonAddress',
          'phoneNumber',
          'somewhereElseLocation'
        ].includes(field.name)
      ) {
        initialData[field.name] = field.type === 'multiemail' ? [] : ''
      }
    })
    return initialData
  })

  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email)
  }

  const handleInputChange = useCallback(
    (fieldName: string, value: string | string[]) => {
      setFormData(prev => {
        const newData = {
          ...prev,
          [fieldName]: value
        }
        return newData
      })
    },
    [setFormData]
  )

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

  const validateForm = useCallback(() => {
    const newErrors: { [key: string]: string } = {}

    // Validate based on booking fields if available
    if (bookingFields.length > 0) {
      bookingFields.forEach(field => {
        if (field.required) {
          const value = formData[field.name]
          if (!value || (Array.isArray(value) && value.length === 0)) {
            newErrors[field.name] = `${field.name} is required.`
          }
          if (
            field.type === 'email' &&
            value &&
            !validateEmail(value as string)
          ) {
            newErrors[field.name] = 'Invalid email address.'
          }
        }
      })
    } else {
      // Fallback to default validation
      if (!formData.name?.trim()) {
        newErrors.name = 'Name is required.'
      }
      if (!formData.email?.trim()) {
        newErrors.email = 'Email is required.'
      } else if (!validateEmail(formData.email)) {
        newErrors.email = 'Invalid email.'
      }
      if (
        booking.singleEvent?.locations &&
        booking.singleEvent.locations.length > 1 &&
        !formData.location
      ) {
        newErrors.location = 'Please select a location.'
      }
      if (!formData.title?.trim()) {
        newErrors.title = 'Title is required.'
      }
    }

    // Custom validation for location-specific fields
    if (
      formData.location === 'attendeeInPerson' &&
      !formData.attendeeInPersonAddress?.trim()
    ) {
      newErrors.attendeeInPersonAddress = 'Address is required.'
    }
    if (formData.location === 'phone' && !formData.phoneNumber?.trim()) {
      newErrors.phoneNumber = 'Phone number is required.'
    } else if (
      formData.location === 'phone' &&
      formData.phoneNumber &&
      !isValidPhoneNumber(formData.phoneNumber)
    ) {
      newErrors.phoneNumber = 'Invalid phone number.'
    }
    if (
      formData.location === 'somewhereElse' &&
      !formData.somewhereElseLocation?.trim()
    ) {
      newErrors.somewhereElseLocation = 'Location is required.'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [
    bookingFields,
    formData,
    validateEmail,
    booking.singleEvent?.locations,
    setErrors
  ])

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      const isValid = validateForm()
      if (!isValid) {
        return
      }

      setIsSubmitting(true)
      setError(null)

      try {
        // Create the time in the selected timezone
        const combined = dayjs.tz(
          selectedDate.format('YYYY-MM-DD') +
            ' ' +
            selectedSlot.format('HH:mm'),
          selectedTimezone
        )
        const startFormatted = combined.format('YYYY-MM-DDTHH:mm:ss.SSSZ')

        if (rescheduleBooking) {
          // For reschedule, first update location and guests if they've changed
          let locationUpdateSuccess = true
          let guestsUpdateSuccess = true
          let locationError = ''
          let guestsError = ''

          // Check if location has changed and update it
          const currentLocation = rescheduleBooking.location || ''
          const newLocation =
            formData.location === 'attendeeInPerson'
              ? formData.attendeeInPersonAddress
              : formData.location === 'somewhereElse'
                ? formData.somewhereElseLocation
                : formData.location === 'phone'
                  ? formData.phoneNumber
                  : formData.location === 'integrations:zoom'
                    ? formData.location
                    : formData.notes

          if (
            currentLocation !== newLocation &&
            newLocation !== 'integrations:zoom'
          ) {
            try {
              await bookingApi.updateBookingLocation(
                rescheduleBooking.uid!,
                newLocation
              )
            } catch (err) {
              console.error('Location update failed:', err)
              locationUpdateSuccess = false
              locationError = 'Failed to update location. Please try again.'
            }
          }

          // Check if guests have changed and update them
          const currentGuests = rescheduleBooking.guests || []
          const newGuests = formData.guests.filter((g: string) => g.trim())

          if (JSON.stringify(currentGuests) !== JSON.stringify(newGuests)) {
            try {
              await bookingApi.addGuests(rescheduleBooking.uid!, newGuests)
            } catch (err) {
              console.error('Guests update failed:', err)
              guestsUpdateSuccess = false
              guestsError = 'Failed to update guests. Please try again.'
            }
          }

          // Set error message if any updates failed
          if (!locationUpdateSuccess || !guestsUpdateSuccess) {
            const errorMessages = []
            if (!locationUpdateSuccess) errorMessages.push(locationError)
            if (!guestsUpdateSuccess) errorMessages.push(guestsError)
            setError(errorMessages.join(' '))
            return
          }
          const rescheduleBy = getUserData()?.email || formData.email
          const response = await calcomApi.rescheduleBooking(
            rescheduleBooking.uid,
            {
              start: startFormatted,
              rescheduleBy,
              reschedulingReason: formData.rescheduleReason || ''
            }
          )
          onSubmit?.(response.data as IApiBookingResponse)
        } else {
          // Prepare extra location data
          let extraLocationData = {}
          if (formData.location === 'attendeeInPerson') {
            extraLocationData = {
              attendeeInPersonAddress: formData.attendeeInPersonAddress
            }
          } else if (formData.location === 'phone') {
            extraLocationData = { phoneNumber: formData.phoneNumber }
          } else if (formData.location === 'somewhereElse') {
            extraLocationData = {
              somewhereElseLocation: formData.somewhereElseLocation
            }
          }

          const bookingData = {
            start: startFormatted,
            attendee: {
              name: formData.name,
              email: formData.email,
              timeZone:
                selectedTimezone ||
                Intl.DateTimeFormat().resolvedOptions().timeZone,
              language: 'en'
            },
            eventTypeId: booking.singleEvent?.id,
            bookingFieldsResponses: {
              name: formData.name,
              email: formData.email,
              ...Object.fromEntries(
                Object.entries(formData).filter(
                  ([key]) =>
                    ![
                      'name',
                      'email',
                      'guests',
                      'location',
                      'notes',
                      'attendeeInPersonAddress',
                      'phoneNumber',
                      'somewhereElseLocation'
                    ].includes(key)
                )
              ),
              ...extraLocationData
            },
            guests: formData.guests.filter((g: string) => g.trim()),
            metadata: {
              title: formData.title || '',
              description: formData.notes || '',
              ...Object.fromEntries(
                Object.entries(formData).filter(
                  ([key]) =>
                    ![
                      'name',
                      'email',
                      'guests',
                      'location',
                      'title',
                      'attendeeInPersonAddress',
                      'phoneNumber',
                      'somewhereElseLocation'
                    ].includes(key)
                )
              ),
              ...extraLocationData
            },
            // Todo discuss with adeel about that phone number type. earlier we are using phone now we are using attendeePhone
            location:
              formData.location === 'attendeeInPerson'
                ? {
                    type: 'attendeeAddress',
                    address: formData.attendeeInPersonAddress
                  }
                : formData.location === 'somewhereElse'
                  ? {
                      type: 'attendeeDefined',
                      location: formData.somewhereElseLocation
                    }
                  : formData.location === 'phone'
                    ? { type: 'attendeePhone', phone: formData.phoneNumber }
                    : formData.location === 'integrations:zoom'
                      ? {
                          type: 'integration',
                          integration: 'zoom'
                        }
                      : {
                          type: formData.location,
                          address: formData.notes || ''
                        }
          }

          const response = await calcomApi.createBooking(bookingData)
          onSubmit?.(response.data as IApiBookingResponse)
        }
      } catch (err) {
        console.error('Booking Error:', err)
        setError(
          err instanceof Error ? err.message : 'Failed to create booking'
        )
      } finally {
        setIsSubmitting(false)
      }
    },
    [
      validateForm,
      selectedDate,
      selectedSlot,
      selectedTimezone,
      formData,
      rescheduleBooking,
      onSubmit,
      booking.singleEvent?.id
    ]
  )

  const renderField = (field: IBookingField) => {
    // For reschedule bookings, enable location and guest fields, disable others
    const isReschedule = !!rescheduleBooking
    const shouldDisableField =
      disableAllFields &&
      !(
        isReschedule &&
        (field.type === 'radioInput' || field.type === 'multiemail')
      )

    switch (field.type) {
      case 'name':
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
            <Input
              id={`booking-${field.name}`}
              name={field.name}
              type='text'
              className={cn(
                'w-full rounded border px-3 py-2 text-base',
                shouldDisableField && 'cursor-not-allowed opacity-50'
              )}
              value={(formData[field.name] as string) || ''}
              onChange={value => handleInputChange(field.name, value)}
              placeholder={field.defaultPlaceholder || ''}
              disabled={shouldDisableField}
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
                  {field.label ||
                    field.name.charAt(0).toUpperCase() +
                      field.name.slice(1).toLowerCase()}{' '}
                  {field.required && <span className='text-orange-500'>*</span>}
                </>
              }
              className='mb-1 block text-sm font-medium text-gray-900'
            />
            <Input
              id={`booking-${field.name}`}
              name={field.name}
              type='email'
              className={cn(
                'w-full rounded border px-3 py-2 text-base',
                shouldDisableField && 'cursor-not-allowed opacity-50'
              )}
              value={(formData[field.name] as string) || ''}
              onChange={value => handleInputChange(field.name, value)}
              placeholder={field.defaultPlaceholder || ''}
              disabled={shouldDisableField}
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
                text={
                  field.label ||
                  field.name.charAt(0).toUpperCase() +
                    field.name.slice(1).toLowerCase()
                }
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
                    <div
                      key={loc.type}
                      className='group flex cursor-pointer items-center gap-2'
                      onClick={() => {
                        if (!shouldDisableField)
                          handleInputChange(field.name, loc.type)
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
                        onChange={() => handleInputChange(field.name, loc.type)}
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
                        handleInputChange('attendeeInPersonAddress', value)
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
                      onChange={value =>
                        handleInputChange('phoneNumber', value)
                      }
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
                        handleInputChange('somewhereElseLocation', value)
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
              text={
                field.label ||
                field.name.charAt(0).toUpperCase() +
                  field.name.slice(1).toLowerCase()
              }
              className='mb-1 block text-sm font-medium text-gray-900'
            />
            <FormTextArea
              id={`booking-${field.name}`}
              className='w-full rounded border px-3 py-2 text-base'
              placeholder={(field.defaultPlaceholder || '')
                .split('_')
                .join(' ')}
              value={(formData[field.name] as string) || ''}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                handleInputChange(field.name, e.target.value)
              }
              rows={3}
              disabled={shouldDisableField}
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
          <div key={field.name} className='w-full'>
            <Label
              htmlFor={`booking-${field.name}`}
              text={
                field.label ||
                field.name.charAt(0).toUpperCase() +
                  field.name.slice(1).toLowerCase()
              }
              className='mb-1 block text-sm font-medium text-gray-900'
            />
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
                          onChange={value => handleGuestChange(idx, value)}
                          className='w-full rounded border px-3 py-2 text-base'
                          disabled={shouldDisableField}
                        />
                      </div>
                      <Button
                        type='button'
                        className='flex-shrink-0 text-gray-400'
                        onClick={() => handleRemoveGuest(idx)}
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
                onClick={handleAddGuest}
                disabled={shouldDisableField}
              >
                <User className='mr-1 inline-block h-4 w-4' /> Add Guest
              </Button>
            </div>
          </div>
        )

      case 'text':
        return (
          <div key={field.name}>
            <Label
              htmlFor={`booking-${field.name}`}
              text={
                <>
                  {field.label ||
                    field.name.charAt(0).toUpperCase() +
                      field.name.slice(1).toLowerCase()}
                  {field.required && <span className='text-orange-500'>*</span>}
                </>
              }
              className='mb-1 block text-sm font-medium text-gray-900'
            />
            <Input
              id={`booking-${field.name}`}
              name={field.name}
              type='text'
              className={cn(
                'w-full rounded border px-3 py-2 text-base',
                shouldDisableField && 'cursor-not-allowed opacity-50'
              )}
              value={(formData[field.name] as string) || ''}
              onChange={value => handleInputChange(field.name, value)}
              placeholder={field.defaultPlaceholder || ''}
              disabled={shouldDisableField}
            />
            {errors[field.name] && (
              <div className='mt-1 text-xs text-red-500'>
                {errors[field.name]}
              </div>
            )}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className='fixed inset-0 flex w-full items-start justify-center overflow-y-auto bg-white p-4'>
      <div className='my-4 flex w-full max-w-[800px] flex-col overflow-hidden rounded-xl border bg-white shadow max-md:flex-col md:flex-row'>
        {/* Left: Booking details */}
        <div className='flex w-full flex-col items-start border-b bg-white px-6 py-8 md:w-[320px] md:border-b-0 md:border-r md:px-8 md:py-10'>
          {/* Details section with former time as first item if rescheduleBooking */}
          <div className='flex w-full flex-col gap-2'>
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
            {rescheduleBooking && (
              <div className='mb-2'>
                <div className='mb-1 flex items-center gap-2'>
                  <CalendarIcon className='h-5 w-5 text-gray-400' />
                  <span className='text-xs font-medium text-gray-700'>
                    Former time
                  </span>
                </div>
                <div className='pl-7 text-sm font-normal text-gray-500 line-through'>
                  {dayjs(rescheduleBooking.start).format('dddd, MMMM D, YYYY')}{' '}
                  {dayjs(rescheduleBooking.start).format('HH:mm')} –{' '}
                  {dayjs(rescheduleBooking.end).format('HH:mm')}
                </div>
              </div>
            )}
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
        </div>
        {/* Right: Confirmation form */}
        <div className='flex flex-1 flex-col overflow-y-auto px-6 py-8 md:px-8 md:py-10'>
          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            {error && (
              <div className='mb-4 rounded-md bg-red-50 p-4'>
                <div className='flex'>
                  <div className='ml-3'>
                    <h3 className='text-sm font-medium text-red-800'>Error</h3>
                    <div className='mt-2 text-sm text-red-700'>{error}</div>
                  </div>
                </div>
              </div>
            )}
            {bookingFields.length > 0 ? (
              <>
                {/* Name field */}
                {bookingFields.find(field => field.type === 'name') &&
                  renderField(
                    bookingFields.find(
                      field => field.type === 'name'
                    ) as IBookingField
                  )}
                {/* Email field */}
                {bookingFields.find(field => field.type === 'email') &&
                  renderField(
                    bookingFields.find(
                      field => field.type === 'email'
                    ) as IBookingField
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
                {/* Notes field */}
                {bookingFields.find(field => field.type === 'textarea') &&
                  renderField(
                    bookingFields.find(
                      field => field.type === 'textarea'
                    ) as IBookingField
                  )}
                {/* Other fields (including title, but not name/email/notes/location) */}
                {bookingFields
                  .filter(
                    field =>
                      !['name', 'email', 'textarea'].includes(field.type) &&
                      !(
                        field.type === 'radioInput' &&
                        field.getOptionsAt === 'locations'
                      )
                  )
                  .map(field => renderField(field))}
              </>
            ) : (
              <>
                {/* Default form fields */}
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
                    onChange={value => handleInputChange('name', value)}
                    placeholder='Enter your name'
                    disabled={disableAllFields}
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
                    value={formData.email || ''}
                    onChange={value => handleInputChange('email', value)}
                    placeholder='Enter your email'
                    disabled={disableAllFields}
                  />
                  {errors.email && (
                    <div className='mt-1 text-xs text-red-500'>
                      {errors.email}
                    </div>
                  )}
                </div>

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
                        onChange={e =>
                          handleInputChange('location', e.target.value)
                        }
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
                        <div className='mt-1 text-xs text-red-500'>
                          {errors.location}
                        </div>
                      )}
                    </div>
                  )}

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
                    onChange={e => handleInputChange('notes', e.target.value)}
                    placeholder='Add any additional information'
                    rows={4}
                    disabled={disableAllFields}
                  />
                </div>

                {/* Title field (default form only) */}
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
                    onChange={value => handleInputChange('title', value)}
                    placeholder='Enter meeting title'
                    disabled={disableAllFields}
                  />
                  {errors.title && (
                    <div className='mt-1 text-xs text-red-500'>
                      {errors.title}
                    </div>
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
                          <div
                            key={idx}
                            className='flex w-full items-center gap-2'
                          >
                            <div className='flex-1'>
                              <Input
                                type='email'
                                placeholder='Enter guest email'
                                name={`guests_${idx}`}
                                id={`guests_${idx}`}
                                value={guest}
                                onChange={value =>
                                  handleGuestChange(idx, value)
                                }
                                className='w-full rounded border px-3 py-2 text-base'
                              />
                            </div>
                            <Button
                              type='button'
                              className='flex-shrink-0 text-gray-400 hover:text-red-500'
                              onClick={() => handleRemoveGuest(idx)}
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
                        onClick={handleAddGuest}
                      >
                        <User className='mr-1 inline-block h-4 w-4' /> Add Guest
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
            {/* Reschedule Reason field if rescheduleBooking */}
            {rescheduleBooking && (
              <div>
                <Label
                  htmlFor='reschedule-reason'
                  text='Reschedule Reason'
                  className='mb-1 block text-sm font-medium text-gray-900'
                />
                <textarea
                  id='reschedule-reason'
                  name='rescheduleReason'
                  className='w-full rounded border px-3 py-2 text-base'
                  value={formData.rescheduleReason || ''}
                  onChange={e =>
                    handleInputChange('rescheduleReason', e.target.value)
                  }
                  placeholder='Enter reason for rescheduling'
                  rows={3}
                />
              </div>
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
            <div className='mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-4'>
              <Button
                type='button'
                className='w-full rounded px-4 py-2 font-medium text-gray-700 hover:bg-gray-100 sm:w-auto'
                onClick={onBack}
                variant='clear'
                disabled={isSubmitting}
              >
                Back
              </Button>
              <Button
                type='submit'
                className='w-full rounded-full bg-orange-500 px-6 py-2 text-base font-semibold text-white hover:bg-orange-600 disabled:opacity-50 sm:w-auto'
                disabled={isSubmitting}
              >
                {rescheduleBooking
                  ? isSubmitting
                    ? 'Rescheduling...'
                    : 'Reschedule'
                  : isSubmitting
                    ? 'Confirming...'
                    : 'Confirm'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BookingConfirmationForm
