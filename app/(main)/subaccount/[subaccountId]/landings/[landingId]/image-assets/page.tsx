'use client'
import { useRef, useState, useEffect } from 'react'
import {
  Folder,
  FolderPlus,
  Sparkles,
  ImagePlus,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  // ChevronLeft,
  // ChevronRight,
  ChevronUp,
  Search,
  Loader
} from 'lucide-react'
// import SingleSelect from '@/components/pages/images/SingleSelect'
import ImagesModal from '@/components/pages/image-assets/ImagesModal'
import FileUploadModal from '@/components/pages/image-assets/FileUploadModal'
import FolderMenu from '@/components/pages/image-assets/FolderMenu'
import DeleteModal from '@/components/pages/image-assets/DeleteModal'
import { useRouter } from 'next/navigation'
import { useParams } from 'next/navigation'
import { useImageAssets } from '@/hooks/business-logic-hooks/useImageAssets'
import { getCurrentUser } from '@/app/(main)/agency/(auth)/actions'
import MoveModel from '@/components/pages/image-assets/MoveModal'
import { RoleName } from '@prisma/client'
import { useToast } from '@/hooks/use-toast'
import Chatbot from '@/components/shared/chatbox/Chatbot'
import { imageGenerationChatFlow } from '@/components/shared/chatbox/utils/imageGenerationChatFlow'
import Title from '@/components/ui/Title'

interface UploadResponse {
  message: string
  destination_path: string[]
}
const headers = [
  { key: 'name', label: 'Name', sortable: false },
  { key: 'format', label: 'Format', sortable: false },
  { key: 'size', label: 'Size', sortable: true },
  { key: 'tags', label: 'Tags', sortable: false },
  { key: 'lastChange', label: 'Last Changes', sortable: true },
  { key: 'seeMore', label: '', sortable: false }
]
// const typeOptions = ['Image', 'Video', 'Fonts', 'Icons']
// const periodOptions = ['Last 7 days', 'Month']
// type FolderType = {
//   name: string
//   assets: number
//   id: number
// }

interface Folder {
  folder_name: string
  path: string
  assets: string
}

interface User {
  id: string
  Agency?: {
    id: string
    AgencyUser: {
      id: string
      userId: string
      agencyId: string
      roleName: RoleName
    }[]
  }
}

