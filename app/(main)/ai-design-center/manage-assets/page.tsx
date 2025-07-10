'use client'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import DeleteModal from '@/components/pages/image-assets/DeleteModal'
import FileUploadModal from '@/components/pages/image-assets/FileUploadModal'
import FolderMenu from '@/components/pages/image-assets/FolderMenu'
import ImagesModal from '@/components/pages/image-assets/ImagesModal'
import MoveModel from '@/components/pages/image-assets/MoveModal'
import Chatbot from '@/components/shared/chatbox/Chatbot'
import { imageGenerationChatFlow } from '@/components/shared/chatbox/utils/imageGenerationChatFlow'
import { MainLoader } from '@/components/ui/loading_'
import Title from '@/components/ui/Title'
import { useSettingsActions } from '@/context/settings-context/actions'
import {
  SettingsProvider,
  useSettings
} from '@/context/settings-context/SettingsContext'
import { useImageAssets } from '@/hooks/business-logic-hooks/useImageAssets'
import { useToast } from '@/hooks/use-toast'
import useDebounce from '@/hooks/useDebounce'
import { RoleName } from '@prisma/client'
import axios from 'axios'
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Search
} from 'lucide-react'
import Image from 'next/image' // Add this import
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const headers = [
  { key: 'name', label: 'Name', sortable: false },
  { key: 'format', label: 'Format', sortable: false },
  { key: 'size', label: 'Size', sortable: true },
  { key: 'tags', label: 'Tags', sortable: false },
  { key: 'lastChange', label: 'Last Changes', sortable: true },
  { key: 'seeMore', label: '', sortable: false }
]
export interface User {
  id: string
  Agency?: {
    id: string
    AgencyUser: {
      id: string
      userId?: string
      agencyId: string
      roleName?: RoleName
    }[]
  }
}

