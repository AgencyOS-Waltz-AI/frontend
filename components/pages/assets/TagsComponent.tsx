// import { createClient } from '@/utils/supabase/client'
// // eslint-disable-next-line @typescript-eslint/no-unused-vars
// import { useParams } from 'next/navigation'
// import React, { memo, useEffect, useState } from 'react'

// function TagsComponent({ name, folderId }: { name: string; folderId: string }) {
//   const supabase = createClient()
//   // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   const [isLoading, setisLoading] = useState(true)

//   const getRowTables = async () => {
//     try {
//       setisLoading(true)

//       const {
//         data: { user }
//       } = await supabase.auth.getUser()
//       // eslint-disable-next-line @typescript-eslint/no-unused-vars
//       const { data, error } = await supabase.storage
//         .from('public/Media')
//         .info(`public/${user?.id}/${folderId}/${name}`)

//       // console.log("tags: ", data, error);

//       // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     } catch (error: any) {
//       console.log(error?.message)
//     } finally {
//       setisLoading(false)
//     }
//   }

//   useEffect(() => {
//     getRowTables()
//   }, [])

//   return <>hello</>
// }

// export default memo(TagsComponent)
import { createClient } from '@/utils/supabase/client'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { useParams } from 'next/navigation'
import React, { memo, useEffect, useState, useCallback } from 'react'

function TagsComponent({ name, folderId }: { name: string; folderId: string }) {
  const supabase = createClient()
  const [isLoading, setisLoading] = useState(true)

  const getRowTables = useCallback(async () => {
    try {
      setisLoading(true)

      const {
        data: { user }
      } = await supabase.auth.getUser()

      const { data, error } = await supabase.storage
        .from('public/Media')
        .info(`public/${user?.id}/${folderId}/${name}`)

      if (error) {
        // console.log('Error fetching data:', error.message)
      } else {
        // console.log('Data:', data)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      // console.log('Fetch error:', error.message)
    } finally {
      setisLoading(false)
    }
  }, [supabase, folderId, name])

  useEffect(() => {
    getRowTables()
  }, [getRowTables])

  return <>{isLoading ? 'Loading...' : 'Hello'}</>
}

export default memo(TagsComponent)
