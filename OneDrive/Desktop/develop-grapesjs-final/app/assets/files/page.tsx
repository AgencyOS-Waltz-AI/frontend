import Sidebar from '@/components/shared/Sidebar.tsx'
import AssetsHeader from '@/components/pages/assets/AssetHeader.tsx'
import AssetSearchHeader from '@/components/pages/assets/AssetSearchHeader.tsx'
import AssetTable from '@/components/pages/assets/AssetTable.tsx'
import { assets } from '@/components/pages/assets/files/data.ts'

const Assets = () => {
  return (
    <div>
      <div className='flex flex-grow'>
        <Sidebar />
        <div className='w-full p-5'>
          <AssetsHeader title='Files' />
          <AssetSearchHeader />
          <AssetTable data={assets} />
        </div>
      </div>
    </div>
  )
}

export default Assets
