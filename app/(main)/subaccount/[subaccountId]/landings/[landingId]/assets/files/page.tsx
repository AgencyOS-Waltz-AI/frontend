// import Sidebar from '@/components/shared/Sidebar.tsx'
import AssetsHeader from '@/components/pages/assets/AssetHeader.tsx'
import AssetSearchHeader from '@/components/pages/assets/AssetSearchHeader.tsx'
import AssetTable from '@/components/pages/assets/AssetTable.tsx'
import { assets } from '@/components/pages/assets/files/data.ts'

const Assets = () => {
  return (
    // <div>
    //   <div className='flex flex-grow'>
    //     {/* <Sidebar /> */}
    //     <div className='w-full p-5'>
    //       <AssetsHeader title='Files' />
    //       <AssetSearchHeader />
    //       <AssetTable data={assets} />
    //     </div>
    //   </div>
    // </div>
    <div className='w-full px-[30px] py-8'>
      <div className='flex items-center justify-between border-b border-ui-semiGray pb-8'>
        <AssetsHeader title='Files' />
      </div>
      <div className='mt-6'>
        <AssetSearchHeader />
        <AssetTable data={assets} />
      </div>
    </div>
  )
}

export default Assets
