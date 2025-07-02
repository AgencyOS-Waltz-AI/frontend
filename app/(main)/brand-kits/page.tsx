'use client'

import { cn } from '@/lib/classMerge'
import React, { useState } from 'react'
import { EmptyBrandKitPage } from '@/components/ui/empty-brand-kit-page'
import { useRouter } from 'next/navigation'

import SearchInput from '@/components/shared/SearchInput'
import CreateBrandkitModal from '@/components/brands-kit/modals/create-brandkit-modal'
import { PageHeader } from '@/components/shared/Header/PageHeader'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import BrandKitCard from '@/components/brands-kit/cards/brandkit-card'
import { useBrandKits } from '@/hooks/brands-repo/use-brandkits'
import { createBrandRepository } from '@/lib/brand-repo-services'
import { useToast } from '@/hooks/use-toast'
import { checkIfBrandRepoNameAlreadyExist } from '@/utils/brandkit'
import Loader from '@/components/shared/Loader/Loader'

const BrandsKitPage = () => {
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const {
    loading,
    brandKitList,
    filteredBrandKits,
    isBrandKitListEmpty,
    handleSearchChange,
    extractMaxThreeColors,
    handleDeleteBrandKit
  } = useBrandKits()

  const { toast } = useToast()

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  const handleCreateBrandKit = async (name: string) => {
    try {
      const nameExists = checkIfBrandRepoNameAlreadyExist(name, brandKitList)
      if (nameExists) {
        console.error('A brand kit with this name already exists')
        toast({
          title: 'Name already exist.',
          description:
            'Brand repo with this name aleady exist. please try with another name',
          variant: 'destructive'
        })
        closeModal()
        return
      }

      const response = await createBrandRepository(name)

      if (response && response.id) {
        closeModal()
        toast({
          title: 'Brand kit',
          description: 'Brand kit created successfully',
          variant: 'success'
        })
        setTimeout(() => {
          router.push(`/brand-kits/${response.id}`)
        }, 100)

        return response
      }
      return false
    } catch (error) {
      console.error('Failed to create brand kit:', error)
      return false
    }
  }

  return (
    <div className='w-full space-y-4 px-[30px] py-8'>
      <PageHeader
        title='Brand Kits'
        description='Manage your brand assets in easy way'
      >
        <Button
          variant='cta'
          size='cta'
          className={cn(
            'flex items-center gap-2 whitespace-nowrap rounded-full bg-orange-500 px-5 py-2 text-white',
            'text-sm sm:text-base',
            'transition duration-100 ease-in-out hover:bg-orange-600 hover:text-white'
          )}
          onClick={openModal}
        >
          <Plus className='h-4 w-4 sm:h-5 sm:w-5' />
          Create New Brand Kit
        </Button>
      </PageHeader>

      <SearchInput
        iconPosition='start'
        placeholder='Search Brand Kits'
        onChange={e => handleSearchChange(e.target.value)}
        wrapperClassName={cn(
          'w-full max-w-full rounded-full bg-white border border-gray-100',
          'sm:max-w-[300px]'
        )}
      />

      {loading ? (
        <div className='flex h-[50vh] items-center justify-center py-12'>
          <Loader />
        </div>
      ) : brandKitList.length === 0 ? (
        <EmptyBrandKitPage handleOpenModal={openModal} />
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
              colors={extractMaxThreeColors(brandKit)}
              brandKitList={brandKitList}
              handleDeleteBrandKit={handleDeleteBrandKit}
            />
          ))}
        </div>
      )}

      {isModalOpen && (
        <CreateBrandkitModal
          mode='create'
          handleSubmit={handleCreateBrandKit}
          onClose={closeModal}
        />
      )}
    </div>
  )
}

export default BrandsKitPage
