import Sidebar from '@/components/shared/Sidebar.tsx'
import AssetsHeader from '@/components/pages/assets/AssetHeader.tsx'
import AssetSearchHeader from '@/components/pages/assets/AssetSearchHeader.tsx'
import AssetTable from '@/components/pages/assets/AssetTable.tsx'
import { createClient } from '@/utils/supabase/server'

const Assets = async () => {
  const supabase = createClient()

  const { data: user } = await supabase.auth.getUser()
  console.log('user: ', user?.user?.id)

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { data, error } = await supabase.storage
    .from(`Media`)
    .list(`public/${user?.user?.id}`, {
      limit: 10,
      offset: 0
    })

  console.log('supabase: ', data)

  return (
    <div>
      <div className='flex flex-grow'>
        <Sidebar />
        <div className='w-full p-5'>
          <AssetsHeader title='Files' />
          <AssetSearchHeader />
          <AssetTable type='folders' data={data} />
        </div>
      </div>
    </div>
  )
}

export default Assets
