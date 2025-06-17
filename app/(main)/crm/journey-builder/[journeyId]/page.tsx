import JourneySideBar from '../_components/SideBar'
import JourneyWorkSpace from '../_components/JourneyWorkSpace'
import BackDrop from '@/components/ui/BackDrop'

export default function AddJourneyPage() {
  return (
    <>
      {/* Main content */}
      <div className='relative flex h-[calc(100vh-8vh)]'>
        <div className='relative z-10'>
          <JourneySideBar />
        </div>
        <div className='relative z-0'>
          <JourneyWorkSpace />
        </div>
      </div>

      {/* Mobile overlay */}
      <BackDrop
        description='Journey creation is not supported on mobile devices. Please use a desktop or tablet device.'
        buttonText='Go To Journey List'
        linkRoute='/crm/journey'
      />
    </>
  )
}
