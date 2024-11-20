import AssetsHeader from '@/components/pages/assets/AssetHeader'
// import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { Folder, FileText } from 'lucide-react'

const Assets = async () => {
  // const supabase = createClient()
  // const { data: user } = await supabase.auth.getUser()

  return (
    <div className='container mx-auto px-6 py-8'>
      <AssetsHeader title='Assets' />

      <div className='md:grid-cols-2 mt-8 grid gap-6'>
        <Link
          href={`./assets/folders`}
          className='flex items-center gap-4 rounded-lg border p-6 transition-all hover:border-blue-500 hover:shadow-md'
        >
          <div className='rounded-full bg-blue-50 p-3'>
            <Folder className='h-6 w-6 text-blue-600' />
          </div>
          <div>
            <h3 className='text-lg font-semibold'>Folders</h3>
            <p className='text-sm text-gray-600'>
              Organize your assets in folders
            </p>
          </div>
        </Link>

        <Link
          href={`./assets/files`}
          className='flex items-center gap-4 rounded-lg border p-6 transition-all hover:border-blue-500 hover:shadow-md'
        >
          <div className='rounded-full bg-green-50 p-3'>
            <FileText className='h-6 w-6 text-green-600' />
          </div>
          <div>
            <h3 className='text-lg font-semibold'>Files</h3>
            <p className='text-sm text-gray-600'>View and manage your files</p>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Assets
