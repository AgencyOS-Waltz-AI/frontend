import { Loader } from 'lucide-react'
import React from 'react'

export const MainLoader = () => {

  return (
    <div className='flex flex-col space-y-2 text-xl items-center justify-center' role='status'>
      <Loader size={32} className='mx-auto animate-spin text-[#BED1FF80]' />
      <div className='text-black text-sm lg:text-base font-semibold'>Loading...</div>
    </div>
  )
}


