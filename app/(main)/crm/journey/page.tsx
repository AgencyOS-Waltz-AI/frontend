import JourneyList from './_components/JourneyList'
import JourneyHeader from './_components/JourneyHeader'
export default function JourneyPage() {
  return (
    <div className='min-h-screen p-6'>
      <JourneyHeader />
      <div className='mb-4 border-b border-gray-200'></div>
      <JourneyList />
    </div>
  )
}