const Images = () => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(false)
  const [sortOrder, setSortOrder] = useState<{
    [key: string]: 'asc' | 'desc' | null
  }>({})
  // const [selectedType, setSelectedType] = useState<string | null>(null)
  // const [selectedPeriod, setSelectedPeriod] = useState<string | null>(null)
  // const [isOpen, setIsOpen] = useState(false)
  // const [isPeriodOpen, setIsPeriodOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isFileModalOpen, setIsFileModalOpen] = useState(false)
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false)
  const [folderName, setFolderName] = useState('')
  const [folderToRename, setFolderToRename] = useState<string | null>(null)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false)
  const [fileToMove, setFileToMove] = useState<string | null>(null)
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [isDataLoaded, setIsDataLoaded] = useState(false)
  const [deleteType, setDeleteType] = useState<'file' | 'folder'>('file')
  const [isChatbotVisible, setIsChatbotVisible] = useState(false) // Changed from isChatbotOpen

  const [search, setSearch] = useState('')
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()

  const {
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
    handleDeleteFolder,
    handleSaveImage
  } = useImageAssets()

  const MAX_FILE_SIZE_MB = 15

  useEffect(() => {
    const initializeData = async () => {
      if (fetchFolders) {
        await fetchFolders()
      }
      setIsDataLoaded(true)
    }
    initializeData()
  }, [fetchFolders])

  useEffect(() => {
    const currentFolder = folders?.find(
      folder => folder.folder_name === selectedFolderName
    )
    if (currentFolder) {
      setSelectedFolderName(currentFolder.folder_name)
    }
  }, [folders, selectedFolderName])

  useEffect(() => {
    const getUser = async () => {
      const response = await getCurrentUser()
      if (response.success && response.data) {
        setCurrentUser({
          id: response.data.userId,
          Agency: response.data.Agency
            ? {
                id: response.data.Agency.id,
                AgencyUser: response.data.Agency.AgencyUser
              }
            : undefined
        })
      }
    }
    getUser()
  }, [])

  const handleCreateFolder = async (folderName: string) => {
    const response = await createFolder(folderName)
    toast({
      title: response?.success ? 'Success' : 'Error',
      description: response.message,
      variant: response.success ? 'default' : 'destructive',
      duration: 3000
    })
    setIsModalOpen(false)
  }

  const handleFolderSelect = (
    folder: { folder_name: string; path: string } | null | undefined
  ) => {
    if (folder && typeof folder.folder_name === 'string') {
      setSelectedFolderName(folder.folder_name)
    }
  }

  const filteredFolders = folders?.filter(folder =>
    folder?.folder_name?.toLowerCase().includes(search.toLowerCase())
  )

  const filteredAssets = folderAssets?.content?.[0]?.files?.filter(asset =>
    asset?.name?.toLowerCase().includes(search.toLowerCase())
  )

  // Close dropdown when clicking outside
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

  const getAssetCount = (assets: string | undefined): number => {
    if (!assets) return 0
    const match = assets.match(/\d+/)
    return match ? parseInt(match[0], 10) : 0
  }

  return (
    <div className='container mx-auto flex flex-col gap-[24px] px-6 py-8'>
      {/* Only render Chatbot when data is loaded */}

      {isDataLoaded && selectedFolderName && (
        <Chatbot
          config={{
            title: 'Walter',
            initialOpen: isChatbotVisible,
            showNewMessage: true,
            showHistory: true
          }}
          setIsOpenState={setIsChatbotVisible} // Add this prop
          flowHandler={imageGenerationChatFlow}
          initialData={{
            selectedFolderName: selectedFolderName,
            agencyUserId: currentUser?.Agency?.AgencyUser[0]?.id,
            handleSaveImage: handleSaveImage,
            showToast: toast
          }}
          selectedFolderName={selectedFolderName}
        />
      )}
      {/* <AssetsHeader title='Images' /> */}
      <div className='flex justify-between border-b border-gray-200 pb-5'>
        <div>
          <Title
            tag='h2'
            text='AI Design Center'
            className='text-2xl leading-[56px]'
          />
          <h3 className='mt-1 text-sm text-ui-plainGrey'>
            Create impactful designs and marketing assets effortlessly with AI.
          </h3>
        </div>
        <div className='flex items-center gap-3'>
          {/* Add Folder Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className='flex items-center gap-2 whitespace-nowrap rounded-full border bg-white px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100'
          >
            <FolderPlus size={16} />
            Add Folder
          </button>

          {/* Generate Image Button */}
          <button
            onClick={() => setIsChatbotVisible(true)}
            className='flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-blue-500 to-pink-500 px-4 py-2 text-sm font-medium text-white transition hover:opacity-80'
          >
            <Sparkles size={16} />
            Generate Image
          </button>

          {/* Upload Image Button */}
          <button
            onClick={() => setIsFileModalOpen(true)}
            className='flex items-center gap-2 whitespace-nowrap rounded-full bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600'
          >
            <ImagePlus size={16} />
            Upload Image
          </button>
        </div>
      </div>
      <div className='relative w-[320px]'>
        <input
          type='text'
          placeholder='Search by asset, folder...'
          className='flex h-[48px] w-full items-center gap-2 rounded-full border border-gray-300 px-4 py-3 pl-10 text-sm focus:border-blue-500 focus:outline-none'
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <Search
          className='absolute left-4 top-1/2 -translate-y-1/2 transform text-gray-400'
          size={16}
        />
      </div>

      <div className='relative'>
        <div
          ref={scrollRef}
          className='scrollbar-hide flex gap-4 overflow-x-auto'
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {isFoldersLoading ? (
            <div className='flex w-full items-center justify-center py-8'>
              <Loader className='h-6 w-6 animate-spin text-blue-500' />
            </div>
          ) : (filteredFolders || []).length === 0 ? (
            <div className='flex w-full items-center justify-center py-8 text-gray-500'>
              No folders found
            </div>
          ) : (
            (filteredFolders || []).map((folder, index) => (
              <div
                key={index}
                onClick={() => handleFolderSelect(folder)}
                className={`w-[288px] flex-shrink-0 cursor-pointer items-center justify-between rounded-lg border ${
                  selectedFolderName === folder.folder_name
                    ? 'border-blue-500'
                    : 'border-gray-300'
                } p-4 transition hover:shadow-md`}
              >
                <div className='relative flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-lg bg-blue-100 p-2'>
                      <Folder size={20} className='text-blue-500' />
                    </div>
                    <div>
                      <h3
                        className='max-w-[160px] overflow-hidden text-ellipsis whitespace-nowrap text-sm font-medium'
                        title={folder?.folder_name}
                      >
                        {folder?.folder_name?.length > 25
                          ? `${folder.folder_name.slice(0, 25)}...`
                          : folder.folder_name}
                      </h3>
                      <p className='text-xs text-gray-500'>
                        {folder?.assets?.toLowerCase()}
                      </p>{' '}
                    </div>
                  </div>
                  <FolderMenu
                    onEdit={option => {
                      if (option === 'Edit') {
                        setFolderName(folder?.folder_name)
                        setFolderToRename(folder?.folder_name)
                        setIsFolderModalOpen(true)
                      } else if (option === 'Delete') {
                        setDeleteType('folder')
                        setFolderName(folder?.folder_name)
                        if (folders?.length > 1) {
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
            className='absolute left-0 top-1/2 z-10 -translate-y-1/2 transform rounded-full bg-blue-500 p-2 text-white shadow-md transition hover:bg-blue-600'
          >
            <ArrowLeft size={15} />
          </button>
        )}

        {showRightArrow && (
          <button
            onClick={scrollRight}
            className='absolute right-0 top-1/2 z-10 -translate-y-1/2 transform rounded-full bg-blue-500 p-2 text-white shadow-md transition hover:bg-blue-600'
          >
            <ArrowRight size={15} />
          </button>
        )}
      </div>
      {/* <h3>Suggested File</h3> */}
      {/* <div className='flex items-center gap-4'>
        <div className='relative w-64'>
          <input
            type='text'
            placeholder='Search by assets name'
            className='w-full rounded-md border px-4 py-2 pr-10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <Search
            className='absolute right-3 top-1/2 -translate-y-1/2 transform text-gray-400'
            size={18}
          />
        </div>
        <SingleSelect
          isOpen={isPeriodOpen}
          setIsOpen={setIsPeriodOpen}
          options={periodOptions}
          placeholder='Period'
          selectedType={selectedPeriod}
          setSelectedType={setSelectedPeriod}
          inputClass='!w-[200px]'
          optionsClass='!w-[246px]'
        />
        <SingleSelect
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          options={typeOptions}
          placeholder='Type'
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          inputClass='!w-[120px]'
          optionsClass='!w-[246px]'
        />
      </div> */}
      <div className='rounded-lg bg-white shadow-md'>
        <div className='grid grid-cols-[2fr_1fr_1fr_1fr_1fr_30px] gap-4 rounded-t-lg border-b bg-gray-50 px-4 py-3 text-sm font-medium text-gray-600'>
          {headers.map((header, index) => (
            <div
              key={header.key}
              className={`flex items-center ${index === 0 && 'gap-3'} ${header.sortable ? 'cursor-pointer' : ''}`}
              onClick={() => header.sortable && toggleSort(header.key)}
            >
              {/* {index === 0 && (
                <input
                  type='checkbox'
                  className='h-4 w-4 rounded border-gray-300 text-blue-600'
                />
              )} */}
              <span>{header.label}</span>
              {header.sortable &&
                (sortOrder[header.key] === 'asc' ? (
                  <ChevronUp size={14} className='text-gray-400' />
                ) : (
                  <ChevronDown size={14} className='text-gray-400' />
                ))}
            </div>
          ))}
        </div>

        {/* Update the mapping section */}
        {isAssetsLoading ? (
          <div className='flex items-center justify-center py-12'>
            <Loader className='h-6 w-6 animate-spin text-blue-500' />
          </div>
        ) : (filteredAssets || [])?.length === 0 ? (
          <div className='flex items-center justify-center py-12 text-gray-500'>
            No images found
          </div>
        ) : (
          (filteredAssets || [])?.map((asset, index) => (
            <div
              key={index}
              className='grid grid-cols-[2fr_1fr_1fr_1fr_1fr_30px] items-center gap-4 border-b px-4 py-3 text-sm transition hover:bg-gray-50'
            >
              <div className='flex items-center gap-3'>
                {/* <input
                  type='checkbox'
                  className='h-4 w-4 rounded border-gray-300 text-blue-600'
                /> */}
                <div className='h-10 w-10 overflow-hidden rounded-md'>
                  <img
                    src={asset.url}
                    alt={asset.name}
                    className='h-full w-full object-cover'
                  />
                </div>
                <span className='text-[14px]'>{asset.name}</span>
              </div>
              <span className='text-[14px]'>
                {asset.extension.toUpperCase()}
              </span>
              <span className='text-[14px]'>
                {Math.round(asset.size / 1024)}KB
              </span>
              <span className='text-[14px]'>{asset.type}</span>
              <span className='text-[14px]'>
                {new Date(asset.last_modified).toLocaleString()}
              </span>
              <div className='flex items-center justify-between'>
                <FolderMenu
                  onEdit={async option => {
                    if (!selectedFolderName) return

                    if (option === 'Delete') {
                      setDeleteType('file')
                      setFileToMove(asset.name ?? '')
                      setIsDeleteModalOpen(true)
                    } else if (option === 'Move') {
                      setIsMoveModalOpen(true)
                      setFileToMove(asset.name ?? '')
                    } else if (option === 'Edit') {
                      router.push(
                        `/subaccount/${params.subaccountId}/landings/${params.landingId}/image-editor?` +
                          new URLSearchParams({
                            imageUrl: asset?.url || '',
                            folderName: selectedFolderName || '',
                            agencyId: currentUser?.Agency?.id || '',
                            agencyUserId:
                              currentUser?.Agency?.AgencyUser?.[0]?.id || '',
                            returnUrl: window.location.pathname
                          }).toString()
                      )
                    } else if (option === 'Download') {
                      handleDownloadFiles(selectedFolderName, [
                        asset.name ?? ''
                      ])
                    }
                  }}
                  options={['Move', 'Delete', 'Edit', 'Download']}
                />
              </div>
            </div>
          ))
        )}

        {/* Pagination */}
        {/* <div className='flex items-center justify-between p-4 text-sm text-gray-600'>
          <div>
            Items per page: <span className='font-medium'>10</span>
          </div>
          <div className='flex items-center gap-2'>
            <button
              className='rounded-md p-2 hover:bg-gray-100 disabled:opacity-50'
              disabled
            >
              <ChevronLeft size={16} />
            </button>
            <button className='h-[24px] w-[24px] rounded-md bg-blue-100 font-medium text-blue-600'>
              1
            </button>
            <button className='h-[24px] w-[24px] rounded-md hover:bg-gray-100'>
              2
            </button>
            <button className='h-[24px] w-[24px] rounded-md hover:bg-gray-100'>
              3
            </button>
            <span>...</span>
            <button className='h-[24px] w-[24px] rounded-md hover:bg-gray-100'>
              10
            </button>
            <button className='h-[24px] w-[24px] rounded-md hover:bg-gray-100'>
              <ChevronRight size={16} />
            </button>
          </div>
        </div> */}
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
            if (folderToRename) {
              const success = await handleRenameFolder(folderToRename, newName)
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
          folders={folders}
          onClose={() => setIsFileModalOpen(false)}
          onUpload={async (file, folderName) => {
            if (!currentUser?.Agency?.AgencyUser?.[0]?.id) return
            // Check file size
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
              const response = (await handleUploadImage(
                folderName,
                file,
                currentUser.Agency.AgencyUser[0].id
                // type: 'base64'
              )) as UploadResponse

              if (response?.message === 'Images saved successfully') {
                toast({
                  title: 'Success',
                  description: 'Image uploaded successfully',
                  duration: 3000
                })
                setIsFileModalOpen(false)
                if (folderName) {
                  await fetchFolderAssets(folderName)
                }
              }
            } catch (error) {
              // console.log('Error while uploading images', error)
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
          assetCount={
            deleteType === 'folder'
              ? getAssetCount(
                  folders?.find(f => f.folder_name === folderName)?.assets
                )
              : undefined
          }
          onSubmit={() => {
            if (deleteType === 'file' && selectedFolderName && fileToMove) {
              handleDeleteFiles(selectedFolderName, [fileToMove])
            } else if (deleteType === 'folder' && selectedFolderName) {
              handleDeleteFolder(selectedFolderName)
            }
            setIsDeleteModalOpen(false)
          }}
        />
      )}
      {isMoveModalOpen && (
        <MoveModel
          folders={folders || []}
          currentFolder={selectedFolderName || ''}
          onSubmit={(folder: string) => {
            if (selectedFolderName && fileToMove) {
              handleMoveFiles(selectedFolderName, folder, [fileToMove])
              setIsMoveModalOpen(false)
            }
          }}
          onClose={() => setIsMoveModalOpen(false)}
        />
      )}
    </div>
  )
}

export default Images
