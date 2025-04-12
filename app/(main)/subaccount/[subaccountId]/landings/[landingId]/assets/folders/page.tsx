// // import Sidebar from '@/components/shared/Sidebar.tsx'
// import AssetsHeader from '@/components/pages/assets/AssetHeader.tsx'
// import AssetSearchHeader from '@/components/pages/assets/AssetSearchHeader.tsx'
// import AssetTable from '@/components/pages/assets/AssetTable.tsx'
// import { createClient } from '@/utils/supabase/server'

// const Assets = async () => {
//   const supabase = createClient()

//   const { data: user } = await supabase.auth.getUser()
//   console.log('user: ', user?.user?.id)

//   // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   const { data, error } = await supabase.storage
//     .from(`Media`)
//     .list(`public/${user?.user?.id}`, {
//       limit: 10,
//       offset: 0
//     })

//   console.log('supabase: ', data)

//   return (
//     <div className='w-full px-[30px] py-8'>
//       <div className='flex items-center justify-between border-b border-ui-semiGray pb-8'>
//         <AssetsHeader title='Files' />
//       </div>
//       <div className='mt-6'>
//         <AssetSearchHeader />
//         <AssetTable type='folders' data={data} />
//       </div>
//     </div>
//   )
// }

// export default Assets
// import Sidebar from '@/components/shared/Sidebar.tsx'
import AssetsHeader from '@/components/pages/assets/AssetHeader.tsx'
import AssetSearchHeader from '@/components/pages/assets/AssetSearchHeader.tsx'
import AssetTable from '@/components/pages/assets/AssetTable.tsx'
import { createClient } from '@/utils/supabase/server'

// Add this interface before the Assets component
interface Asset {
  id: string
  name: string
  type: string
  format: string
  size: string
  tags: string[]
  updated_at: string
  url: string
}

const Assets = async () => {
  const supabase = createClient()

  const { data: user } = await supabase.auth.getUser()
  // console.log('user: ', user?.user?.id)

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { data, error } = await supabase.storage
    .from(`Media`)
    .list(`public/${user?.user?.id}`, {
      limit: 10,
      offset: 0
    })

  // console.log('supabase: ', data)

  // Transform Supabase data to match Assets interface
  const transformedData: Asset[] =
    data?.map(item => ({
      id: item.id,
      name: item.name,
      type: item.metadata?.mimetype?.split('/')[0] || 'unknown',
      format: item.metadata?.mimetype?.split('/')[1] || 'unknown',
      size: item.metadata?.size || '0',
      tags: [],
      updated_at: item.updated_at,
      url: item.name // Add URL if needed
    })) || []

  return (
    <div className='w-full px-[30px] py-8'>
      <div className='flex items-center justify-between border-b border-ui-semiGray pb-8'>
        <AssetsHeader title='Files' />
      </div>
      <div className='mt-6'>
        <AssetSearchHeader />
        <AssetTable type='folders' data={transformedData} />
      </div>
    </div>
  )
}

export default Assets
