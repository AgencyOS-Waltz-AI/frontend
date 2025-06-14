import React from 'react'
import Loader from '@/components/ui/loader'

interface SidebarLoaderProps {
  message?: string
}

const SidebarLoader: React.FC<SidebarLoaderProps> = ({
  message = 'Loading...'
}) => {
  return (
    <div className='flex h-full flex-col items-center justify-center'>
      <Loader size='medium' />
      <p className='mt-4 text-gray-600'>{message}</p>
    </div>
  )
}

export default SidebarLoader
