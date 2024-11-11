'use server'
// import Sidebar from '@/components/shared/Sidebar.tsx'
// import AssetsHeader from '@/components/pages/assets/AssetHeader.tsx'
// import AssetSearchHeader from '@/components/pages/assets/AssetSearchHeader.tsx'
// import AssetTable from '@/components/pages/assets/AssetTable.tsx'
import { createClient } from '@/utils/supabase/server'
import AsstsTableContainer from '@/components/pages/assets/AsstsTableContainer'

const Assets = async ({
  params
}: {
  params: Promise<{ folderId: string }>
}) => {
  const supabase = createClient()
  const { folderId } = await params

  const {
    data: { user }
  } = await supabase.auth.getUser()

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { data, error } = await supabase.storage
    .from(`Media`)
    .list(`public/${user?.id}/${folderId}`, {
      limit: 10,
      offset: 0,
      sortBy: {
        order: 'desc',
        column: 'created_at'
      }
    })

  // console.log(data);

  return (
    <div>
      <AsstsTableContainer data={data} />
    </div>
  )
}

export default Assets
