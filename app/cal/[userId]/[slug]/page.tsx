'use client'
import EventTypeBooking from '@/components/calcom/event-types/EventTypeBooking'

interface IPageParams {
  userId: string
  slug: string
}

interface IPageProps {
  params: IPageParams
}

export default function CalPage({ params }: IPageProps): JSX.Element {
  const { userId, slug } = params

  return <EventTypeBooking userId={userId} slug={slug} />
}
