'use client'
import { useRef, useState, useEffect, useCallback } from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Folder,
  FolderPlus,
  ImagePlus,
  Loader,
  Search,
  Sparkles
} from 'lucide-react'
import {
  AgencyUserType,
  getAgencyUserData
} from '@/app/(main)/agency/(auth)/helper'
import DeleteModal from '@/components/pages/image-assets/DeleteModal'
import FileUploadModal from '@/components/pages/image-assets/FileUploadModal'
import FolderMenu from '@/components/pages/image-assets/FolderMenu'
import ImagesModal from '@/components/pages/image-assets/ImagesModal'
import MoveModel from '@/components/pages/image-assets/MoveModal'
import Chatbot from '@/components/shared/chatbox/Chatbot'
import { imageGenerationChatFlow } from '@/components/shared/chatbox/utils/imageGenerationChatFlow'
import NotificationBar from '@/components/shared/NotificationBar'
import Title from '@/components/ui/Title'
import { useSettingsActions } from '@/context/settings-context/actions'
import {
  SettingsProvider,
  useSettings
} from '@/context/settings-context/SettingsContext'
import { useImageAssets } from '@/hooks/business-logic-hooks/useImageAssets'
import { useToast } from '@/hooks/use-toast'
import { RoleName } from '@prisma/client'
import { useParams, useRouter } from 'next/navigation'
import {
  isAICapReached,
  isWarningThresholdReached,
  sumCreditsByFeature,
  filterCurrentMonthLogs,
  formatPercentage,
  getAIUsagePercentage
} from '@/utils/usage'
import { getCreditSettings, getCreditsLogs } from '@/lib/credits-service'
import { useCredits } from "@/context/credits-context/Credits-context";


interface UploadResponse {
  message: string
  destination_path: string[]
}

interface CreditLog {
  id: string
  user_id: string
  user_name: string
  user_role: string
  feature: string
  credits_used: number
  used_at: string
  created_at: string
}

interface CreditSettings {
  autoRechargeEnabled: boolean
  rechargeThreshold: number
  rechargeAmount: number
  monthlySpendCap: number
  allowExcessCharges: boolean
  notificationCooldownMinutes: number
  emailNotificationsEnabled: boolean
  lastNotificationSent: string | null
}

const headers = [
  { key: 'name', label: 'Name', sortable: false },
  { key: 'format', label: 'Format', sortable: false },
  { key: 'size', label: 'Size', sortable: true },
  { key: 'tags', label: 'Tags', sortable: false },
  { key: 'lastChange', label: 'Last Changes', sortable: true },
  { key: 'seeMore', label: '', sortable: false }
]

