'use client'
import * as React from 'react'
import { cn } from '@/lib/classMerge'
import Title from '@/components/ui/Title'
import Button from '@/components/ui/Button'
import SearchInput from '@/components/shared/SearchInput'
import LandingList from '@/components/pages/landings/LandingList'
import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import useDebounce from '@/hooks/useDebounce'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useSettingsActions } from '@/context/settings-context/actions'
import { SettingsProvider } from '@/context/settings-context/SettingsContext'
import { useCredits } from '@/context/credits-context/Credits-context'
import AlertBanner from '@/components/shared/AlertBanner'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import { getAuthenticatedDomainsByAgencyId } from '@/lib/services'
import NotificationBar from '@/components/shared/NotificationBar'
import {
  filterCurrentMonthLogs,
  sumCreditsByFeature,
  getAIUsagePercentage,
  isAICapReached,
  isWarningThresholdReached,
  formatPercentage
} from '@/utils/usage'
import { getCreditSettings, getCreditsLogs } from '@/lib/credits-service'
import { useIsMobile } from '@/hooks/use-mobile'
import MobileLandingOverlay from '@/components/shared/MobileLandingOverlay'
import { useParams } from 'next/navigation'
import { HeroVariant } from '@/components/shared/chatbox/components/HeroVariant'

