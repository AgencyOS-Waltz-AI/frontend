import { useState, useEffect } from 'react'
import {
  createBrandRepository,
  fetchBrandRepositories,
  deleteBrandRepository,
  updateBrandRepositoryName,
  BrandRepositoryResponse
} from '@/lib/brand-repo-services'

export interface BrandKit {
  id: string
  name: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  styleAssets?: Record<string, any> | null
  colors: string[]
}

const DEFAULT_COLORS = ['#7AE5A4', '#F95252', '#3E39E5']

export const useBrandKits = () => {
  const [brandKitModalOpen, setBrandKitModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [brandKitList, setBrandKitList] = useState<BrandKit[]>([])


  const extractMaxThreeColors = (repo: BrandKit) => {
    const primary = (repo.styleAssets?.colors?.primary as string[]) ?? []
    const secondary = (repo.styleAssets?.colors?.secondary as string[]) ?? []
  
    const combined = [...primary, ...secondary]
    return combined
  }

  useEffect(() => {
    const loadBrandKits = async () => {
      try {
        const repositories = await fetchBrandRepositories()

        const formattedKits = repositories.map(repo => ({
          id: repo.id,
          name: repo.brandName,
          styleAssets: repo.styleAssets || null,
          colors: DEFAULT_COLORS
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

  const filteredBrandKits = searchQuery.trim()
    ? brandKitList.filter(kit => {
        const displayName = kit.styleAssets?.brandName || kit.name
        return displayName.toLowerCase().includes(searchQuery.toLowerCase())
      })
    : brandKitList

  const isBrandKitListEmpty = filteredBrandKits.length === 0

  // Update these functions to be more explicit and avoid toggling
  const openModal = () => setBrandKitModalOpen(true)
  const closeModal = () => setBrandKitModalOpen(false)

  const handleSearchChange = (query: string) => setSearchQuery(query)

  const handleCreateBrandKit = async (name: string) => {
    try {
      const response = await createBrandRepository(name)

      if (response) {
        // Add the new repository to the list
        setBrandKitList(prevList => [
          ...prevList,
          {
            id: response.id,
            name: response.brandName,
            styleAssets: response.styleAssets,
            colors: DEFAULT_COLORS
          }
        ])
        // Close the modal after successful creation
        closeModal()
        return response
      }
      return false
    } catch (error) {
      console.error('Failed to create brand kit:', error)
      return false
    }
  }

  const handleDeleteBrandKit = async (id: string) => {
    try {
      const response = await deleteBrandRepository(id)
      if (response) {
        setBrandKitList(prevList => prevList.filter(kit => kit.id !== id))
        return true
      }
      return false
    } catch (error) {
      console.error('Failed to delete brand kit:', error)
      return false
    }
  }

  const handleEditBrandKit = async (id: string, newName: string) => {
    try {
      const response = await updateBrandRepositoryName(id, newName)
      if (response) {
        setBrandKitList(prevList =>
          prevList.map(kit => {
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
        return true
      }
      return false
    } catch (error) {
      console.error('Failed to update brand kit:', error)
      return false
    }
  }

  return {
    brandKitModalOpen,
    searchQuery,
    loading,
    brandKitList,
    filteredBrandKits,
    isBrandKitListEmpty,
    openModal, // Changed from handleOpenModal
    closeModal, // Changed from handleCloseModal
    handleSearchChange,
    handleCreateBrandKit,
    handleDeleteBrandKit,
    handleEditBrandKit,
    extractMaxThreeColors
  }
}


