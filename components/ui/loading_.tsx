import React from 'react'
import Loader from '../shared/Loader/Loader'

export const MainLoader = () => {

  return (
    <div className='flex flex-col space-y-2 text-xl items-center justify-center' role='status'>
      <Loader />
    </div>
  )
}


