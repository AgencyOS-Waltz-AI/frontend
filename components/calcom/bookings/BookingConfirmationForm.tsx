import { useState } from 'react'
import { MapPin, Globe, User } from 'lucide-react'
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

const BookingConfirmationForm = ({
  booking,
  selectedDate,
  selectedSlot,
  onBack,
  onSubmit
}: IBookingConfirmationFormProps) => {
  const duration = parseInt(
    booking.details.find(
      d => typeof d.text === 'string' && d.text.endsWith('m')
    )?.text || '15'
  )
  const end = selectedSlot.clone().add(duration, 'minute')
  // Format: Friday, May 23, 2025 09:45 – 10:00
  const dateTimeStr = `${selectedDate.format('dddd, MMMM D, YYYY')} ${selectedSlot.format('HH:mm')} – ${end.format('HH:mm')}`

  // Controlled form state
  const [name, setName] = useState(booking.user)
  const [email, setEmail] = useState('example@example.com')
  const [location, setLocation] = useState<'google-meet' | 'zoom'>(
    'google-meet'
  )
  const [notes, setNotes] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Simple validation (required fields)
    if (!name || !email) return
    const data: IBookingFormData = {
      name,
      email,
      location,
      notes
    }
    onSubmit?.(data)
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
                {booking.initials}
              </span>
            </div>
            <div className='mb-1 text-sm font-semibold text-gray-500'>
              {booking.user}
            </div>
          </div>
          {/* Meeting name/title */}
          <div className='mb-6 text-lg font-semibold text-gray-900'>
            {booking.title || 'Meeting name'}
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
              {booking.details.find(d => d.text.includes('location'))?.text ||
                '2 location options'}
            </span>
          </div>
          {/* Location */}
          <div className='mb-4 flex items-center gap-2 text-sm text-gray-700'>
            <Globe className='h-5 w-5 text-gray-400' />
            <span className='text-sm font-normal text-gray-500'>
              {booking.details.find(d => d.text.includes('USA'))?.text ||
                'USA / New York'}
            </span>
          </div>
        </div>
        {/* Right: Confirmation form */}
        <div className='flex flex-1 flex-col px-8 py-10'>
          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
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
                value={name}
                onChange={setName}
                placeholder='Your name'
              />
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
                value={email}
                onChange={setEmail}
                placeholder='example@example.com'
              />
            </div>
            <div>
              <Label
                htmlFor='booking-location'
                text='Location'
                className='mb-1 block text-sm font-medium text-gray-900'
              />
              <div className='mt-1 flex flex-col gap-2'>
                <label className='group flex cursor-pointer items-center gap-2'>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${location === 'google-meet' ? 'border-orange-500 bg-orange-500' : 'border-gray-300 bg-white'}`}
                  >
                    {location === 'google-meet' && (
                      <span className='block h-2.5 w-2.5 rounded-full bg-white' />
                    )}
                  </span>
                  <Input
                    id='location-google-meet'
                    type='radio'
                    name='location'
                    value='google-meet'
                    onChange={() => setLocation('google-meet')}
                    className='hidden'
                    placeholder=''
                  />
                  <span
                    className={`text-base font-semibold ${location === 'google-meet' ? 'text-black' : 'font-normal text-gray-400'}`}
                  >
                    Google Meet
                  </span>
                </label>
                <label className='group flex cursor-pointer items-center gap-2'>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${location === 'zoom' ? 'border-orange-500 bg-orange-500' : 'border-gray-300 bg-white'}`}
                  >
                    {location === 'zoom' && (
                      <span className='block h-2.5 w-2.5 rounded-full bg-white' />
                    )}
                  </span>
                  <Input
                    id='location-zoom'
                    type='radio'
                    name='location'
                    value='zoom'
                    onChange={() => setLocation('zoom')}
                    className='hidden'
                    placeholder=''
                  />
                  <span
                    className={`text-base font-semibold ${location === 'zoom' ? 'text-black' : 'font-normal text-gray-400'}`}
                  >
                    Zoom Video
                  </span>
                </label>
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
                value={notes}
                onChange={e => setNotes(e.target.value)}
                rows={3}
              />
            </div>
            <div className='mb-2 mt-2 flex items-center gap-2'>
              <span className='flex cursor-pointer items-center text-base font-semibold text-gray-700'>
                <User className='mr-1 inline-block h-4 w-4' /> Add Guests
              </span>
            </div>
            <div className='mb-2 mt-2 text-xs text-gray-400'>
              By proceeding, you are agree to our{' '}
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
