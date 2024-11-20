// /* eslint-disable no-empty */
// // import Loading from '@/components/ui/loading';
// import { createClient } from '@/utils/supabase/client'
// import { Loader } from 'lucide-react'
// import Image from 'next/image'
// import { useParams } from 'next/navigation'
// // eslint-disable-next-line @typescript-eslint/no-unused-vars
// import React, { memo, useEffect, useRef, useState } from 'react'

// function ImageComponent({ name }: { name: string }) {
//   const supabase = createClient()
//   const params = useParams()
//   const [ImageUrl, setImageUrl] = useState('')
//   const [isLoading, setisLoading] = useState(true)

//   const fetchSignedUrl = async () => {
//     try {
//       setisLoading(true)
//       const {
//         data: { user }
//       } = await supabase.auth.getUser()
//       // eslint-disable-next-line @typescript-eslint/no-unused-vars
//       const { data, error } = await supabase.storage
//         .from('Media')
//         .createSignedUrl(`public/${user?.id}/${params?.folderId}/${name}`, 3600)

//       setImageUrl(data?.signedUrl || '')
//       // eslint-disable-next-line @typescript-eslint/no-unused-vars
//     } catch (error) {
//     } finally {
//       setisLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchSignedUrl()
//   }, [])

//   if (isLoading) return <Loader className='animate-spin' width={24} />
//   return <Image height={24} width={24} src={ImageUrl} alt='' loading='lazy' />
// }

// export default ImageComponent
import { createClient } from '@/utils/supabase/client'
import { Loader } from 'lucide-react'
import Image from 'next/image'
import { useParams } from 'next/navigation'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { memo, useEffect, useRef, useState, useCallback } from 'react'

interface ImageComponentProps {
  name: string
  src?: string
  alt?: string
  className?: string
}

function ImageComponent({ name, src, alt, className }: ImageComponentProps) {
  const supabase = createClient()
  const params = useParams()
  const [ImageUrl, setImageUrl] = useState(src || '')
  const [isLoading, setisLoading] = useState(true)

  const fetchSignedUrl = useCallback(async () => {
    if (src) return // Skip if src is provided directly

    try {
      setisLoading(true)
      const {
        data: { user }
      } = await supabase.auth.getUser()
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { data, error } = await supabase.storage
        .from('Media')
        .createSignedUrl(`public/${user?.id}/${params?.folderId}/${name}`, 3600)

      setImageUrl(data?.signedUrl || '')
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      // Handle error as needed
    } finally {
      setisLoading(false)
    }
  }, [supabase, params, name, src])

  useEffect(() => {
    fetchSignedUrl()
  }, [fetchSignedUrl])

  if (isLoading) return <Loader className='animate-spin' width={24} />
  return (
    <Image
      height={24}
      width={24}
      src={ImageUrl}
      alt={alt || ''}
      className={className}
      loading='lazy'
    />
  )
}

export default memo(ImageComponent)
