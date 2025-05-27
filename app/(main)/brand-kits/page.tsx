'use client'
import { cn } from '@/lib/classMerge'
import React, { useState, useEffect } from 'react'
import BrandKitHeader from '@/components/brands-kit/helper-component/BrandKitHeader'
import SearchInput from '@/components/shared/SearchInput'
import { EmptyBrandKitPage } from '@/components/ui/empty-brand-kit-page'
import CreateBrandkitModal from '@/components/brands-kit/modals/create-brandkit-modal'
import BrandKitCard from '@/components/brands-kit/cards/brandkit-card'
import { createBrandRepository, fetchBrandRepositories, BrandRepositoryResponse } from '@/lib/brand-repo-services'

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

// Default colors for brand kits when none are provided
const defaultColors = ['#7AE5A4', '#F95252', '#3E39E5']

// Main page component
const BrandsKitPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [brandKitModalOpen, setBrandKitModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  const handleOpenModal = () => setBrandKitModalOpen(!brandKitModalOpen)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearchQuery(e.target.value)

  const [brandKitList, setBrandKitList] = useState<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
    { id: string; name: string; styleAssets?: Record<string, any> | null; colors: string[] }[]
  >([])
  
  // Fetch repositories when component mounts
  useEffect(() => {
    const loadRepositories = async () => {
      setLoading(true)
      try {
        const repositories = await fetchBrandRepositories()
        
        // Transform the repository data to match our component needs
        const formattedRepos = repositories.map((repo: BrandRepositoryResponse) => {
          // Extract colors from styleAssets if available, otherwise use defaults
          const colors = repo.styleAssets?.colors || defaultColors
          
          return {
            id: repo.id,
            name: repo.brandName,
            styleAssets: repo.styleAssets,
            colors: Array.isArray(colors) ? colors : defaultColors
          }
        })
        
        setBrandKitList(formattedRepos)
      } catch (error) {
        console.error('Error loading repositories:', error)
      } finally {
        setLoading(false)
      }
    }
    
    loadRepositories()
  }, [])
  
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
    }
  }

  // Handle deleting a brand kit from the list
  const handleDeleteBrandKit = (id: string) => {
    setBrandKitList(brandKitList.filter(kit => kit.id !== id))
  }

  // Handle editing a brand kit in the list
  const handleEditBrandKit = (id: string, newName: string) => {
    setBrandKitList(
      brandKitList.map(kit => {
        if (kit.id === id) {
          // Update the styleAssets with the new name
          const updatedStyleAssets = {
            ...(kit.styleAssets || {}),
            brandName: newName
          }
          return { ...kit, styleAssets: updatedStyleAssets }
        }
        return kit
      })
    )
  }

  // Filter brand kits by search query if one exists
  const filteredBrandKits = searchQuery.trim() 
    ? brandKitList.filter(kit => {
        const displayName = kit.styleAssets?.brandName || kit.name
        return displayName.toLowerCase().includes(searchQuery.toLowerCase())
      })
    : brandKitList

  const isBrandKitListEmpty = filteredBrandKits.length === 0

  return (
    <div className='w-full px-[30px] py-8'>
      <BrandKitHeader showButtons onCreate={handleOpenModal} />
      <SearchSection onChange={handleSearch} />

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin h-8 w-8 border-4 border-blue-500 rounded-full border-t-transparent"></div>
        </div>
      ) : (brandKitList.length === 0) ? (
        <EmptyBrandKitPage
          isCreateBrandkitModalOpen={brandKitModalOpen}
          handleOpenModal={handleOpenModal}
          handleCreateBrandkitPage={handleCreateBrandkitPage}
        />
      ) : isBrandKitListEmpty ? (
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-lg font-medium text-gray-500">No brand kits match your search</p>
        </div>
      ) : (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {filteredBrandKits.map((brandKit) => (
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
          mode="create"
          handleSubmit={handleCreateBrandkitPage}
          onClose={handleOpenModal}
        />
      )}
    </div>
  )
}

export default BrandsKitPage