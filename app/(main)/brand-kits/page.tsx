'use client'
import { cn } from '@/lib/classMerge'
import React, { useState } from 'react'
import Title from '@/components/ui/Title'
import { Plus } from 'lucide-react'
import Button from '@/components/ui/Button'
import SearchInput from '@/components/shared/SearchInput'
import { EmptyBrandKitPage } from '@/components/ui/empty-brand-kit-page'
import CreateBrandkitModal from '@/components/brands-kit/modals/create-brandkit-modal'
import BrandKitCard from '@/components/brands-kit/cards/brandkit-card'

// Search section component
const SearchSection = ({
  onChange
}: {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}) => (
  <div className='mt-6 flex w-full flex-col items-center gap-3 pb-5 sm:flex-row sm:items-start'>
    <div>
      <SearchInput
        iconPosition='start'
        placeholder='Search Brand Kits'
        onChange={onChange}
        wrapperClassName={cn(
          'w-full max-w-[300px] rounded-xl bg-white border border-[#EAECF2]',
          'xl:max-w-[400px]'
        )}
      />
    </div>
  </div>
)

// Main page component
const BrandsKitPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [brandKitModalOpen, setBrandKitModalOpen] = useState(false)

  const handleOpenModal = () => setBrandKitModalOpen(!brandKitModalOpen)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearchQuery(e.target.value)

  const [brandKitList, setBrandKitList] = useState<
    { name: string; colors: string[] }[]
  >([])
  const handleCreateBrandkitPage = (name: string) => {
    // Implementation for creating brand kit page
    setBrandKitList([
      ...brandKitList,
      { name, colors: ['#7AE5A4', '#F95252', '#3E39E5'] }
    ])
  }

  const isBrandKitListEmpty = brandKitList.length === 0

  return (
    <div className='w-full px-[30px] py-8'>
      <div className='flex items-center justify-between border-b border-gray-200 pb-5'>
        <div>
          <Title
            tag='h5'
            text='Brand Kits'
            className='font-inter text-[32px] font-bold leading-[40px] text-[#1D2126]'
          />
          <h3 className='font-inter mt-1 text-[14px] font-normal leading-[22px] text-[#5C6167]'>
            Manage your brand assets in easy way
          </h3>
        </div>
        <Button
          variant={'cta'}
          size={'cta'}
          className={cn(
            'flex items-center gap-2 whitespace-nowrap rounded-full bg-[#2E6CFF] px-6 py-3 text-white',
            'text-sm sm:text-base',
            'transition duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          )}
          onClick={handleOpenModal}
        >
          <Plus className='h-4 w-4 sm:h-5 sm:w-5' />
          Create New Brand Kit
        </Button>
      </div>

      <SearchSection onChange={handleSearch} />

      {isBrandKitListEmpty ? (
        <EmptyBrandKitPage
          isCreateBrandkitModalOpen={brandKitModalOpen}
          handleOpenModal={handleOpenModal}
          handleCreateBrandkitPage={handleCreateBrandkitPage}
        />
      ) : (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {brandKitList.map((brandKit, id) => (
            <BrandKitCard key={id} {...brandKit} />
          ))}
        </div>
      )}

      {brandKitModalOpen && (
        <CreateBrandkitModal
          handleSubmit={handleCreateBrandkitPage}
          onClose={handleOpenModal}
        />
      )}
    </div>
  )
}

export default BrandsKitPage
