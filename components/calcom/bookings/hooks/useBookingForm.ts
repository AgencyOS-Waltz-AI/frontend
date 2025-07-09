import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { bookingApi } from '@/components/calcom/api/booking'
import { calcomApi } from '@/components/calcom/api/client'
import {
  IApiBookingResponse,
  IBookingConfirmationFormPropsFixed,
  IFormData
} from '@/components/calcom/types/booking'
import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import { isValidPhoneNumber } from 'libphonenumber-js'
import { useCallback, useState } from 'react'

if (!dayjs.prototype.tz) {
  dayjs.extend(utc)
  dayjs.extend(timezone)
}

export const useBookingForm = (props: IBookingConfirmationFormPropsFixed) => {
  const {
    booking,
    selectedDate,
    selectedSlot,
    selectedTimezone,
    rescheduleBooking,
    onSubmit
  } = props

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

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

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email)
  }

  const handleInputChange = useCallback(
    (fieldName: string, value: string | string[]) => {
      setFormData(prev => ({
        ...prev,
        [fieldName]: value
      }))
    },
    []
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
  }, [bookingFields, formData, booking.singleEvent?.locations])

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

  return {
    formData,
    errors,
    isSubmitting,
    error,
    bookingFields,
    handleInputChange,
    handleGuestChange,
    handleAddGuest,
    handleRemoveGuest,
    handleSubmit
  }
}
