'use server'
import { createClient } from '@/utils/supabase/server'
import AsstsTableContainer from '@/components/pages/assets/AsstsTableContainer'
import type { Assets } from '@/components/pages/assets/AssetTable'

const AssetsComponent = async ({
  params
}: {
  params: Promise<{ folderId: string }>
}) => {
  const supabase = createClient()
  const { folderId } = await params

  const {
    data: { user }
  } = await supabase.auth.getUser()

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

  if (error) {
    console.error('Error fetching data:', error)
    return null
  }

  // Transform FileObject data to Assets type
  const transformedData: Assets[] =
    data?.map(file => ({
      id: file.id,
      name: file.name,
      url: file.metadata?.path
        ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/Media/${file.metadata.path}`
        : undefined,
      type: file.metadata?.mimetype?.split('/')[0] || '',
      format: file.metadata?.mimetype?.split('/')[1] || '',
      size: file.metadata?.size?.toString() || '0',
      tags: [],
      updated_at: file.updated_at || file.created_at
    })) || []

  return (
    <div className='w-full px-[30px] py-8'>
      <AsstsTableContainer data={transformedData} />
    </div>
  )
}

export default AssetsComponent

// 'use server'
// import { createClient } from '@/utils/supabase/server'
// import AsstsTableContainer from '@/components/pages/assets/AsstsTableContainer'

// const Assets = async ({
//   params
// }: {
//   params: Promise<{ folderId: string }>
// }) => {
//   const supabase = createClient()
//   const { folderId } = await params

//   const {
//     data: { user }
//   } = await supabase.auth.getUser()

//   // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   const { data, error } = await supabase.storage
//     .from(`Media`)
//     .list(`public/${user?.id}/${folderId}`, {
//       limit: 10,
//       offset: 0,
//       sortBy: {
//         order: 'desc',
//         column: 'created_at'
//       }
//     })

//   return (
//     <div className='w-full px-[30px] py-8'>
//       <AsstsTableContainer data={data} />
//     </div>
//   )
// }

// export default Assets