const AiDesignCenterPage = () => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(false)
  const [sortOrder, setSortOrder] = useState<{
    [key: string]: 'asc' | 'desc' | null
  }>({})
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isFileModalOpen, setIsFileModalOpen] = useState(false)
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false)
  const [folderName, setFolderName] = useState('')
  const [folderToRename, setFolderToRename] = useState<string | null>(null)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false)
  const [selectedAssetFileId, setFileToDeleteOrMove] = useState<string | null>(
    null
  )
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  // const [isDataLoaded, setIsDataLoaded] = useState(false)
  const [deleteType, setDeleteType] = useState<'file' | 'folder'>('file')
  const [isChatbotVisible, setIsChatbotVisible] = useState(false)

  const { settingsState } = useSettings()
  const { fetchUserUsage } = useSettingsActions()
  const { data: usageData } = settingsState.userUsage
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 500)

  const router = useRouter()
  const { toast } = useToast()

  const {
    handleSaveImage,
    assetFolders,
    assetFiles,
    selectedAssetId,
    setSelectedAssetId,
    isAssetFoldersLoading,
    isAssetFilesLoading,
    updateAssetFolderName,
    createAssetFolder,
    getPresignedUrl,
    createAssetFile,
    deleteAssetFile,
    deleteAssetFolder,
    assetFileCurrentPage,
    assetFilesPageSize,
    setAssetFileCurrentPage,
    setAssetFilesPageSize,
    moveAssetFileFromOneAssetToAnother,
    assetFileTotalPages
  } = useImageAssets({
    shouldFetchFolders: true,
    disableOldFolderLogic: true
  })

  const imageGenerationQuota = usageData?.quotas?.imageGeneration
  const imageEditingQuota = usageData?.quotas?.imageEditing
  const isImageGenerationLimitReached =
    imageGenerationQuota && imageGenerationQuota.remaining <= 0
  const isImageEditingLimitReached =
    imageEditingQuota && imageEditingQuota.remaining <= 0

  const filteredFolders = assetFolders
    ?.filter(folder =>
      folder?.assetName?.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    ?.sort((a, b) => {
      const search = debouncedSearch.toLowerCase()
      const nameA = a.assetName?.toLowerCase() || ''
      const nameB = b.assetName?.toLowerCase() || ''

      const score = (name: string) => {
        if (name === search) return 0 // exact match
        if (name.startsWith(search)) return 1
        return 2 // includes match
      }

      return score(nameA) - score(nameB)
    })

  // const filteredAssetFiles = assetFiles?.filter(asset =>
  //   asset?.fileName?.toLowerCase().includes(search.toLowerCase())
  // )
  const filteredAssetFiles = assetFiles
  const agencyUserId = currentUser?.Agency?.AgencyUser[0]?.id ?? ''
  const currentUserAgencyId = currentUser?.Agency?.id ?? ''

  const isDataLoaded = true

  const MAX_FILE_SIZE_MB = 15

  useEffect(() => {
    fetchUserUsage()
  }, [])

  useEffect(() => {
    if (filteredFolders.length > 0) {
      setSelectedAssetId(filteredFolders[0].assetId)
    }
  }, [filteredFolders.length])

  useEffect(() => {
    const getUser = () => {
      const response = getAgencyUserData()
      if (response) {
        setCurrentUser({
          id: response?.userId,
          Agency: {
            id: response.agencyId,
            AgencyUser: [
              {
                id: response?.id,
                userId: response.userId,
                agencyId: response.agencyId,
                roleName: response.roleName
              }
            ]
          }
        })
      }
    }
    getUser()
  }, [])

  useEffect(() => {
    if (!isAssetFoldersLoading) {
      fetchUserUsage()
    }
  }, [isAssetFoldersLoading])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        // setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    const checkOverflow = () => {
      if (scrollRef.current) {
        const { scrollWidth, clientWidth } = scrollRef.current
        setShowRightArrow(scrollWidth > clientWidth)
      }
    }
    checkOverflow()
    window.addEventListener('resize', checkOverflow)
    if (scrollRef.current) {
      scrollRef.current.addEventListener('scroll', checkScrollPosition)
    }

    return () => {
      window.removeEventListener('resize', checkOverflow)
      if (scrollRef.current) {
        scrollRef.current.removeEventListener('scroll', checkScrollPosition)
      }
    }
  }, [])

  const handleCreateFolder = async (folderName: string) => {
    const sanitizedFolderName = folderName.trim().replace(/\s+/g, '-')

    const response = await createAssetFolder({
      agency_id: currentUser?.Agency?.id || '',
      agency_user_id: agencyUserId,
      folder_name: sanitizedFolderName
    })

    if (response?.assetId) {
      setSelectedAssetId(response.assetId)
    }

    toast({
      title: response?.message ? 'Success' : 'Error',
      description: response?.message,
      variant: response?.message ? 'default' : 'destructive',
      duration: 3000
    })
    setIsModalOpen(false)
  }

  const toggleSort = (key: string) => {
    setSortOrder(prev => ({
      ...prev,
      [key]: prev[key] === 'asc' ? 'desc' : 'asc'
    }))
  }

  const checkScrollPosition = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setShowLeftArrow(scrollLeft > 0)
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10) // Small buffer for rounding errors
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' })
    }
  }
  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' })
      setTimeout(checkScrollPosition, 500) // Check after animation completes
    }
  }

  const handleDownloadImage = async (imageUrl: string, fileName: string) => {
    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading image:', error)
    }
  }

  return (
    <div className='container mx-auto flex flex-col gap-[24px] px-6 py-8'>
      {isDataLoaded && selectedAssetId && !isImageGenerationLimitReached && (
        <Chatbot
          config={{
            title: 'Walter',
            initialOpen: isChatbotVisible,
            showNewMessage: true,
            showHistory: true
          }}
          setIsOpenState={setIsChatbotVisible}
          flowHandler={imageGenerationChatFlow}
          initialData={{
            agencyUserId: currentUser?.Agency?.AgencyUser[0]?.id,
            handleSaveImage: handleSaveImage,
            showToast: toast
          }}
        />
      )}

      <div className='flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 lg:flex-row'>
        <div>
          <Title
            tag='h2'
            text='Manage Assets'
            className='text-2xl leading-[56px]'
          />
          <h3 className='mt-1 text-sm text-ui-plainGrey'>
            Capture, manage, and engage your assets in one place
          </h3>
        </div>
        <div className='flex items-center gap-3 max-[400px]:flex-col max-[400px]:items-start'>
          <button
            disabled={isAssetFoldersLoading}
            onClick={() => setIsModalOpen(true)}
            className='flex items-center gap-2 whitespace-nowrap rounded-full border bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50'
          >
            <Image
              src='/images/add-new-folder-icon.svg'
              alt='AI Design Center Logo'
              width={20}
              height={20}
            />
            Add New Folder
          </button>

          <button
            disabled={isAssetFoldersLoading}
            onClick={() => setIsFileModalOpen(true)}
            className='flex items-center gap-2 whitespace-nowrap rounded-full bg-[#FE6434] px-4 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#FE6434]/90 disabled:bg-[#FE6434]/90 disabled:opacity-50'
          >
            <Image
              src='/images/upload-new-asset-icon.svg'
              alt='AI Design Center Logo'
              width={20}
              height={20}
            />
            Upload New Asset
          </button>
        </div>
      </div>
      <div className='flex flex-col justify-between gap-4 lg:flex-row'>
        {/* Search Input */}
        <div className='relative w-[320px]'>
          <input
            type='text'
            placeholder='Search by folder'
            className='flex h-[48px] w-full items-center gap-2 rounded-full border border-gray-300 px-4 py-3 pl-10 text-sm focus:border-[#FE6434] focus:outline-none'
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <Search
            className='absolute left-4 top-1/2 -translate-y-1/2 transform text-gray-400'
            size={16}
          />
        </div>

        {/* Email Credits Container aligned to right */}
        <div className='flex items-center gap-4 max-[400px]:flex-col max-[400px]:items-start'>
          {/* {usageData && (
            <div
              className={`flex items-center justify-center rounded-lg p-2 text-center text-sm ${isImageEditingLimitReached
                ? 'bg-[#FFEFEB] text-[#B54128]'
                : 'bg-gray-100'
                }`}
            >
              <div className='group relative mx-2'>
                {imageEditingQuota?.used}/{imageEditingQuota?.total} AI Image
                Edits
                {isImageEditingLimitReached && (
                  <div className='absolute bottom-full left-1/2 mb-4 w-max -translate-x-1/2 rounded bg-gray-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100'>
                    You&apos;ve used all {imageEditingQuota?.total} image edits
                    this month. Wait for next billing cycle.
                  </div>
                )}
              </div>
              {!isImageEditingLimitReached && (
                <div className='group relative inline-block'>
                  <svg
                    width='20'
                    height='20'
                    viewBox='0 0 20 20'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                    className='mr-1'
                  >
                    <path
                      d='M10.7185 6.56638C10.7271 6.16411 10.4034 5.83335 10.001 5.83335C9.59883 5.83335 9.27517 6.16382 9.28354 6.56591L9.3768 11.0447C9.38386 11.3836 9.66059 11.6546 9.99955 11.6546C10.3383 11.6546 10.615 11.3838 10.6223 11.0451L10.7185 6.56638Z'
                      fill='#5C6167'
                    />
                    <path
                      d='M9.40844 13.909C9.57258 14.0808 9.76955 14.1667 9.99935 14.1667C10.1509 14.1667 10.2885 14.1278 10.4122 14.0499C10.5385 13.9694 10.6395 13.8621 10.7153 13.7279C10.7935 13.5937 10.8327 13.4447 10.8327 13.281C10.8327 13.0395 10.7493 12.8328 10.5827 12.6611C10.4185 12.4893 10.2241 12.4034 9.99935 12.4034C9.76955 12.4034 9.57258 12.4893 9.40844 12.6611C9.24682 12.8328 9.16602 13.0395 9.16602 13.281C9.16602 13.5279 9.24682 13.7373 9.40844 13.909Z'
                      fill='#5C6167'
                    />
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M18.3327 10C18.3327 14.6024 14.6017 18.3334 9.99935 18.3334C5.39698 18.3334 1.66602 14.6024 1.66602 10C1.66602 5.39765 5.39698 1.66669 9.99935 1.66669C14.6017 1.66669 18.3327 5.39765 18.3327 10ZM17.0827 10C17.0827 13.912 13.9114 17.0834 9.99935 17.0834C6.08733 17.0834 2.91602 13.912 2.91602 10C2.91602 6.088 6.08733 2.91669 9.99935 2.91669C13.9114 2.91669 17.0827 6.088 17.0827 10Z'
                      fill='#5C6167'
                    />
                  </svg>
                  <div className='absolute left-1/2 mt-2 w-max -translate-x-1/2 rounded bg-gray-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100'>
                    You still have free quotas for image edits.
                  </div>
                </div>
              )}
            </div>
          )} */}

          {/* Duplicate box, if needed */}
          {/* {usageData && (
            <div
              className={`flex items-center justify-center rounded-lg p-2 text-center text-sm ${isImageGenerationLimitReached
                ? 'bg-[#FFEFEB] text-[#B54128]'
                : 'bg-gray-100'
                }`}
            >
              <div className='group relative mx-2'>
                {imageGenerationQuota?.used}/{imageGenerationQuota?.total}{' '}
                Images Generated
                {isImageGenerationLimitReached && (
                  <div className='left-1/10 absolute bottom-full mb-4 w-max -translate-x-1/2 rounded bg-gray-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100'>
                    You&apos;ve used all {imageEditingQuota?.total} image edits
                    this month. Wait for next billing cycle.
                  </div>
                )}
              </div>

              {!isImageGenerationLimitReached && (
                <div className='group relative inline-block'>
                  <svg
                    width='20'
                    height='20'
                    viewBox='0 0 20 20'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                    className='mr-1'
                  >
                    <path
                      d='M10.7185 6.56638C10.7271 6.16411 10.4034 5.83335 10.001 5.83335C9.59883 5.83335 9.27517 6.16382 9.28354 6.56591L9.3768 11.0447C9.38386 11.3836 9.66059 11.6546 9.99955 11.6546C10.3383 11.6546 10.615 11.3838 10.6223 11.0451L10.7185 6.56638Z'
                      fill='#5C6167'
                    />
                    <path
                      d='M9.40844 13.909C9.57258 14.0808 9.76955 14.1667 9.99935 14.1667C10.1509 14.1667 10.2885 14.1278 10.4122 14.0499C10.5385 13.9694 10.6395 13.8621 10.7153 13.7279C10.7935 13.5937 10.8327 13.4447 10.8327 13.281C10.8327 13.0395 10.7493 12.8328 10.5827 12.6611C10.4185 12.4893 10.2241 12.4034 9.99935 12.4034C9.76955 12.4034 9.57258 12.4893 9.40844 12.6611C9.24682 12.8328 9.16602 13.0395 9.16602 13.281C9.16602 13.5279 9.24682 13.7373 9.40844 13.909Z'
                      fill='#5C6167'
                    />
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M18.3327 10C18.3327 14.6024 14.6017 18.3334 9.99935 18.3334C5.39698 18.3334 1.66602 14.6024 1.66602 10C1.66602 5.39765 5.39698 1.66669 9.99935 1.66669C14.6017 1.66669 18.3327 5.39765 18.3327 10ZM17.0827 10C17.0827 13.912 13.9114 17.0834 9.99935 17.0834C6.08733 17.0834 2.91602 13.912 2.91602 10C2.91602 6.088 6.08733 2.91669 9.99935 2.91669C13.9114 2.91669 17.0827 6.088 17.0827 10Z'
                      fill='#5C6167'
                    />
                  </svg>

                  <div className='absolute -left-[180px] mt-4 w-max rounded bg-gray-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100'>
                    You still have free images quota.
                  </div>
                </div>
              )}
            </div>
          )} */}
        </div>
      </div>

      {/* {usageData &&
        (isImageEditingLimitReached || isImageGenerationLimitReached) && (
          <div className='flex rounded-lg bg-[#FFFAE6] p-2'>
            <div className='mt-1'>
              <svg
                width='20'
                height='18'
                viewBox='0 0 20 18'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M8.44392 1.01802L0.639427 14.8677C-0.111863 16.2009 0.851489 17.8496 2.38182 17.8496H17.6165C19.1285 17.8496 20.0937 16.2365 19.3789 14.9041L11.9487 1.05438C11.2033 -0.335117 9.21804 -0.355714 8.44392 1.01802ZM10.8618 6.37951C10.8722 5.89679 10.4837 5.49988 10.0009 5.49988C9.51828 5.49988 9.12989 5.89644 9.13993 6.37895L9.25184 11.7535C9.26031 12.1601 9.59239 12.4854 9.99914 12.4854C10.4057 12.4854 10.7377 12.1604 10.7464 11.754L10.8618 6.37951ZM9.28981 15.1907C9.48678 15.3968 9.72314 15.4999 9.9989 15.4999C10.1807 15.4999 10.3459 15.4532 10.4944 15.3598C10.6459 15.2632 10.7671 15.1343 10.858 14.9733C10.9519 14.8123 10.9989 14.6335 10.9989 14.4371C10.9989 14.1472 10.8989 13.8992 10.6989 13.6931C10.5019 13.487 10.2686 13.3839 9.9989 13.3839C9.72314 13.3839 9.48678 13.487 9.28981 13.6931C9.09587 13.8992 8.9989 14.1472 8.9989 14.4371C8.9989 14.7334 9.09587 14.9846 9.28981 15.1907Z'
                  fill='#824D07'
                />
              </svg>
            </div>
            <div className='ml-2 mt-1 text-sm'>
              You&apos;ve reached your limit for AI Image Edits and Image
              Generation this month. Don&apos;t worry, it will reset at the
              beginning of your next billing cycle!
            </div>
          </div>
        )} */}

      <div className='relative'>
        <p className='mb-[16px] text-[18px] font-semibold'>
          Folders{' '}
          <span className='text-[#5C6167]'>
            ({Array.isArray(filteredFolders) ? filteredFolders.length : 0})
          </span>
        </p>
        <div
          ref={scrollRef}
          className='scrollbar-hide flex gap-4 overflow-x-auto'
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {isAssetFoldersLoading ? (
            <div className='flex w-full items-center justify-center py-8'>
              <MainLoader />
            </div>
          ) : filteredFolders.length === 0 ? (
            <div className='flex w-full items-center justify-center py-8 text-[#EDEDED]'>
              No folders found
            </div>
          ) : (
            filteredFolders.map((folder, index) => (
              <div
                key={index}
                onClick={() => setSelectedAssetId(folder.assetId)}
                className={`w-[288px] flex-shrink-0 cursor-pointer items-center justify-between rounded-lg border ${
                  selectedAssetId === folder.assetId
                    ? 'border-[#FE6434]'
                    : 'border-gray-300'
                } p-4 transition hover:shadow-md`}
              >
                <div className='relative flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-lg bg-[#FFF0EB] px-4 py-2'>
                      <Image
                        src='/images/manage-assests-folder-icon.svg'
                        alt='AI Design Center Logo'
                        width={24}
                        height={24}
                      />
                    </div>
                    <div>
                      <h3
                        className='max-w-[160px] overflow-hidden text-ellipsis whitespace-nowrap text-sm font-medium'
                        title={folder?.assetName ?? 'Untitled Folder'}
                      >
                        {folder?.assetName?.length > 25
                          ? `${folder.assetName.slice(0, 25)}...`
                          : folder.assetName || 'Untitled Folder'}
                      </h3>
                      <p className='text-xs text-gray-500'>
                        {folder?.totalFiles} files
                      </p>{' '}
                    </div>
                  </div>
                  <FolderMenu
                    onEdit={option => {
                      if (option === 'Edit') {
                        setFolderName(folder?.assetName)
                        setFolderToRename(folder?.assetId)
                        setIsFolderModalOpen(true)
                      } else if (option === 'Delete') {
                        setDeleteType('folder')
                        setFolderName(folder?.assetName)
                        if (assetFolders?.length > 1) {
                          setIsDeleteModalOpen(true)
                        } else {
                          toast({
                            title: 'Error',
                            description: 'Cannot delete last folder',
                            variant: 'destructive',
                            duration: 3000
                          })
                        }
                      }
                    }}
                    options={['Edit', 'Delete']}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {showLeftArrow && (
          <button
            onClick={scrollLeft}
            className='absolute left-0 top-[80px] z-10 -translate-y-1/2 transform rounded-full bg-[#FE6434] p-2 text-white shadow-md transition hover:bg-[#FE6434]'
          >
            <ArrowLeft size={15} />
          </button>
        )}

        {showRightArrow && (
          <button
            onClick={scrollRight}
            className='absolute right-0 top-[80px] z-10 -translate-y-1/2 transform rounded-full bg-[#FE6434] p-2 text-white shadow-md transition hover:bg-[#FE6434]'
          >
            <ArrowRight size={15} />
          </button>
        )}
      </div>
      <div className='w-full'>
        <hr className='w-full border-t border-[E3E5E8]' />
      </div>
      <div>
        <p className='mb-[16px] text-[18px] font-semibold'>
          Assets{' '}
          <span className='text-[#5C6167]'>
            (
            {Array.isArray(filteredFolders) && filteredFolders.length > 0
              ? (filteredFolders.find(f => f.assetId === selectedAssetId)
                  ?.totalFiles ?? 0)
              : 0}
            )
          </span>
        </p>
        <div className='w-full overflow-x-auto rounded-2xl border border-[#E3E5E8] bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
          <div className='grid min-w-[1000px] grid-cols-[1.5fr_0.5fr_0.5fr_0.5fr_1.5fr_0.1fr] gap-4 rounded-t-2xl border-b bg-gray-50 px-4 py-3 text-sm font-medium text-gray-600'>
            {/* <div className='flex items-center gap-3'>
              <input
                type='checkbox'
                disabled
                className='h-5 w-5 rounded border-[#DBDEE1] bg-[#DBDEE1] text-[#DBDEE1]'
              />
            </div> */}
            {headers.map((header, index) => (
              <div
                key={header.key}
                className={`flex items-center ${index === 0 && 'gap-3'} ${header.sortable ? 'cursor-pointer' : ''}`}
                onClick={() => header.sortable && toggleSort(header.key)}
              >
                <span className='text-[12px] font-medium uppercase text-[#9BA2AB]'>
                  {header.label}
                </span>
                {header.sortable &&
                  (sortOrder[header.key] === 'asc' ? (
                    <ChevronUp size={14} className='text-gray-400' />
                  ) : (
                    <ChevronDown size={14} className='text-gray-400' />
                  ))}
              </div>
            ))}
          </div>

          {isAssetFilesLoading ? (
            <div className='flex items-center justify-center py-12'>
              <MainLoader />
            </div>
          ) : filteredAssetFiles.length === 0 ||
            filteredFolders.length === 0 ? (
            <div className='flex items-center justify-center py-12 text-gray-500'>
              No images found
            </div>
          ) : (
            filteredAssetFiles.map((assetFile, index) =>
              assetFile.isLoading ? (
                <div
                  key={assetFile.fileId}
                  className='flex items-center justify-center py-12'
                >
                  <MainLoader />
                </div>
              ) : (
                <div
                  key={index}
                  className='grid min-w-[1000px] grid-cols-[1.5fr_0.5fr_0.5fr_0.5fr_1.5fr_0.1fr] items-center gap-4 border-b px-4 py-3 text-sm transition hover:bg-gray-50'
                >
                  {/* <div className='flex items-center gap-3'>
                    <input
                      type='checkbox'
                      disabled
                      className='h-5 w-5 rounded border-[#DBDEE1] bg-[#DBDEE1] text-[#DBDEE1]'
                    />
                  </div> */}
                  <div className='flex h-full w-full max-w-[150px] items-center'>
                    <div className='h-6 w-6 flex-shrink-0 rounded-md'>
                      <img
                        src={assetFile.fileUrl}
                        alt={assetFile.fileName ?? 'Untitled File'}
                        className='h-full w-full rounded-md object-cover'
                      />
                    </div>
                    <span
                      className='ml-2 max-w-[150px] truncate text-[14px] font-normal'
                      title={assetFile.fileName}
                    >
                      {assetFile.fileName}
                    </span>
                  </div>

                  {/* <div className='flex h-full w-full items-center' style={{border: '1px solid red'}}>
                    <div className='h-6 w-6 rounded-md'>
                      <img
                        src={assetFile.fileUrl}
                        alt={assetFile.fileName ?? 'Untitled File'}
                        className='h-full w-full object-cover'
                      />
                    </div>
                    <span className='max-w-[200px] text-[14px] font-normal  break-all'>
                      {assetFile.fileName}
                    </span>
                  </div> */}
                  <span className='text-[14px]'>
                    {assetFile.extension.toUpperCase()}
                  </span>
                  <span className='text-[14px]'>
                    {Math.round(assetFile.fileSize / 1024)}KB
                  </span>
                  <span className='text-[14px]'>{assetFile.fileType}</span>
                  <span className='text-[14px]'>
                    {new Date(assetFile.updatedAt).toLocaleString()}
                  </span>
                  <div className='flex items-center justify-between'>
                    <FolderMenu
                      onEdit={async option => {
                        if (!selectedAssetId) return
                        if (option === 'Delete') {
                          setDeleteType('file')
                          setFileToDeleteOrMove(assetFile.fileId ?? '')
                          setIsDeleteModalOpen(true)
                        } else if (option === 'Move') {
                          setIsMoveModalOpen(true)
                          setFileToDeleteOrMove(assetFile.fileId ?? '')
                        } else if (option === 'Edit') {
                          router.push(
                            `/ai-design-center/generate-image?` +
                              new URLSearchParams({
                                imageUrl: assetFile?.fileUrl || '',
                                folderId: selectedAssetId || '',
                                agencyId: currentUser?.Agency?.id || '',
                                agencyUserId:
                                  currentUser?.Agency?.AgencyUser?.[0]?.id ||
                                  '',
                                returnUrl: window.location.pathname
                              }).toString()
                          )
                        } else if (option === 'Download') {
                          handleDownloadImage(
                            assetFile.fileUrl,
                            assetFile.fileName
                          )
                        }
                      }}
                      options={['Move', 'Delete', 'Edit', 'Download']}
                    />
                  </div>
                </div>
              )
            )
          )}

          {/* Pagination */}
          <div className='flex items-center justify-between p-4 text-sm text-gray-600'>
            <div className='flex items-center gap-2'>
              <label htmlFor='page-size' className='text-sm text-gray-700'>
                Items per page:
              </label>
              <select
                id='page-size'
                className='rounded-md border px-2 py-1 text-sm text-gray-700'
                value={assetFilesPageSize}
                onChange={e => {
                  const newSize = parseInt(e.target.value, 10)
                  setAssetFilesPageSize(newSize)
                  setAssetFileCurrentPage(1)
                }}
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
            <div className='flex items-center gap-2'>
              <button
                className='rounded-md p-2 hover:bg-gray-100 disabled:opacity-50'
                onClick={() =>
                  setAssetFileCurrentPage(assetFileCurrentPage - 1)
                }
                disabled={assetFileCurrentPage <= 1 || isAssetFilesLoading}
              >
                <ChevronLeft size={16} />
              </button>

              {assetFileTotalPages > 0 &&
                [...Array(assetFileTotalPages)].map((_, index) => {
                  const page = index + 1
                  return (
                    <button
                      key={index}
                      className={`h-[24px] min-w-[24px] rounded-md px-2 ${
                        assetFileCurrentPage === page
                          ? 'bg-[#FE6434] text-[#FFFFFF]'
                          : 'hover:bg-gray-100'
                      }`}
                      disabled={
                        isAssetFilesLoading || page === assetFileCurrentPage
                      }
                      onClick={() => {
                        setAssetFileCurrentPage(page)
                      }}
                    >
                      {page}
                    </button>
                  )
                })}
              <button
                className='rounded-md p-2 hover:bg-gray-100 disabled:opacity-50'
                onClick={() =>
                  setAssetFileCurrentPage(assetFileCurrentPage + 1)
                }
                disabled={
                  assetFileCurrentPage >= assetFileTotalPages ||
                  isAssetFilesLoading
                }
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <ImagesModal
          onClose={() => setIsModalOpen(false)}
          title='Add new folder'
          label='Folder Name'
          placeholder='Eg. brand asset'
          onSubmit={folderName => {
            handleCreateFolder(folderName)
          }}
          submitLabel='Add folder'
          cancelLabel='Cancel'
        />
      )}
      {isFolderModalOpen && (
        <ImagesModal
          onClose={() => {
            setIsFolderModalOpen(false)
            setFolderToRename(null)
          }}
          title='Rename folder'
          label='Folder Name'
          placeholder='Eg. brand asset'
          onSubmit={async newName => {
            if (folderToRename && selectedAssetId) {
              const success = await updateAssetFolderName({
                asset_id: selectedAssetId || '',
                folder_name: newName,
                agency_id: currentUser?.Agency?.id || ''
              })

              if (success) {
                setIsFolderModalOpen(false)
                setFolderToRename(null)
              }
            }
          }}
          submitLabel='Rename folder'
          value={folderName}
        />
      )}
      {isFileModalOpen && (
        <FileUploadModal
          assetFolders={assetFolders}
          onClose={() => setIsFileModalOpen(false)}
          defaultSelectedAssetId={selectedAssetId || ''}
          onUpload={async (file, assetId) => {
            if (!agencyUserId || !assetId) return
            const fileSizeInMB = file.size / (1024 * 1024)
            if (fileSizeInMB > MAX_FILE_SIZE_MB) {
              toast({
                title: 'Error',
                description: `File size must be less than ${MAX_FILE_SIZE_MB}MB`,
                variant: 'destructive',
                duration: 3000
              })
              return
            }

            try {
              const fileExtension = file.name.split('.').pop() || ''
              const fileName = `${uuidv4()}`
              const presignedUrl = await getPresignedUrl({
                agency_id: currentUserAgencyId,
                asset_id: assetId,
                file_name: fileName,
                file_type: file.type
              })

              await axios.put(presignedUrl, file, {
                headers: {
                  'Content-Type': file.type
                }
              })

              const url = new URL(presignedUrl)
              const fileUrl = url.pathname

              await createAssetFile({
                asset_id: assetId,
                url: fileUrl,
                type: file.type,
                size: file.size,
                extension: fileExtension,
                alt: '',
                metadata: {}
              })

              setIsFileModalOpen(false)
              setSelectedAssetId(assetId)
            } catch (error) {
              console.error('Error while uploading images', error)
              toast({
                title: 'Error',
                description: 'Failed to upload image',
                variant: 'destructive',
                duration: 3000
              })
            }
          }}
        />
      )}

      {isDeleteModalOpen && (
        <DeleteModal
          type={deleteType}
          onClose={() => setIsDeleteModalOpen(false)}
          assetCount={assetFiles?.length}
          onSubmit={() => {
            if (
              deleteType === 'file' &&
              selectedAssetFileId &&
              selectedAssetId
            ) {
              const assetFile = assetFiles?.find(
                file => file.fileId === selectedAssetFileId
              )
              const fileKey = assetFile?.fileUrl.split('/').pop()
              if (assetFile && fileKey) {
                deleteAssetFile({
                  asset_id: selectedAssetId,
                  file_id: selectedAssetFileId,
                  agency_id: currentUserAgencyId,
                  file_key: fileKey
                })
              }
            } else if (deleteType === 'folder' && selectedAssetId) {
              deleteAssetFolder({
                agency_id: currentUserAgencyId,
                asset_id: selectedAssetId
              })
            }
            setIsDeleteModalOpen(false)
          }}
        />
      )}
      {isMoveModalOpen && (
        <MoveModel
          folders={assetFolders || []}
          assetId={selectedAssetId || ''}
          onSubmit={async (destinationAssetId: string) => {
            if (selectedAssetId && selectedAssetFileId) {
              const assetFileKey =
                assetFiles
                  ?.find(file => file.fileId === selectedAssetFileId)
                  ?.fileUrl.split('/')
                  .pop() ?? ''

              await moveAssetFileFromOneAssetToAnother({
                agency_id: currentUserAgencyId,
                source_asset_id: selectedAssetId,
                destination_asset_id: destinationAssetId,
                asset_file_id: selectedAssetFileId,
                asset_file_key: assetFileKey
              })
              setIsMoveModalOpen(false)
            }
          }}
          onClose={() => setIsMoveModalOpen(false)}
        />
      )}
    </div>
  )
}

export default function ImagesWrapper() {
  return (
    <SettingsProvider>
      <AiDesignCenterPage />
    </SettingsProvider>
  )
}
