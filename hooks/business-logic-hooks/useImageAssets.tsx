'use client'
import { useState, useCallback, useEffect } from 'react'
import { ListObjectsResponse } from '@/lib/services'
// import clientApi from '@/utils/clientAxios'
// import apiClient from '@/lib/axiosInstance'
import { ImageGallery } from '@/app/(main)/ai-design-center/lib/types'
import {
  AssetFileInfo,
  AssetFileListResponse,
  AssetInfo,
  AssetListResponse,
  CreateAssetFileRequest,
  CreateAssetFileResponse,
  CreateAssetFolderResponse,
  DeleteAssetFileRequest,
  DeleteAssetFolderRequest,
  GeneratePresignedUrlRequest,
  GeneratePresignedUrlResponse,
  MoveAssetFileRequest
} from '@/types/design-center/assets'
import {
  getAgencyUser,
  getAgencyUserData
} from '@/app/(main)/agency/(auth)/helper'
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
    imageName?: string
    alt_text?: string
    format?: string
    pre_generated?: boolean
    image_category?: string
    aspect_ratio?: string
    prompt?: string
    image_quality?: string
  }>
}

interface CreateFolderResponse {
  message: string
  bucket_name: string
  folder_name: string
}

interface UseImageAssetsProps {
  shouldFetchFolders?: boolean
  disableOldFolderLogic?: boolean
}