const getWarningMessage = (
  logs: CreditLog[],
  monthlySpendCap: number,
  threshold: number = 85
): {
  message: string
  mainMessage?: string
  variant: 'warning' | 'error'
  buttonText?: string
  buttonLink?: string
} | null => {
  const currentMonthLogs = filterCurrentMonthLogs(logs)
  const percentage = getAIUsagePercentage(currentMonthLogs, monthlySpendCap)
  const isCapReached = isAICapReached(currentMonthLogs, monthlySpendCap)
  const isWarning = isWarningThresholdReached(
    currentMonthLogs,
    monthlySpendCap,
    threshold / 100
  )

  const imageGenCredits = sumCreditsByFeature(currentMonthLogs, [
    'image-generation'
  ])
  const imageEditCredits = sumCreditsByFeature(currentMonthLogs, [
    'image-editing'
  ])
  const hasImageGen = imageGenCredits > 0
  const hasImageEdit = imageEditCredits > 0

  if (!isCapReached && !isWarning) return null

  let message = ''
  const variant: 'warning' | 'error' = isCapReached ? 'error' : 'warning'
  const mainMessage = isCapReached ? 'Monthly Limit Reached' : 'Usage Warning'
  const resources: string[] = []

  if (hasImageGen) resources.push(`Image Generation`)
  if (hasImageEdit) resources.push(`Image Editing`)

  if (isCapReached) {
    if (resources.length > 0) {
      message = `You've reached your $${monthlySpendCap} monthly limit for ${resources.join(' and ')}. AI features are disabled until the next billing cycle.`
    } else {
      message = `You've reached your $${monthlySpendCap} monthly AI usage limit. AI features are disabled until the next billing cycle.`
    }
  } else if (isWarning) {
    if (resources.length > 0) {
      message = `You're at ${formatPercentage(percentage)}% of your $${monthlySpendCap} monthly limit for ${resources.join(' and ')}. Consider upgrading your plan.`
    } else {
      message = `You're at ${formatPercentage(percentage)}% of your $${monthlySpendCap} monthly AI usage limit. Consider upgrading your plan.`
    }
  }

  return {
    message,
    mainMessage,
    variant,
    buttonText: 'Upgrade Plan',
    buttonLink: '/settings?view=credits'
  }
}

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
      userId?: string
      agencyId: string
      roleName?: RoleName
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
  const [creditLogs, setCreditLogs] = useState<CreditLog[]>([])
  const [creditSettings, setCreditSettings] = useState<CreditSettings | null>(
    null
  )
  const { settingsState } = useSettings()
  const agencyUser: AgencyUserType | null = getAgencyUserData()
  const { fetchUserUsage } = useSettingsActions()
  const { user } = settingsState

  const [search, setSearch] = useState('')
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const { creditsSummary, fetchCreditsSummary } = useCredits();
  const isNoCredits = !creditsSummary || creditsSummary.remaining <= 0;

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
    handleSaveImage,
    handleNextPage,
    handlePrevPage,
    paginationTokens,
    totalPages,
    isPaginationLoading,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize
  } = useImageAssets()

  const MAX_FILE_SIZE_MB = 15

  const fetchCreditData = useCallback(async () => {
    try {
      const logsResponse = await getCreditsLogs()
      const settingsResponse = await getCreditSettings()
      setCreditLogs(logsResponse?.data?.logs || [])
      setCreditSettings(settingsResponse || null)
    } catch (error) {
      console.error('Error fetching credit data:', error)
      toast({
        title: 'Error',
        description: 'Failed to load credit usage data',
        variant: 'destructive',
        duration: 5000
      })
    }
  }, [toast])

  useEffect(() => {
    fetchCreditData()
    fetchCreditsSummary(); 
    const interval = setInterval(fetchCreditData, 60000)
    return () => clearInterval(interval)
  }, [fetchCreditData, fetchCreditsSummary])
  useEffect(() => {
    fetchUserUsage()
  }, [fetchUserUsage])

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
  }, [folders, selectedFolderName, setSelectedFolderName])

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

  const isAgencyOwner =
    user.data?.roleName === 'AGENCY_OWNER' ||
    agencyUser?.roleName === 'AGENCY_OWNER'
  const monthlySpendCap = creditSettings?.monthlySpendCap
  const isUserDataLoaded = !!user.data?.userId || !!agencyUser?.userId
  const isAICapReachedFlag = isAICapReached(
    filterCurrentMonthLogs(creditLogs),
    monthlySpendCap
  )
  const warning = getWarningMessage(
    filterCurrentMonthLogs(creditLogs),
    monthlySpendCap!
  )

  useEffect(() => {
    if (!isAssetsLoading) {
      fetchUserUsage()
    }
  }, [isAssetsLoading, fetchUserUsage])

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

      {isDataLoaded && selectedFolderName && !isAICapReachedFlag && (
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
            selectedFolderName: selectedFolderName,
            agencyUserId: currentUser?.Agency?.AgencyUser[0]?.id,
            handleSaveImage: handleSaveImage,
            showToast: toast
          }}
          selectedFolderName={selectedFolderName}
        />
      )}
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
        <div className='flex flex-col items-end gap-2'>
      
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
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className='group relative inline-block'>
                    <button
                      onClick={() => setIsChatbotVisible(true)}
                      disabled={isNoCredits || isAICapReachedFlag}
                      className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-white transition ${
                        isNoCredits || isAICapReachedFlag
                          ? 'cursor-not-allowed bg-gray-400 opacity-70'
                          : 'bg-gradient-to-r from-blue-500 to-pink-500 hover:opacity-80'
                      }`}
                    >
                      <Sparkles size={16} />
                      Generate Image
                    </button>
                  </div>
                </TooltipTrigger>
                <TooltipContent
                  side='bottom'
                  align='center'
                  className='rounded-lg bg-[#1E1E1E] px-4 py-2 text-sm text-white'
                >
                  <div className='whitespace-nowrap text-center'>
                    Generating uses 1 Walter credit
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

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
      </div>
      <div className='flex'>
        {/* Search Input */}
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
      </div>

        {/* Email Credits Container aligned to right */}
        {/* <div className='ml-auto flex items-center gap-4'>
          {usageData && (
            <div
              className={`flex items-center justify-center rounded-lg p-2 text-center text-sm ${
                isImageEditingLimitReached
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
          )}

          {usageData && (
            <div
              className={`flex items-center justify-center rounded-lg p-2 text-center text-sm ${
                isImageGenerationLimitReached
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
          )}
        </div>
      </div>

      {isUserDataLoaded && isAgencyOwner && isAICapReachedFlag && (
        <NotificationBar
          message='Your monthly AI usage cap has been reached. AI features are disabled until the next billing cycle.'
          variant='error'
        />
      )}

      {!isAICapReachedFlag && warning && (
        <NotificationBar
          message={warning.message}
          variant={warning.variant}
          buttonText={warning.buttonText}
          buttonLink={warning.buttonLink}
        />
      )}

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

        <div className='flex items-center justify-between p-4 text-sm text-gray-600'>
          {/* <div>
        Items per page: <span className='font-medium'>10</span>
      </div> */}
          <div className='flex items-center gap-2'>
            <label htmlFor='page-size' className='text-sm text-gray-700'>
              Items per page:
            </label>
            <select
              id='page-size'
              className='rounded-md border px-2 py-1 text-sm text-gray-700'
              value={pageSize}
              onChange={e => {
                const newSize = parseInt(e.target.value, 10)
                setPageSize(newSize)
                setCurrentPage(1)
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
              onClick={handlePrevPage}
              disabled={currentPage <= 1 || isPaginationLoading}
            >
              <ChevronLeft size={16} />
            </button>

            {totalPages > 0 &&
              [...Array(totalPages)].map((_, index) => {
                const page = index + 1
                return (
                  <button
                    key={index}
                    className={`h-[24px] min-w-[24px] rounded-md px-2 ${
                      currentPage === page
                        ? 'bg-blue-100 text-blue-600'
                        : 'hover:bg-gray-100'
                    }`}
                    disabled={isPaginationLoading || page === currentPage}
                    onClick={() => {
                      setCurrentPage(page)
                      const token =
                        paginationTokens[page - 1]?.next_continuation_token ||
                        null
                      if (selectedFolderName) {
                        fetchFolderAssets(selectedFolderName, token)
                      }
                    }}
                  >
                    {page}
                  </button>
                )
              })}
            <button
              className='rounded-md p-2 hover:bg-gray-100 disabled:opacity-50'
              onClick={handleNextPage}
              disabled={currentPage >= totalPages || isPaginationLoading}
            >
              <ChevronRight size={16} />
            </button>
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
            } catch (error: unknown) {
              const errorMessage =
                error instanceof Error
                  ? error.message
                  : 'Failed to upload image'
              toast({
                title: 'Error',
                description: errorMessage,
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

export default function ImagesWrapper() {
  return (
    <SettingsProvider>
      <Images />
    </SettingsProvider>
  )
}
