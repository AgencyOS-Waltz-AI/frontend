import ShowMeetingScheduledConfirmation from '@/components/calcom/bookings/ShowMeetingScheduledConfirmation'

export default function page({ params }: { params: { id: string } }) {
  return (
    <div className='m-auto h-[calc(100vh-66px)] w-full'>
      <ShowMeetingScheduledConfirmation bookingUId={params.id} />
    </div>
  )
}
