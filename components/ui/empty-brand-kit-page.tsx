import React from 'react'
import Image from 'next/image'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'

interface EmptyBrandKitPageProps {
  handleOpenModal: () => void
  // We don't need the other props since we're not rendering a modal here
}

export const EmptyBrandKitPage: React.FC<EmptyBrandKitPageProps> = ({
  handleOpenModal
}) => {
  return (
    <div className='flex flex-col items-center justify-center rounded-xl py-16'>
      <div className='my-12'>
        <Image
          src='/images/empty-brands-kit.svg'
          alt='Empty no landing page exist'
          width={118}
          height={113}
          className='flex-shrink-0'
        />
      </div>
      <h2 className='font-inter text-center text-lg font-bold tracking-normal text-gray-900'>
        There are no available brand kit to show
      </h2>
      <div className='font-inter text-center text-sm font-normal tracking-normal text-gray-300'>
        Add your first brand kit to start bringing your assets in builder
      </div>

      <Button
        onClick={handleOpenModal}
        variant={'cta'}
        size={'cta'}
        className='mx-auto my-8 flex items-center gap-2 bg-orange-500 py-2 text-white duration-100 ease-in-out hover:bg-orange-600 hover:text-white'
      >
        <Plus className='h-4 w-4 sm:h-5 sm:w-5' /> Create New Brand Kit
      </Button>
    </div>
  )
}