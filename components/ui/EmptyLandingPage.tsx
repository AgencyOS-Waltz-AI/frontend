import React from 'react'
import Image from 'next/image'
import Button from '@/components/ui/Button'
import ModalCreateLanding from '@/components/pages/landings/modals/ModalCreateLanding'

interface EmptyLandingPageProps {
  isCreateLandingModalOpen: boolean
  handleOpenModal: () => void
  handleCreateLandingPage: (name: string) => void
}

export const EmptyLandingPage: React.FC<EmptyLandingPageProps> = ({
  isCreateLandingModalOpen,
  handleOpenModal,
  handleCreateLandingPage
}) => {
  return (
    <div className='flex flex-col items-center justify-center rounded-xl border border-[#EDEDED] bg-white py-16 shadow'>
      <div className=''>
        <Image
          src='/images/Empty.svg'
          alt='Empty no landing page exist'
          width={192}
          height={192}
          className='flex-shrink-0'
        />
      </div>
      <h1 className='my-3 text-center text-lg font-bold xl:text-3xl'>
        You haven&apos;t created any web pages yet.
      </h1>
      <div className='text-[#646363] text-sm xl:text-lg'>
        Start by creating your first one—it&apos;s quick and easy.
      </div>

      <Button
        onClick={handleOpenModal}
        variant={'cta'}
        size={'cta'}
        className='mx-auto my-6 flex items-center gap-2 bg-orange-500 text-white duration-100 ease-in-out hover:bg-orange-600 hover:text-white'
      >
        Add First Web Page
      </Button>

      {isCreateLandingModalOpen && (
        <ModalCreateLanding
          handleSubmit={handleCreateLandingPage}
          onClose={handleOpenModal}
        />
      )}
    </div>
  )
}