export default function LandingsOverview() {
  return (
    <SettingsProvider>
      <LandingsContent />
    </SettingsProvider>
  )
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

const getWarningMessage = (
  logs: CreditLog[],
  monthlySpendCap: number,
  threshold: number = 85
): {
  message: string
  isLimitReached: boolean
  buttonText: string
  buttonLink: string
} | null => {
  const currentMonthLogs = filterCurrentMonthLogs(logs)
  const percentage = getAIUsagePercentage(currentMonthLogs, monthlySpendCap)
  const isCapReached = isAICapReached(currentMonthLogs, monthlySpendCap)
  const isWarning = isWarningThresholdReached(
    currentMonthLogs,
    monthlySpendCap,
    threshold / 100
  )

  const pageCredits = sumCreditsByFeature(currentMonthLogs, [
    'web-page-generation'
  ])
  const hasPageCredits = pageCredits > 0

  if (!isCapReached && !isWarning) return null

  let message = ''
  const isLimitReached = isCapReached
  const buttonText = 'Get More Credits'
  const buttonLink = '/settings?view=credits'

  if (isCapReached) {
    if (hasPageCredits) {
      message = `You've reached your $${monthlySpendCap} monthly limit for Web Pages. AI features are disabled until the next billing cycle.`
    } else {
      message = `You've reached your $${monthlySpendCap} monthly AI usage limit. AI features are disabled until the next billing cycle.`
    }
  } else if (isWarning) {
    if (hasPageCredits) {
      message = `You're at ${formatPercentage(percentage)}% of your $${monthlySpendCap} monthly limit for Web Pages. Consider upgrading your plan.`
    } else {
      message = `You're at ${formatPercentage(percentage)}% of your $${monthlySpendCap} monthly AI usage limit. Consider upgrading your plan.`
    }
  }

  return {
    message,
    isLimitReached,
    buttonText,
    buttonLink
  }
}

function LandingsContent() {
  const [isModalVisible, setModalVisibility] = useState<boolean>(false)
  const [search, setSearch] = useState<string>('')
  const [hasDomain, setHasDomain] = useState(false)
  const [isDomainLoading, setIsDomainLoading] = useState(true)
  const [creditLogs, setCreditLogs] = useState<CreditLog[]>([])
  const [creditSettings, setCreditSettings] = useState<CreditSettings | null>(
    null
  )
  const searchQuery = useDebounce(search, 500)
  const isMobile = useIsMobile()
  const [showMobileOverlay, setShowMobileOverlay] = useState(false)
  const params = useParams()

  const { settingsState } = useSettings()
  const agencyUser = getAgencyUserData()
  const { fetchUserUsage } = useSettingsActions()
  const { creditStatus } = useCredits()

  const { user } = settingsState
  const { data: usageData } = settingsState.userUsage
  const isAgencyOwner =
    user.data?.roleName === 'AGENCY_OWNER' ||
    agencyUser?.roleName === 'AGENCY_OWNER'
  const monthlySpendCap = creditSettings?.monthlySpendCap

  const { fetchCreditsSummary } = useCredits()

  const fetchCreditData = React.useCallback(async () => {
    try {
      const logsResponse = await getCreditsLogs()
      const settingsResponse = await getCreditSettings()
      setCreditLogs(logsResponse?.data?.logs || [])
      setCreditSettings(settingsResponse || null)
    } catch (error) {
      console.error('Error fetching credit data:', error)
    }
  }, [])

  useEffect(() => {
    fetchCreditData()
    const interval = setInterval(fetchCreditData, 60000) // Refresh every 60 seconds
    return () => clearInterval(interval)
  }, [fetchCreditData])

  useEffect(() => {
    fetchCreditsSummary()
  }, [])

  useEffect(() => {
    const loadData = async () => {
      await fetchUserUsage()
    }

    loadData()
  }, [])

  useEffect(() => {
    const checkDomain = async () => {
      const agencyUser = getAgencyUserData()
      if (agencyUser && agencyUser?.agencyId) {
        const response = await getAuthenticatedDomainsByAgencyId(
          agencyUser?.agencyId
        )
        if (response) {
          setHasDomain(response.success && !!response.data)
          setIsDomainLoading(false)
        }
      }
    }
    checkDomain()
  }, [])

  const handleOpenModal = () => {
    // Check if we're on mobile using either the hook or immediate window check
    const isCurrentlyMobile = isMobile || (typeof window !== 'undefined' && window.innerWidth < 768)
    
    if (isCurrentlyMobile) {
      setShowMobileOverlay(true)
    } else {
      setModalVisibility(true)
    }
  }
  const handleCloseModal = () => setModalVisibility(false)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearch(e.target.value)

  const isAICapReachedFlag = isAICapReached(
    filterCurrentMonthLogs(creditLogs),
    monthlySpendCap
  )
  const warning = getWarningMessage(
    filterCurrentMonthLogs(creditLogs),
    monthlySpendCap!
  )

  return (
    <div className='w-full px-[30px] py-8'>
      {!isDomainLoading && !hasDomain && (
        <AlertBanner
          message='Email features are inactive. Set up your domain to start sending.'
          buttonText='Set Up Email Domain'
          buttonLink='/settings/workspace??tab=email_configuration'
        />
      )}

      <div className='flex items-center flex-wrap justify-between border-b gap-4 border-gray-200 pb-5'>
        <div>
          <Title
            tag='h2'
            text='Web Pages'
            className='text-2xl leading-[56px]'
          />
          <h3 className='mt-1 text-sm text-ui-plainGrey'>
            Design and manage websites, landing pages, and multi-page layouts.
          </h3>
        </div>
        <Button
          variant={'cta'}
          size={'cta'}
          className={cn(
            'flex items-center gap-2 whitespace-nowrap rounded-full bg-orange-500 px-6 py-3 text-white',
            'text-sm sm:text-base',
            'transition duration-100 ease-in-out hover:bg-orange-600 hover:text-white'
          )}
          onClick={handleOpenModal}
        >
          <Plus className='h-4 w-4 sm:h-5 sm:w-5' />
          Create Web Page
        </Button>
      </div>

      <div className='mt-6 flex w-full flex-col items-center gap-3 pb-5 sm:flex-row sm:items-start'>
        <div>
          <p className='my-1 text-sm font-medium text-[#646363]'>Search by:</p>
          <SearchInput
            iconPosition='end'
            placeholder='Search web pages'
            onChange={handleChange}
            wrapperClassName={cn(
              'w-full max-w-[300px] rounded-xl bg-white border border-[#EAECF2]',
              'xl:max-w-[400px]'
            )}
          />
        </div>

        

        {/* {hasQuotaData && (
          <div
            className={`ml-auto mt-8 flex rounded-lg p-2 text-sm ${
              isLimitReached ? 'bg-[#FFEFEB] text-[#B54128]' : 'bg-gray-100'
            }`}
          >
            <div className='mr-2'>
              {pageQuota.used}/{pageQuota.total} Pages Used
            </div>

            {!isLimitReached && (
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
                <div className='left-1/9 absolute mt-2 w-max -translate-x-1/2 rounded bg-gray-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100'>
                  You can create pages.
                </div>
              </div>
            )}
          </div>
        )} */}
      </div>
      {isAgencyOwner && isAICapReachedFlag && (
        <NotificationBar
          message='Your monthly AI usage cap has been reached. AI features are disabled until the next billing cycle.'
          variant='error'
        />
      )}
      <div className='my-5'></div>
      {!isAICapReachedFlag && warning && (
        <NotificationBar
          message={warning.message}
          buttonText={warning.buttonText}
          buttonLink={warning.buttonLink}
          variant={warning.isLimitReached ? 'error' : 'warning'}
        />
      )}

      {creditStatus && creditStatus.isLowCredit && creditStatus.currentBalance > 0 && (
        <div className='my-4'>
          <NotificationBar
            mainMessage="Your credit balance is low"
            message={`You currently have ${creditStatus.currentBalance} credits remaining. Add more to avoid interruption for services.`}
            variant="warning"
            buttonText="Top Up Now"
            buttonLink="/settings/workspace?view=credits"
          />
        </div>
      )}

      {}

      {/* {isFetching && !usageData && (
        <div className='my-4 flex justify-center'>
          <div className='h-6 w-6 animate-spin rounded-full border-b-2 border-t-2 border-[#2E6CFF]'></div>
        </div>
      )} */}

      <LandingList
        handleOpenModal={handleOpenModal}
        handleCreateModalClose={handleCloseModal}
        isCreateModalOpen={isModalVisible}
        searchQuery={searchQuery}
        isAgencyOwner={isAgencyOwner}
        isAICapReached={isAICapReachedFlag}
      />
      
      <MobileLandingOverlay
        isOpen={showMobileOverlay}
        onClose={() => setShowMobileOverlay(false)}
        subaccountId={params.subaccountId as string}
        landingId={params.landingId as string}
      />
    </div>
  )
}

// 'use client'
// import * as React from 'react'
// import { cn } from '@/lib/classMerge'
// import Title from '@/components/ui/Title'
// import Button from '@/components/ui/Button'
// import SortFilter from './SortFilter'
// import SearchInput from '@/components/shared/SearchInput'
// import LandingList from './LandingList'
// import { useState } from 'react'
// import { Plus } from 'lucide-react'
// import useDebounce from '@/hooks/useDebounce'

// export default function LandingsOverview() {
//   const [isModalVisible, setModalVisibility] = useState<boolean>(false)
//   const [search, setSearch] = useState<string>('')

//   const searchQuery = useDebounce(search, 500)

//   const handleOpenModal = () => {
//     setModalVisibility(true)
//   }
//   const handleCloseModal = () => {
//     setModalVisibility(false)
//   }

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setSearch(e.target.value)
//   }

//   return (
//     <>
//       <div className='w-full px-[30px] py-8'>
//         <div className='items-cetner flex justify-between border-b border-ui-semiGray pb-8'>
//           <Title tag='h1' text='Landing Pages' />

//           <div className='flex items-center gap-3'>
//             {/* <Button
//               variant={'cta'}
//               size={'cta'}
//               className='flex items-center gap-2 bg-[#EAF0FF] text-[#2E6CFF] duration-100 ease-in-out'
//               onClick={handleOpenModal}
//             >
//               <FolderPlus className='text-[#2E6CFF]' />
//               Create Folder
//             </Button> */}
//             <Button
//               variant={'cta'}
//               size={'cta'}
//               className='flex items-center gap-2 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
//               onClick={handleOpenModal}
//             >
//               <Plus />
//               Create Landing
//             </Button>
//           </div>
//         </div>
//         <div className='mt-6 flex items-center gap-3'>
//           <div className=''>
//             <p className='my-1 text-sm font-medium text-[#646363]'>
//               Search by:
//             </p>
//             <SearchInput
//               iconPosition='end'
//               placeholder='Search sites'
//               onChange={handleChange}
//               wrapperClassName={cn(
//                 'w-full max-w-[300px] rounded-xl bg-white border border-[#EAECF2]',
//                 'xl:max-w-[400px]'
//               )}
//             />
//           </div>
//           <div className='w-full max-w-[300px]'>
//             <p className='my-1 text-sm font-medium text-[#646363]'>Sort By:</p>
//             <SortFilter />
//           </div>
//           {/* <div className='flex items-center gap-4'>
//             <SortFilter />
//             <AddFolder />
//           </div> */}
//         </div>
//         <LandingList
//           handleCreateModalClose={handleCloseModal}
//           isCreateModalOpen={isModalVisible}
//           searchQuery={searchQuery}
//         />
//       </div>
//     </>
//   )
// }