export const useImageAssets = ({
  shouldFetchFolders = false,
  disableOldFolderLogic = true
}: UseImageAssetsProps) => {
  const [folders, setFolders] = useState<Folder[]>([])

  const [folderAssets, setFolderAssets] = useState<ListObjectsResponse | null>(
    null
  )

  const [assetFolders, setAssetFolders] = useState<AssetInfo[]>([])
  const [assetFiles, setAssetFiles] = useState<AssetFileInfo[]>([])
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null)
  const [isAssetFoldersLoading, setIsAssetFoldersLoading] = useState(false)
  const [isAssetFilesLoading, setIsAssetFilesLoading] = useState(false)
  const [assetFileCurrentPage, setAssetFileCurrentPage] = useState(1)
  const [assetFileTotalPages, setAssetFileTotalPages] = useState(1)
  const [assetFilesPageSize, setAssetFilesPageSize] = useState(10)

  const [isFoldersLoading, setIsFoldersLoading] = useState(false)
  const [isAssetsLoading, setIsAssetsLoading] = useState(false)
  const [agencyId, setAgencyId] = useState<string | null>(null)
  const [selectedFolderName, setSelectedFolderName] = useState<string | null>(
    null
  )
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isPaginationLoading, setIsPaginationLoading] = useState(false)
  // const [paginationTokens, setPaginationTokens] = useState<PaginationToken[]>(
  //   []
  // )
  const [pageSize, setPageSize] = useState(10)
  const [preGeneratedImages, setPreGeneratedImages] = useState<ImageGallery[]>(
    []
  )
  const [isPreGeneratedLoading, setIsPreGeneratedLoading] = useState(false)

  useEffect(() => {
    const getAgencyId = async () => {
      const response = getAgencyUserData()
      if (response && response?.agencyId) {
        setAgencyId(response?.agencyId)
      }
    }
    getAgencyId()
  }, [])

  useEffect(() => {
    if (agencyId && shouldFetchFolders) {
      fetchAssetFoldersList({ agency_id: agencyId })
    }
  }, [agencyId, shouldFetchFolders])

  useEffect(() => {
    const folder = assetFolders.find(
      (f: AssetInfo) => f.assetId === selectedAssetId
    )
    if (
      selectedAssetId &&
      assetFolders.length > 0 &&
      folder &&
      folder.totalFiles > 0
    ) {
      fetchAssetFilesList({
        asset_id: selectedAssetId,
        page: assetFileCurrentPage,
        page_size: assetFilesPageSize
      })
    } else {
      setAssetFiles([])
    }
  }, [selectedAssetId, assetFileCurrentPage, assetFilesPageSize])

  const fetchFolders = useCallback(async () => {
    if (!agencyId || disableOldFolderLogic) return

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
  }, [agencyId, disableOldFolderLogic])

  const fetchFolderAssets = useCallback(
    async (folderName: string, continuationToken?: string | null) => {
      if (!agencyId || !folderName || disableOldFolderLogic) return

      setIsAssetsLoading(true)
      // console.log('calling this', {
      //   disableOldFolderLogic,
      //   agencyId,
      //   folderName
      // })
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
    [agencyId, pageSize, disableOldFolderLogic]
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
      options?: {
        image_name?: string
        alt_text?: string
        type?: 'base64' | 'url'
        format?: string
        pre_generated?: boolean
        image_category?: string
        aspect_ratio?: string
        prompt?: string
        image_quality?: string
      }
    ): Promise<UploadResponse | undefined> => {
      if (!agencyId) return undefined

      try {
        // 1) Convert File → base64 or strip “data:…” prefix
        let dataString: string
        if (options?.type === 'url' && typeof fileOrBase64 === 'string') {
          dataString = fileOrBase64
        } else if (fileOrBase64 instanceof File) {
          dataString = await fileToBase64(fileOrBase64)
        } else {
          dataString = fileOrBase64.includes('data:image')
            ? fileOrBase64.replace(/^data:image\/[a-z]+;base64,/, '')
            : fileOrBase64
        }

        // 2) Build the image object, only inserting fields if they exist
        const imagePayload: SaveImagePayload['images'][0] = {
          data: dataString,
          type: options?.type ?? 'base64'
        }

        // Always send `type`, defaulting to 'base64' if not provided:
        imagePayload.type = options?.type ?? 'base64'

        imagePayload.pre_generated = options?.pre_generated ?? false
        // Only add these keys if the caller passed them:
        if (options?.image_name) {
          imagePayload.imageName = options.image_name
        }
        if (options?.alt_text) {
          imagePayload.alt_text = options.alt_text
        }
        if (options?.format) {
          imagePayload.format = options.format
        }
        // if (options?.pre_generated !== undefined) {
        //   imagePayload.pre_generated = options.pre_generated
        // }
        if (options?.image_category) {
          imagePayload.image_category = options.image_category
        }
        if (options?.aspect_ratio) {
          imagePayload.aspect_ratio = options.aspect_ratio
        }
        if (options?.prompt) {
          imagePayload.prompt = options.prompt
        }
        if (options?.image_quality) {
          imagePayload.image_quality = options.image_quality
        }

        // 3) Send exactly those fields to the API (nothing undefined/empty)
        const response = (await saveImageToS3({
          agency_id: agencyId,
          agency_user_id,
          folder_name,
          images: [imagePayload]
        })) as unknown as UploadResponse

        // Refresh after a successful upload
        await Promise.all([fetchFolders(), fetchFolderAssets(folder_name)])
        return response
      } catch (error) {
        console.error('Error uploading image:', error)
        throw error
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
    prompt: string
    // agency_user_id: string,
    // folder_name: string
  ): Promise<string> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const agencyUser = getAgencyUser()
      const response = await apiClient.post(
        '/image-generation/edit-text',
        {
          image,
          mask,
          prompt,
          agency_id: agencyId,
          agency_user_id: agencyUser?.agencyUserId?.id
          // folder_name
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
    mask_image: string
    // agency_user_id: string,
    // folder_name: string
  ): Promise<string> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const agencyUser = getAgencyUser()
      const response = await apiClient.post(
        '/image-generation/remove-object',
        {
          org_image,
          mask_image,
          agency_id: agencyId,
          agency_user_id: agencyUser?.agencyUserId?.id
          // folder_name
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

  // const handleNextPage = useCallback(async () => {
  //   if (!selectedFolderName || isPaginationLoading || currentPage >= totalPages)
  //     return

  //   const nextToken =
  //     paginationTokens[currentPage]?.next_continuation_token || null

  //   setCurrentPage(prev => prev + 1)
  //   await fetchFolderAssets(selectedFolderName, nextToken)
  // }, [
  //   selectedFolderName,
  //   isPaginationLoading,
  //   currentPage,
  //   totalPages,
  //   paginationTokens,
  //   fetchFolderAssets
  // ])

  // const handlePrevPage = useCallback(async () => {
  //   if (!selectedFolderName || isPaginationLoading || currentPage <= 1) return

  //   const prevToken =
  //     paginationTokens[currentPage - 2]?.next_continuation_token || null

  //   setCurrentPage(prev => prev - 1)
  //   await fetchFolderAssets(selectedFolderName, prevToken)
  // }, [
  //   selectedFolderName,
  //   isPaginationLoading,
  //   currentPage,
  //   paginationTokens,
  //   fetchFolderAssets
  // ])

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

  useEffect(() => {
    if (agencyId && selectedFolderName) {
      // fetchPaginationTokens(selectedFolderName)
      setCurrentPage(1)
      fetchFolderAssets(selectedFolderName, null)
    }
  }, [
    agencyId,
    selectedFolderName,
    // fetchPaginationTokens,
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

  const fetchPreGeneratedImages = useCallback(
    async (category: string): Promise<ImageGallery[] | null> => {
      if (!agencyId && category === 'mygenerated') return null
      setIsPreGeneratedLoading(true)
      setPreGeneratedImages([])
      try {
        const apiClient = await getAxiosApiClientByUser()
        const response = await apiClient.get(
          '/image-generation/list-pre-generated-images',
          {
            params: { category }
          }
        )
        const data = response?.data || []
        setPreGeneratedImages(data)
        return data
      } catch (error) {
        console.error('Error fetching pre-generated images:', error)
        setPreGeneratedImages([])
        return null
      } finally {
        setIsPreGeneratedLoading(false)
      }
    },
    [agencyId]
  )

  const fetchAssetFoldersList = async ({
    agency_id
  }: {
    agency_id: string
  }): Promise<AssetListResponse | null> => {
    try {
      setIsAssetFoldersLoading(true)

      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post<AssetListResponse>(
        '/image-generation/list-assets',
        {
          agency_id
        }
      )
      setAssetFolders(response.data?.assets || [])
      if (response.data?.assets?.length > 0) {
        setSelectedAssetId(response.data?.assets[0].assetId)
      }
      return response.data
    } catch (error) {
      console.error('Error fetching asset folders list:', error)
      return null
    } finally {
      setIsAssetFoldersLoading(false)
    }
  }

  const fetchAssetFilesList = async ({
    asset_id,
    page = 1,
    page_size = 10
  }: {
    asset_id: string
    page?: number
    page_size?: number
  }): Promise<AssetFileListResponse | null> => {
    try {
      setIsAssetFilesLoading(true)
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post<AssetFileListResponse>(
        '/image-generation/list-asset-files',
        {
          asset_id,
          page,
          page_size
        }
      )
      const cleanedFiles = (response.data?.files || []).map(file => {
        try {
          // parse with the built-in URL class
          const u = new URL(file.fileUrl)
          // collapse any `//` in the pathname to a single `/`
          u.pathname = u.pathname.replace(/\/{2,}/g, '/')
          return { ...file, fileUrl: u.toString() }
        } catch {
          // if it's not a valid absolute URL (e.g. an s3:// URL),
          // fall back to collapsing `//` everywhere except after the colon
          return {
            ...file,
            fileUrl: file.fileUrl.replace(/([^:]\/)\/+/g, '$1')
          }
        }
      })

      setAssetFiles(cleanedFiles)
      setAssetFileTotalPages(response?.data?.totalPages || 1)
      return response.data
    } catch (error) {
      console.error('Error fetching asset files list:', error)
      return null
    } finally {
      setIsAssetFilesLoading(false)
    }
  }

  const updateAssetFolderName = async ({
    asset_id,
    agency_id,
    folder_name
  }: {
    asset_id: string
    agency_id: string
    folder_name: string
  }): Promise<boolean> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      await apiClient.put('/image-generation/update-asset-folder', {
        asset_id,
        folder_name,
        agency_id
      })

      const updatedAssetFolders = assetFolders.map(asset => {
        if (asset.assetId === asset_id) {
          return { ...asset, assetName: folder_name }
        }
        return asset
      })
      setAssetFolders(updatedAssetFolders)
      return true
    } catch (error) {
      console.error('Error updating asset folder name:', error)
      return false
    }
  }

  const createAssetFolder = async ({
    agency_id,
    folder_name,
    agency_user_id
  }: {
    agency_id: string
    folder_name: string
    agency_user_id: string
  }): Promise<CreateAssetFolderResponse | null> => {
    try {
      setIsAssetFoldersLoading(true)
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post<CreateAssetFolderResponse>(
        '/image-generation/create-asset-folder',
        {
          agency_id,
          folder_name,
          agency_user_id
        }
      )
      // setAssetFolders([
      //   {
      //     assetName: response.data.folderName,
      //     totalFiles: 0,
      //     assetId: response.data.assetId
      //   },
      //   ...assetFolders
      // ])

      const newFolder = {
        assetName: response.data.folderName,
        totalFiles: 0,
        assetId: response.data.assetId
      }

      setAssetFolders(prevFolders => [newFolder, ...prevFolders])

      // If this is the first folder, automatically select it
      if (!selectedAssetId) {
        setSelectedAssetId(response.data.assetId)
      }
      return response.data
    } catch (error) {
      console.error('Error creating asset folder:', error)
      return null
    } finally {
      setIsAssetFoldersLoading(false)
    }
  }

  const getPresignedUrl = async ({
    agency_id,
    asset_id,
    file_name,
    file_type
  }: GeneratePresignedUrlRequest): Promise<string> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post<GeneratePresignedUrlResponse>(
        '/image-generation/generate-presigned-url',
        {
          agency_id,
          asset_id,
          file_name,
          file_type
        }
      )
      return response.data.presignedUrl
    } catch (error) {
      console.error('Error getting presigned url:', error)
      throw error
    }
  }

  const createAssetFile = async ({
    asset_id,
    url,
    type,
    size,
    extension,
    alt,
    metadata
  }: CreateAssetFileRequest): Promise<AssetFileInfo> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post<CreateAssetFileResponse>(
        '/image-generation/create-asset-file',
        {
          asset_id,
          url,
          type,
          size,
          extension,
          alt,
          metadata
        }
      )
      const responseData = response.data

      const assetFile = {
        fileId: responseData.id,
        fileName: responseData.name,
        fileUrl: responseData.url,
        fileSize: responseData.size,
        fileType: responseData.type,
        extension: responseData.extension,
        updatedAt: responseData.updatedAt,
        createdAt: responseData.createdAt,
        isLoading: false
      }

      if (selectedAssetId === asset_id)
        fetchAssetFilesList({
          asset_id,
          page: assetFileCurrentPage,
          page_size: assetFilesPageSize
        })

      setAssetFolders(
        assetFolders.map(asset => {
          if (asset.assetId === asset_id) {
            return { ...asset, totalFiles: asset.totalFiles + 1 }
          }
          return asset
        })
      )
      return assetFile
    } catch (error) {
      console.error('Error creating asset file:', error)
      throw error
    }
  }

  const deleteAssetFile = async ({
    agency_id,
    asset_id,
    file_id,
    file_key
  }: DeleteAssetFileRequest): Promise<boolean> => {
    try {
      setAssetFiles(
        assetFiles.map(file => {
          if (file.fileId === file_id) {
            return { ...file, isLoading: true }
          }
          return file
        })
      )
      const apiClient = await getAxiosApiClientByUser()
      await apiClient.delete('/image-generation/delete-asset-file', {
        data: {
          agency_id,
          asset_id,
          file_id,
          file_key
        }
      })
      setAssetFiles(assetFiles.filter(file => file.fileId !== file_id))
      setAssetFolders(
        assetFolders.map(asset => {
          if (asset.assetId === asset_id) {
            return { ...asset, totalFiles: Math.max(0, asset.totalFiles - 1) }
          }
          return asset
        })
      )
      return true
    } catch (error) {
      console.error('Error deleting asset file:', error)
      return false
    }
  }

  const deleteAssetFolder = async ({
    agency_id,
    asset_id
  }: DeleteAssetFolderRequest): Promise<void> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      await apiClient.delete('/image-generation/delete-asset-folder', {
        data: {
          agency_id,
          asset_id
        }
      })
      setAssetFiles([])
      setAssetFolders(assetFolders.filter(asset => asset.assetId !== asset_id))
    } catch (error) {
      console.error('Error deleting asset folder:', error)
    }
  }

  const moveAssetFileFromOneAssetToAnother = async ({
    agency_id,
    source_asset_id,
    destination_asset_id,
    asset_file_id,
    asset_file_key
  }: MoveAssetFileRequest): Promise<void> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      await apiClient.post('/image-generation/move-asset-file', {
        agency_id,
        source_asset_id,
        destination_asset_id,
        asset_file_id,
        asset_file_key
      })

      setAssetFiles(assetFiles.filter(file => file.fileId !== asset_file_id))
      setAssetFolders(
        assetFolders.map(asset => {
          if (asset.assetId === source_asset_id) {
            return { ...asset, totalFiles: asset.totalFiles - 1 }
          } else if (asset.assetId === destination_asset_id) {
            return { ...asset, totalFiles: asset.totalFiles + 1 }
          }
          return asset
        })
      )
    } catch (error) {
      console.error('Error moving asset file:', error)
    }
  }

  const handleUploadImageFromUrl = useCallback(
    async (
      url: string,
      asset_id?: string,
      options?: {
        content_type?: string
        image_category?: string
        image_name?: string
        size?: number
        type?: string
        format?: string
        alt_text?: string
        pre_generated?: boolean
        aspect_ratio?: string
        prompt?: string
        image_quality?: string
      }
    ): Promise<AssetFileInfo[] | undefined> => {
      if (!agencyId || !asset_id) throw 'Agency Id or Asset Id not Found'

      const img = {
        data: url,
        // always include “type” (with a default)
        type: options?.type ?? 'image',

        ...(options?.content_type && { content_type: options.content_type }),
        ...(options?.image_category && {
          image_category: options.image_category
        }),
        ...(options?.image_name && { image_name: options.image_name }),
        ...(options?.size && { size: options.size }),
        ...(options?.format && { format: options.format }),
        ...(options?.alt_text && { alt_text: options.alt_text }),
        ...(options?.pre_generated && { pre_generated: options.pre_generated }),
        ...(options?.aspect_ratio && { aspect_ratio: options.aspect_ratio }),
        ...(options?.prompt && { prompt: options.prompt }),
        ...(options?.image_quality && {
          image_quality: String(options.image_quality)
        })
      }

      try {
        const apiClient = await getAxiosApiClientByUser()
        const agencyUser = getAgencyUser()
        const { data } = await apiClient.post(
          '/image-generation/create-asset-file-from-url',
          {
            agency_user_id: agencyUser?.agencyUserId?.id,
            asset_id: asset_id,
            images: [img]
          }
        )

        // setAssetFiles(prev => [...data.files, ...prev])

        // setAssetFolders(prev =>
        //   prev.map(f =>
        //     f.assetId === selectedAssetId
        //       ? { ...f, totalFiles: f.totalFiles + data.files.length }
        //       : f
        //   )
        // )

        return data
      } catch (err) {
        console.error('Error uploading from URL:', err)
        throw err
      }
    },
    [
      agencyId
      // selectedAssetId
    ]
  )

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
    // handleNextPage,
    // handlePrevPage,
    isPaginationLoading,
    setCurrentPage,
    // paginationTokens,
    pageSize,
    setPageSize,
    // fetchPaginationTokens,
    preGeneratedImages,
    isPreGeneratedLoading,
    fetchPreGeneratedImages,

    // asset folders and files changes,
    fetchAssetFoldersList,
    fetchAssetFilesList,
    assetFolders,
    assetFiles,
    selectedAssetId,
    setSelectedAssetId,
    isAssetFoldersLoading,
    isAssetFilesLoading,
    setAssetFileCurrentPage,
    setAssetFilesPageSize,
    updateAssetFolderName,
    createAssetFolder,
    getPresignedUrl,
    createAssetFile,
    deleteAssetFile,
    deleteAssetFolder,
    assetFileCurrentPage,
    assetFilesPageSize,
    moveAssetFileFromOneAssetToAnother,
    handleUploadImageFromUrl,
    assetFileTotalPages
  }
}
