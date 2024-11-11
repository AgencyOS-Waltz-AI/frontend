import LandingsOverview from '@/components/pages/landings/LandingsOverview'
import Header from '@/components/shared/Header/Header'
import Sidebar from '@/components/shared/Sidebar'

export default async function Home() {
  return (
    <div className='flex h-full flex-col'>
      <Header />
      <div className='flex flex-grow'>
        <Sidebar />
        <LandingsOverview />
      </div>
    </div>
  )
}
