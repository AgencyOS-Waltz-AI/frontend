'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useCal } from '../UnifiedCalProvider'
import MeetingScheduledConfirmation from './MeetingScheduledConfirmation'
import { isPastDate } from '../utils/commonUtils'

export default function ShowMeetingScheduledConfirmation({
  bookingUId
}: {
  bookingUId: string
}) {
  const router = useRouter()
  const {
    fetchBookingByUid,
    rescheduleBooking,
    cancelBooking,
    sanitizeUserName
  } = useCal()

  const [showCancellationForm, setShowCancellationForm] =
    useState<boolean>(false)
  const [cancelReason, setCancelReason] = useState<string>('')
  const [localCancelSuccess, setLocalCancelSuccess] = useState<boolean>(false)

  const handleCancelClick = () => {
    setShowCancellationForm(true)
  }

  const handleCancellationNevermind = () => {
    setShowCancellationForm(false)
  }

  const handleCancellationConfirm = (reason: string) => {
    cancelBooking(rescheduleBooking?.uid || '', reason).then(() => {
      setShowCancellationForm(false)
      setCancelReason(reason)
      setLocalCancelSuccess(true)
    })
  }

  // Add this handler before the render logic
  const handleReschedule = () => {
    router.push(
      `/cal/${sanitizeUserName}/${rescheduleBooking?.eventType?.slug}?bookingId=${rescheduleBooking?.uid}`
    )
  }

  const handleBackToBookings = () => {
    setLocalCancelSuccess(false)
    setCancelReason('')
    router.push('/cal/bookings')
  }

  useEffect(() => {
    if (bookingUId) {
      fetchBookingByUid(bookingUId)
    }
  }, [bookingUId])

  useEffect(() => {
    if (rescheduleBooking) {
      setCancelReason(rescheduleBooking.cancellationReason || '')
    }
  }, [rescheduleBooking])

  return rescheduleBooking ? (
    <div className='fixed inset-0 z-50 bg-white'>
      <MeetingScheduledConfirmation
        booking={rescheduleBooking}
        onBackToBookings={handleBackToBookings}
        onCancelClick={handleCancelClick}
        showCancellationForm={showCancellationForm}
        onNevermind={handleCancellationNevermind}
        onCancelEvent={handleCancellationConfirm}
        mode={
          localCancelSuccess || rescheduleBooking.status === 'cancelled'
            ? 'canceled'
            : isPastDate(rescheduleBooking.start)
              ? 'past'
              : 'confirmed'
        }
        cancelReason={cancelReason}
        rescheduleBooking={null}
        onReschedule={handleReschedule}
      />
    </div>
  ) : null
}
