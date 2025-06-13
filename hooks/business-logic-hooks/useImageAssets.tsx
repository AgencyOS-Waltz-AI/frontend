'use client'
import { useState, useCallback, useEffect } from 'react'
import { ListObjectsResponse } from '@/lib/services'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import { getAxiosApiClientByUser } from '@/lib/axiosInstance'

interface Folder {
  folder_name: string
  path: string
  assets: string
}

interface FolderResponse {
  folders: Folder[]
  total_folders: number
}

interface UploadResponse {
  message: string
  destination_path: string[]
}

interface SaveImagePayload {
  agency_id: string
  agency_user_id: string
  folder_name: string
  images: Array<{
    type: 'url' | 'base64'
    data: string
    fileName?: string
    image_name?: string
    alt_text?: string
  }>
}

interface CreateFolderResponse {
  message: string
  bucket_name: string
  folder_name: string
}

interface PaginationToken {
  page_number: number
  next_continuation_token: string | null
}

export const useImageAssets = () => {
  const [folders, setFolders] = useState<Folder[]>([])
  const [folderAssets, setFolderAssets] = useState<ListObjectsResponse | null>(
    null
  )
  const [isFoldersLoading, setIsFoldersLoading] = useState(false)
  const [isAssetsLoading, setIsAssetsLoading] = useState(false)
  const [agencyId, setAgencyId] = useState<string | null>(null)
  const [selectedFolderName, setSelectedFolderName] = useState<string | null>(
    null
  )
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isPaginationLoading, setIsPaginationLoading] = useState(false)
  const [paginationTokens, setPaginationTokens] = useState<PaginationToken[]>(
    []
  )
  const [pageSize, setPageSize] = useState(10)

  useEffect(() => {
    const getAgencyId = async () => {
      const response = getAgencyUserData()
      if (response && response?.agencyId) {
        setAgencyId(response?.agencyId)
      }
    }
    getAgencyId()
  }, [])

  const fetchFolders = useCallback(async () => {
    if (!agencyId) return

    setIsFoldersLoading(true)
    try {
      const response = (await listAgencyFolders(agencyId)) as FolderResponse
      if (response?.folders) {
        setFolders(response.folders)
        if (!selectedFolderName && response.folders.length > 0) {
          setSelectedFolderName(response.folders[0].folder_name)
        }
      }
    } catch (error) {
      console.error('Error fetching folders:', error)
      setFolders([])
    } finally {
      setIsFoldersLoading(false)
    }
  }, [agencyId])

  const fetchFolderAssets = useCallback(
    async (folderName: string, continuationToken?: string | null) => {
      if (!agencyId || !folderName) return
      setIsAssetsLoading(true)
      try {
        const response = await listFolderObjects(
          agencyId,
          folderName,
          continuationToken
        )
        setFolderAssets(response || null)
      } catch (error) {
        console.error('Error fetching folder assets:', error)
        setFolderAssets(null)
      } finally {
        setIsAssetsLoading(false)
      }
    },
    [agencyId, pageSize]
  )

  // Initial folders fetch
  useEffect(() => {
    if (agencyId) {
      fetchFolders()
    }
  }, [agencyId, fetchFolders])

  const createFolderInS3 = async (
    agency_id: string,
    folder_name: string
  ): Promise<CreateFolderResponse> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post(
        '/image-generation/create-folder-in-s3',
        {
          agency_id,
          folder_name
        }
      )

      return response.data
    } catch (error) {
      console.error('Error creating folder in S3:', error)
      throw error
    }
  }

  const createFolder = useCallback(
    async (
      folderName: string
    ): Promise<{ success: boolean; message: string }> => {
      if (!agencyId) return { success: false, message: 'No agency ID found' }
      try {
        const response = await createFolderInS3(agencyId, folderName)
        if (response?.message?.includes('already exists')) {
          return {
            success: false,
            message: response.message
          }
        }
        await fetchFolders()
        return {
          success: true,
          message: 'Folder created successfully'
        }
      } catch (error) {
        console.error('Error creating folder:', error)
        return {
          success: false,
          message: 'Error creating folder'
        }
      }
    },
    [agencyId, fetchFolders]
  )

  const handleDeleteFiles = useCallback(
    async (folderName: string, fileNames: string[]) => {
      if (!agencyId) return
      try {
        await deleteFiles(agencyId, folderName, fileNames)
        await Promise.all([
          fetchFolders(), // Update folder count
          fetchFolderAssets(folderName) // Update assets list
        ])
      } catch (error) {
        console.error('Error deleting files:', error)
      }
    },
    [agencyId, fetchFolders, fetchFolderAssets]
  )

  const handleDownloadFiles = useCallback(
    async (folderName: string, fileNames: string[]) => {
      if (!agencyId) return
      try {
        const apiClient = await getAxiosApiClientByUser()
        const response = await apiClient.post(
          '/image-generation/download-images',
          {
            agency_id: agencyId,
            folder_name: folderName,
            files: fileNames
          },
          {
            responseType: 'blob',
            headers: {
              Accept: 'image/*'
            }
          }
        )

        const blob = response.data
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = fileNames[0]
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
      } catch (error) {
        console.error('Error downloading files:', error)
      }
    },
    [agencyId]
  )

  const handleMoveFiles = useCallback(
    async (
      sourceFolderName: string,
      destinationFolderName: string,
      fileNames: string[]
    ) => {
      if (!agencyId) return
      try {
        await moveFiles(
          agencyId,
          sourceFolderName,
          destinationFolderName,
          fileNames
        )
        await Promise.all([
          fetchFolders(), // Update folder counts
          fetchFolderAssets(sourceFolderName) // Update source folder assets
        ])
      } catch (error) {
        console.error('Error moving files:', error)
      }
    },
    [agencyId, fetchFolders, fetchFolderAssets]
  )

  const handleUploadImage = useCallback(
    async (
      folder_name: string,
      fileOrBase64: File | string,
      agency_user_id: string,
      options?: { image_name?: string; alt_text?: string }
      // type: string
    ): Promise<UploadResponse | undefined> => {
      if (!agencyId) return undefined
      try {
        let base64: string
        // Check if input is File or base64 string
        if (fileOrBase64 instanceof File) {
          // const isHeif = /\.(heif|heic)$/i.test(fileOrBase64.name)

          // if (isHeif) {
          //   const pngFile = await convertHeifToPng(fileOrBase64)
          //   base64 = await fileToBase64(pngFile)
          // } else {
          // }
          base64 = await fileToBase64(fileOrBase64)
        } else {
          // base64 = fileOrBase64;
          base64 = fileOrBase64.includes('data:image')
            ? fileOrBase64.replace(/^data:image\/[a-z]+;base64,/, '')
            : fileOrBase64
        }

        const response = (await saveImageToS3({
          agency_id: agencyId,
          agency_user_id,
          folder_name,
          images: [
            {
              type: 'base64',
              data: base64,
              image_name: options?.image_name || '',
              alt_text: options?.alt_text || ''
            }
          ]
        })) as unknown as UploadResponse

        // Update both folders and assets after upload
        await Promise.all([fetchFolders(), fetchFolderAssets(folder_name)])

        return response
      } catch (error) {
        console.error('Error uploading image:', error)
        return undefined
      }
    },
    [agencyId, fetchFolders, fetchFolderAssets]
  )

  const handleRenameFolder = useCallback(
    async (oldName: string, newName: string) => {
      if (!agencyId) return false
      try {
        await renameFolder(agencyId, oldName, newName)
        await fetchFolders()
        if (selectedFolderName === oldName) {
          setSelectedFolderName(newName)
        }
        return true
      } catch (error) {
        console.error('Error renaming folder:', error)
        return false
      }
    },
    [agencyId, fetchFolders, selectedFolderName]
  )

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => {
        const base64String = reader.result as string
        const base64 = base64String.split(',')[1]
        resolve(base64)
      }
      reader.onerror = error => reject(error)
    })
  }

  const replaceTextInImage = async (
    image: string,
    mask: string,
    prompt: string,
    agency_user_id: string,
    folder_name: string
  ): Promise<string> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post(
        '/image-generation/edit-text',
        {
          image,
          mask,
          prompt,
          agency_id: agencyId,
          agency_user_id,
          folder_name
        },
        {
          responseType: 'blob',
          headers: {
            Accept: 'image/*'
          }
        }
      )
      return response.data
    } catch (error) {
      console.error('Error replacing text:', error)
      throw error
    }
  }

  const removeObjectFromImage = async (
    org_image: string,
    mask_image: string,
    agency_user_id: string,
    folder_name: string
  ): Promise<string> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post(
        '/image-generation/remove-object',
        {
          org_image,
          mask_image,
          agency_id: agencyId,
          agency_user_id,
          folder_name
        },
        {
          responseType: 'blob',
          headers: {
            Accept: 'image/*'
          }
        }
      )
      return response.data
    } catch (error) {
      console.error('Error removing object from image:', error)
      throw error
    }
  }

  const handleSaveImage = useCallback(
    async (
      folder_name: string,
      agency_user_id: string,
      type: 'base64' | 'url',
      data: string | File
    ): Promise<UploadResponse | undefined> => {
      if (!agencyId) return undefined
      try {
        let imageData: string

        if (type === 'base64') {
          if (data instanceof File) {
            imageData = await fileToBase64(data)
          } else {
            imageData = data as string
          }
        } else if (type === 'url') {
          imageData = data as string // For URLs, use the data directly
        } else {
          throw new Error('Invalid type specified')
        }

        const response = (await saveImageToS3({
          agency_id: agencyId,
          agency_user_id,
          folder_name,
          images: [{ type, data: imageData }]
        })) as unknown as UploadResponse

        await Promise.all([fetchFolders(), fetchFolderAssets(folder_name)])
        return response
      } catch (error) {
        console.error('Error saving image:', error)
        throw error
      }
    },
    [agencyId, fetchFolders, fetchFolderAssets]
  )

  const listFolderObjects = async (
    agency_id: string,
    folder_name: string,
    continuationToken?: string | null
  ): Promise<ListObjectsResponse | null> => {
    try {
      setIsPaginationLoading(true)
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post<ListObjectsResponse>(
        '/image-generation/list-objects',
        {
          agency_id,
          folder_name,
          page_size: pageSize,
          next_continuation_token: continuationToken
        }
      )

      if (response?.data?.total_pages) {
        setTotalPages(response?.data?.total_pages)
      }
      return response.data
    } catch (error) {
      console.error('Error listing folder objects:', error)
      return null
    } finally {
      setIsPaginationLoading(false)
    }
  }

  const deleteFiles = async (
    agency_id: string,
    folder_name: string,
    file_names: string[]
  ): Promise<void> => {
    try {
      // console.log("payload for deleteFiles", {
      //   agency_id,
      //   folder_name,
      //   file_name: file_names
      // })
      const apiClient = await getAxiosApiClientByUser()
      await apiClient.post('/image-generation/delete-file', {
        agency_id,
        folder_name,
        file_name: file_names
      })
    } catch (error) {
      console.error('Error deleting files:', error)
      throw error
    }
  }

  const moveFiles = async (
    agency_id: string,
    source_folder: string,
    destination_folder: string,
    object_names: string[]
  ): Promise<void> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      await apiClient.post('/image-generation/move-object', {
        agency_id,
        source_folder,
        destination_folder,
        objects: object_names.map(name => ({ object_name: name }))
      })
    } catch (error) {
      console.error('Error moving files:', error)
      throw error
    }
  }

  const renameFolder = async (
    agency_id: string,
    folder_name: string,
    new_name: string
  ): Promise<{
    message: string
    old_path: string
    new_path: string
  } | null> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post('/image-generation/rename-object', {
        agency_id,
        folder_name,
        old_name: folder_name,
        new_name,
        is_folder: true
      })
      return response.data
    } catch (error) {
      console.error('Error renaming folder:', error)
      throw error
    }
  }

  const deleteFolder = async (
    agency_id: string,
    folder_name: string
  ): Promise<void> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      await apiClient.post('/image-generation/delete-folder', {
        agency_id,
        folder_name
      })
    } catch (error) {
      console.error('Error deleting folder:', error)
      throw error
    }
  }

  const handleDeleteFolder = useCallback(
    async (folderName: string) => {
      if (!agencyId) return false
      try {
        await deleteFolder(agencyId, folderName)
        await fetchFolders()

        const updatedFolders = (await listAgencyFolders(
          agencyId
        )) as FolderResponse
        if (updatedFolders?.folders?.length > 0) {
          setSelectedFolderName(updatedFolders.folders[0].folder_name)
        } else {
          setSelectedFolderName(null)
        }
        return true
      } catch (error) {
        console.error('Error deleting folder:', error)
        return false
      }
    },
    [agencyId, fetchFolders, selectedFolderName]
  )

  const handleNextPage = useCallback(async () => {
    if (!selectedFolderName || isPaginationLoading || currentPage >= totalPages)
      return

    const nextToken =
      paginationTokens[currentPage]?.next_continuation_token || null

    setCurrentPage(prev => prev + 1)
    await fetchFolderAssets(selectedFolderName, nextToken)
  }, [
    selectedFolderName,
    isPaginationLoading,
    currentPage,
    totalPages,
    paginationTokens,
    fetchFolderAssets
  ])

  const handlePrevPage = useCallback(async () => {
    if (!selectedFolderName || isPaginationLoading || currentPage <= 1) return

    const prevToken =
      paginationTokens[currentPage - 2]?.next_continuation_token || null

    setCurrentPage(prev => prev - 1)
    await fetchFolderAssets(selectedFolderName, prevToken)
  }, [
    selectedFolderName,
    isPaginationLoading,
    currentPage,
    paginationTokens,
    fetchFolderAssets
  ])

  const saveImageToS3 = async (payload: SaveImagePayload): Promise<void> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post(
        '/image-generation/save-image-to-s3',
        payload
      )
      return response.data
    } catch (error) {
      console.error('Error saving image to S3:', error)
      throw error
    }
  }

  const fetchPaginationTokens = useCallback(
    async (folderName: string) => {
      if (!agencyId || !folderName) return
      setIsPaginationLoading(true)
      try {
        const apiClient = await getAxiosApiClientByUser()
        const response = await apiClient.post(
          '/image-generation/list-s3-tokens',
          {
            agency_id: agencyId,
            folder_name: folderName,
            page_size: pageSize
          }
        )
        setPaginationTokens(response?.data?.tokens || [])
      } catch (err) {
        console.error('Error fetching tokens:', err)
        setPaginationTokens([])
      } finally {
        setIsPaginationLoading(false)
      }
    },
    [agencyId, pageSize]
  )

  useEffect(() => {
    if (agencyId && selectedFolderName) {
      fetchPaginationTokens(selectedFolderName)
      setCurrentPage(1)
      fetchFolderAssets(selectedFolderName, null)
    }
  }, [
    agencyId,
    selectedFolderName,
    fetchPaginationTokens,
    fetchFolderAssets,
    pageSize
  ])

  const listAgencyFolders = async (
    agency_id: string
  ): Promise<FolderResponse | null> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post<FolderResponse>(
        '/image-generation/list-folders',
        {
          agency_id
        }
      )
      return response.data
    } catch (error) {
      console.error('Error listing folders:', error)
      return null
    }
  }

  return {
    folders,
    folderAssets,
    isFoldersLoading,
    isAssetsLoading,
    fetchFolders,
    createFolder,
    selectedFolderName,
    setSelectedFolderName,
    handleDeleteFiles,
    handleDownloadFiles,
    handleMoveFiles,
    handleUploadImage,
    handleRenameFolder,
    fetchFolderAssets,
    replaceTextInImage,
    removeObjectFromImage,
    handleSaveImage,
    handleDeleteFolder,
    currentPage,
    totalPages,
    handleNextPage,
    handlePrevPage,
    isPaginationLoading,
    setCurrentPage,
    paginationTokens,
    pageSize,
    setPageSize,
    fetchPaginationTokens
  }
}
