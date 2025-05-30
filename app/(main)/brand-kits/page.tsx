'use client'

import { cn } from '@/lib/classMerge'
import React from 'react'
import BrandKitHeader from '@/components/brands-kit/helper-component/BrandKitHeader'
import SearchInput from '@/components/shared/SearchInput'
import { EmptyBrandKitPage } from '@/components/ui/empty-brand-kit-page'
import { useRouter } from 'next/navigation'

import CreateBrandkitModal from '@/components/brands-kit/modals/create-brandkit-modal'
import PageHeader from '@/components/shared/Header/PageHeader'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import BrandKitCard from '@/components/brands-kit/cards/brandkit-card'
import Title from '@/components/ui/Title'
import { useBrandKits } from '@/hooks/brands-repo/use-brandkits'
import { createBrandRepository } from '@/lib/brand-repo-services'

const BrandsKitPage = () => {
  const router = useRouter()
  const {
    brandKitModalOpen,
    loading,
    brandKitList,
    filteredBrandKits,
    isBrandKitListEmpty,
    handleOpenModal,
    handleCloseModal,
    handleSearchChange,
  } = useBrandKits()

  const handleCreateBrandKit = async (name: string) => {
    try {
      // Call API directly for faster response
      const response = await createBrandRepository(name)
      
      if (response && response.id) {
        // Immediately redirect to the new brand kit page
        router.push(`/brand-kits/${response.id}`)
        // Close the modal
        handleCloseModal()
        return response
      }
      return false
    } catch (error) {
      console.error('Failed to create brand kit:', error)
      return false
    }
  }

  return (
    <div className='w-full px-[30px] py-8 space-y-4'>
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

      <SearchInput
        iconPosition='start'
        placeholder='Search Brand Kits'
        onChange={e => handleSearchChange(e.target.value)}
        wrapperClassName={cn(
          'w-full max-w-[300px] rounded-xl bg-white border border-[#EAECF2]',
          'xl:max-w-[400px]'
        )}
      />

      {loading ? (
        <div className='flex justify-center py-12'>
          <div className='h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent'></div>
        </div>
      ) : brandKitList.length === 0 ? (
        <EmptyBrandKitPage
          isCreateBrandkitModalOpen={brandKitModalOpen}
          handleOpenModal={handleOpenModal}
          handleCreateBrandkitPage={handleCreateBrandKit}
        />
      ) : isBrandKitListEmpty ? (
        <div className='flex flex-col items-center justify-center py-12'>
          <p className='text-lg font-medium text-gray-500'>
            No brand kits match your search
          </p>
        </div>
      ) : (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {filteredBrandKits.map(brandKit => (
            <BrandKitCard
              key={brandKit.id}
              id={brandKit.id}
              name={brandKit.name}
              styleAssets={brandKit.styleAssets}
              colors={brandKit.colors}
            />
          ))}
        </div>
      )}

      {brandKitModalOpen && (
        <CreateBrandkitModal
          mode='create'
          handleSubmit={handleCreateBrandKit}
          onClose={handleOpenModal}
        />
      )}
    </div>
  )
}

export default BrandsKitPage