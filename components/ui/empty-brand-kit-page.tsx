import React from 'react'
import Image from 'next/image'
import Button from '@/components/ui/Button'
import CreateBrandkitModal from '../brands-kit/modals/create-brandkit-modal'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface EmptyBrandKitPageProps {
  isCreateBrandkitModalOpen: boolean
  handleOpenModal: () => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  handleCreateBrandkitPage: (name: string) => Promise<any>
}

export const EmptyBrandKitPage: React.FC<EmptyBrandKitPageProps> = ({
  isCreateBrandkitModalOpen,
  handleOpenModal,
  handleCreateBrandkitPage
}) => {
  const router = useRouter()

  const handleSubmit = async (name: string) => {
    const result = await handleCreateBrandkitPage(name)
    if (result && result.id) {
      router.push(`/brand-kits/${result.id}`)
    }
  }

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
      <h1 className='font-inter text-center text-[18px] font-bold leading-[28px] tracking-normal'>
        There are no available brand kit to show
      </h1>
      <div className='font-inter text-center text-[14px] font-normal leading-[22px] tracking-normal text-[#646363]'>
        Add your first brand kit to start bringing your assets in builder
      </div>

      <Button
        onClick={handleOpenModal}
        variant={'cta'}
        size={'cta'}
        className='mx-auto my-8 flex items-center gap-2 bg-[#2E6CFF] py-2 text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
      >
        <Plus className='h-4 w-4 sm:h-5 sm:w-5' /> Create New Brand Kit
      </Button>

      {isCreateBrandkitModalOpen && (
        <CreateBrandkitModal
          mode='create'
          handleSubmit={handleSubmit}
          onClose={handleOpenModal}
        />
      )}
    </div>
  )
}