import JourneySideBar from '../_components/SideBar'
import JourneyWorkSpace from '../_components/JourneyWorkSpace'

export default function AddJourneyPage() {
  return (
    <div className='flex h-[calc(100vh-8vh)]'>
      <JourneySideBar />
      <JourneyWorkSpace />
    </div>
  )
}
