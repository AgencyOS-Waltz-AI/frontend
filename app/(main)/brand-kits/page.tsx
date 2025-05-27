'use client'
import { cn } from '@/lib/classMerge'
import React, { useState } from 'react'
import BrandKitHeader from '@/components/brands-kit/helper-component/BrandKitHeader'
import SearchInput from '@/components/shared/SearchInput'
import { EmptyBrandKitPage } from '@/components/ui/empty-brand-kit-page'
import CreateBrandkitModal from '@/components/brands-kit/modals/create-brandkit-modal'
import BrandKitCard from '@/components/brands-kit/cards/brandkit-card'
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

    setBrandKitList([
      ...brandKitList,
      { name, colors: ['#7AE5A4', '#F95252', '#3E39E5'] }
    ])
  }

  const isBrandKitListEmpty = brandKitList.length === 0

  return (
    <div className='w-full px-[30px] py-8'>
      <BrandKitHeader showButtons onCreate={handleOpenModal} />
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