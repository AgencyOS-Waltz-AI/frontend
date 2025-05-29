import { Suspense } from 'react'
import JourneyList from './_components/JourneyList'
import JourneyHeader from './_components/JourneyHeader'
import JourneySearch from './_components/JourneySearch'

export default function JourneyPage() {
  return (
    <div className='min-h-screen p-6'>
      <JourneyHeader />
      <div className='mb-4 border-b border-gray-200'></div>
      <Suspense fallback={<div>Loading...</div>}>
        <JourneySearch />
        <JourneyList />
      </Suspense>
    </div>
  )
}
