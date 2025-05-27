'use client'

import { cn } from '@/lib/classMerge'
import React, { useState, useEffect } from 'react'
import BrandKitHeader from '@/components/brands-kit/helper-component/BrandKitHeader'
import SearchInput from '@/components/shared/SearchInput'
import { EmptyBrandKitPage } from '@/components/ui/empty-brand-kit-page'

import CreateBrandkitModal from '@/components/brands-kit/modals/create-brandkit-modal'
import PageHeader from '@/components/shared/Header/PageHeader'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import {
  createBrandRepository,
  fetchBrandRepositories,
  deleteBrandRepository,
  updateBrandRepositoryName
} from '@/lib/brand-repo-services'
import BrandKitCard from '@/components/brands-kit/cards/brandkit-card'
import Title from '@/components/ui/Title'

const BrandsKitPage = () => {
  const [brandKitModalOpen, setBrandKitModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [brandKitList, setBrandKitList] = useState<
    {
      id: string
      name: string
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      styleAssets?: Record<string, any> | null
      colors: string[]
    }[]
  >([])

  const defaultColors = ['#7AE5A4', '#F95252', '#3E39E5']

  // Fetch brand kits when component mounts
  useEffect(() => {
    const loadBrandKits = async () => {
      try {
        const repositories = await fetchBrandRepositories()
        console.log({ repositories })

        // Map the API response to the format expected by the component
        const formattedKits = repositories.map(repo => ({
          id: repo.id,
          name: repo.brandName,
          styleAssets: repo.styleAssets || null,
          colors: defaultColors
        }))

        setBrandKitList(formattedKits)
      } catch (error) {
        console.error('Failed to fetch brand kits:', error)
      } finally {
        setLoading(false)
      }
    }

    loadBrandKits()
  }, [])

  const handleOpenModal = () => setBrandKitModalOpen(!brandKitModalOpen)

  // Filter brand kits by search query if one exists
  const filteredBrandKits = searchQuery.trim()
    ? brandKitList.filter(kit => {
        const displayName = kit.styleAssets?.brandName || kit.name
        return displayName.toLowerCase().includes(searchQuery.toLowerCase())
      })
    : brandKitList

  const isBrandKitListEmpty = filteredBrandKits.length === 0

  // Handle deleting a brand kit from the list
  const handleDeleteBrandKit = async (id: string) => {
    try {
      const response = await deleteBrandRepository(id)
      if (response) {
        setBrandKitList(brandKitList.filter(kit => kit.id !== id))
      }
    } catch (error) {
      console.error('Failed to delete brand kit:', error)
    }
  }

  // Handle editing a brand kit in the list
  const handleEditBrandKit = async (id: string, newName: string) => {
    try {
      const response = await updateBrandRepositoryName(id, newName)
      if (response) {
        setBrandKitList(
          brandKitList.map(kit => {
            if (kit.id === id) {
              // Update the styleAssets with the new name
              const updatedStyleAssets = {
                ...(kit.styleAssets || {}),
                brandName: newName
              }
              return { ...kit, styleAssets: updatedStyleAssets, name: newName }
            }
            return kit
          })
        )
      }
    } catch (error) {
      console.error('Failed to update brand kit:', error)
    }
  }

  const handleCreateBrandkitPage = async (name: string) => {
    const response = await createBrandRepository(name)

    if (response) {
      // Add the new repository to the list
      setBrandKitList([
        ...brandKitList,
        {
          id: response.id,
          name: response.brandName,
          styleAssets: response.styleAssets,
          colors: defaultColors
        }
      ])
      // Close the modal after successful creation
      setBrandKitModalOpen(false)
    }
  }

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

      <SearchInput
        iconPosition='start'
        placeholder='Search Brand Kits'
        onChange={e => setSearchQuery(e.target.value)}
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
          handleCreateBrandkitPage={handleCreateBrandkitPage}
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
              onDelete={handleDeleteBrandKit}
              onEdit={handleEditBrandKit}
            />
          ))}
        </div>
      )}

      {brandKitModalOpen && (
        <CreateBrandkitModal
          mode='create'
          handleSubmit={handleCreateBrandkitPage}
          onClose={handleOpenModal}
        />
      )}
    </div>
  )
}

export default BrandsKitPage
