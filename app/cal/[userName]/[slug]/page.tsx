'use client'
import EventTypeBooking from '@/components/calcom/event-types/EventTypeBooking'

interface IPageParams {
  userName: string
  slug: string
}

interface IPageProps {
  params: IPageParams
}

export default function CalPage({ params }: IPageProps): JSX.Element {
  const { userName, slug } = params
  return <EventTypeBooking userName={userName} slug={slug} />
}
