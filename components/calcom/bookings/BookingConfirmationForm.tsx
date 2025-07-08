import Button from '@/components/ui/Button'
import Label from '@/components/ui/Label'
import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import { IBookingConfirmationFormPropsFixed } from '../types/booking'
import { IBookingField } from '../types/event'
import { BookingFormDetails } from './BookingFormDetails'
import { DefaultFormFields } from './DefaultFormFields'
import { FormField } from './FormField'
import { useBookingForm } from './hooks/useBookingForm'

if (!dayjs.prototype.tz) {
  dayjs.extend(utc)
  dayjs.extend(timezone)
}

const BookingConfirmationForm = (props: IBookingConfirmationFormPropsFixed) => {
  const {
    booking,
    selectedDate,
    selectedSlot,
    onBack,
    selectedTimezone,
    rescheduleBooking,
    disableAllFields = false
  } = props

  const {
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
  } = useBookingForm(props)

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

  const renderFormFields = () => {
    if (bookingFields.length > 0) {
      return (
        <>
          {/* Name field */}
          {bookingFields.find(field => field.type === 'name') && (
            <FormField
              field={
                bookingFields.find(
                  field => field.type === 'name'
                ) as IBookingField
              }
              formData={formData}
              errors={errors}
              booking={booking}
              disableAllFields={disableAllFields}
              rescheduleBooking={rescheduleBooking}
              onInputChange={handleInputChange}
              onGuestChange={handleGuestChange}
              onAddGuest={handleAddGuest}
              onRemoveGuest={handleRemoveGuest}
            />
          )}

          {/* Email field */}
          {bookingFields.find(field => field.type === 'email') && (
            <FormField
              field={
                bookingFields.find(
                  field => field.type === 'email'
                ) as IBookingField
              }
              formData={formData}
              errors={errors}
              booking={booking}
              disableAllFields={disableAllFields}
              rescheduleBooking={rescheduleBooking}
              onInputChange={handleInputChange}
              onGuestChange={handleGuestChange}
              onAddGuest={handleAddGuest}
              onRemoveGuest={handleRemoveGuest}
            />
          )}

          {/* Location field */}
          {bookingFields.find(
            field =>
              field.type === 'radioInput' && field.getOptionsAt === 'locations'
          ) && (
            <FormField
              field={
                bookingFields.find(
                  field =>
                    field.type === 'radioInput' &&
                    field.getOptionsAt === 'locations'
                ) as IBookingField
              }
              formData={formData}
              errors={errors}
              booking={booking}
              disableAllFields={disableAllFields}
              rescheduleBooking={rescheduleBooking}
              onInputChange={handleInputChange}
              onGuestChange={handleGuestChange}
              onAddGuest={handleAddGuest}
              onRemoveGuest={handleRemoveGuest}
            />
          )}

          {/* Notes field */}
          {bookingFields.find(field => field.type === 'textarea') && (
            <FormField
              field={
                bookingFields.find(
                  field => field.type === 'textarea'
                ) as IBookingField
              }
              formData={formData}
              errors={errors}
              booking={booking}
              disableAllFields={disableAllFields}
              rescheduleBooking={rescheduleBooking}
              onInputChange={handleInputChange}
              onGuestChange={handleGuestChange}
              onAddGuest={handleAddGuest}
              onRemoveGuest={handleRemoveGuest}
            />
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
            .map(field => (
              <FormField
                key={field.name}
                field={field}
                formData={formData}
                errors={errors}
                booking={booking}
                disableAllFields={disableAllFields}
                rescheduleBooking={rescheduleBooking}
                onInputChange={handleInputChange}
                onGuestChange={handleGuestChange}
                onAddGuest={handleAddGuest}
                onRemoveGuest={handleRemoveGuest}
              />
            ))}
        </>
      )
    }

    return (
      <DefaultFormFields
        formData={formData}
        errors={errors}
        booking={booking}
        disableAllFields={disableAllFields}
        rescheduleBooking={rescheduleBooking}
        onInputChange={handleInputChange}
        onGuestChange={handleGuestChange}
        onAddGuest={handleAddGuest}
        onRemoveGuest={handleRemoveGuest}
      />
    )
  }

  return (
    <div className='fixed inset-0 flex w-full items-start justify-center overflow-y-auto bg-white p-4'>
      <div className='my-4 flex w-full max-w-[800px] flex-col overflow-hidden rounded-xl border bg-white shadow max-md:flex-col md:flex-row'>
        {/* Left: Booking details */}
        <BookingFormDetails
          booking={booking}
          rescheduleBooking={rescheduleBooking}
          duration={duration}
          dateTimeStr={dateTimeStr}
          userName={userName}
          timezoneToShow={timezoneToShow}
        />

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

            {renderFormFields()}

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
