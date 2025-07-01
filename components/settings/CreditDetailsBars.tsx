'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { useRouter, useSearchParams } from 'next/navigation'
import CreditDetailsPopup from './CreditDetailsPopup'
import { getCreditsSummary } from '@/lib/credits-service'
import Loader from '@/components/ui/loader'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useCredits } from '@/context/credits-context/Credits-context'
import { useCreditUsage } from '@/hooks/useCreditUsage'

type UsageInfo = {
  type: string
  credits: number
  percentage: number
  color: string
}

interface UsageBreakdownItem {
  type: string
  credits: number
}

interface CreditsSummary {
  available: number
  used: number
  total: number
  usageBreakdown: UsageBreakdownItem[]
}

type HoverPosition = { x: number } | null

const usageColors: Record<string, string> = {
  'Page generation': '#739DFF',
  'Image generation': '#F9AE55',
  'Image editing': '#FF7D61',
  'Object removal': '#BC8EFE',
  Emails: '#C2E966'
}
const legendData = [
  {
    type: 'Page generation',
    color: '#739DFF'
  },
  {
    type: 'Image generation',
    color: '#F9AE55'
  },
  {
    type: 'Image editing',
    color: '#FF7D61'
  },
  {
    type: 'Object removal',
    color: '#BC8EFE'
  },
  {
    type: 'Emails',
    color: '#C2E966'
  }
]

export default function CreditDetailsBars() {
  const [hoverPosition, setHoverPosition] = useState<HoverPosition>(null)
  const [hoverInfo, setHoverInfo] = useState<UsageInfo | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { settingsState } = useSettings()
  const [userCreditsSummary, setCreditsSummary] =
    useState<CreditsSummary | null>(null)
  const { creditsSummary } = useCredits()
  const { creditUsage } = useCreditUsage()

  const totalUsed = creditUsage?.used || userCreditsSummary?.used || 0
  const remainingCredits =
    creditUsage?.available || userCreditsSummary?.available || 0
  const total = totalUsed + remainingCredits
  const { nextCharge } = settingsState.userPlan.data

  const calculateDaysUntilNextBilling = (nextChargeDate: string) => {
    if (!nextChargeDate) {
      return null
    }

    try {
      const today = new Date()
      const nextBillingDate = new Date(nextChargeDate)

      if (isNaN(nextBillingDate.getTime())) {
        return null
      }

      const diffTime = nextBillingDate.getTime() - today.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays
    } catch (error) {
      console.error('Error calculating next billing date:', error)
      return null
    }
  }

  const daysUntilBilling = calculateDaysUntilNextBilling(nextCharge)

  const activeServices: UsageInfo[] = (userCreditsSummary?.usageBreakdown || [])
    .filter(item => item?.credits > 0)
    .map(item => ({
      ...item,
      percentage: total > 0 ? (item.credits / total) * 100 : 0,
      color: usageColors[item.type] || '#999999'
    }))

  const remainingPercentage = total > 0 ? (remainingCredits / total) * 100 : 0
  const hasMultiple = activeServices.length > 1

  const handleBarHover = (
    event: React.MouseEvent<HTMLDivElement>,
    item: UsageInfo
  ) => {
    const container = event.currentTarget.closest(
      '.bar-wrapper'
    ) as HTMLElement | null
    if (!container) return
    const containerRect = container.getBoundingClientRect()
    const x = event.clientX - containerRect.left
    setHoverPosition({ x })
    setHoverInfo(item)
  }

 
  function mapCreditsData(value: {
    total_available: number
    total_used: number
    remaining: number
    feature_usage: Record<string, number>
  }) {
    const featureNameMap: Record<string, string> = {
      'web-page-generation': 'Page generation',
      'web-page-editing': 'Page generation',
      'web-page-generation-landing': 'Page generation',
      'web-page-editing-multi': 'Page generation',
      'image-generation': 'Image generation',
      'image-generation-ultra': 'Image generation',
      'image-generation-super': 'Image generation',
      'image-editing-retouch': 'Image editing',
      'image-editing-erase': 'Object removal',
      'object-removal': 'Object removal',
      'image-editing': 'Image editing',
      'email-sending': 'Emails'
    }

    // Define the desired order
    const featureOrder = [
      'web-page-generation', 
      'image-generation',   
      'image-editing',
      'object-removal',
      'email-sending'
    ]

    // Combine credits where needed
    const combinedFeatureUsage: Record<string, number> = {}

    for (const [key, credits] of Object.entries(value.feature_usage)) {
      if (
        key === 'web-page-generation' ||
        key === 'web-page-editing' ||
        key === 'web-page-generation-landing' ||
        key === 'web-page-generation-multi'
      ) {
        combinedFeatureUsage['web-page-generation'] =
          (combinedFeatureUsage['web-page-generation'] || 0) + credits
      } else if (
        key === 'image-generation' ||
        key === 'image-generation-ultra' ||
        key === 'image-generation-super'
      ) {
        combinedFeatureUsage['image-generation'] =
          (combinedFeatureUsage['image-generation'] || 0) + credits
      } else if (
        key === 'image-editing-erase' ||
        key === 'object-removal'
      ) {
        combinedFeatureUsage['object-removal'] =
          (combinedFeatureUsage['object-removal'] || 0) + credits
      } else if (
        key === 'image-editing-retouch' ||
        key === 'image-editing'
      ) {
        combinedFeatureUsage['image-editing'] =
          (combinedFeatureUsage['image-editing'] || 0) + credits
      } else {
        combinedFeatureUsage[key] = (combinedFeatureUsage[key] || 0) + credits
      }
    }

    // Create and sort the usage breakdown
    const usageBreakdown = featureOrder
      .filter(key => combinedFeatureUsage[key] !== undefined)
      .map(key => ({
        type: featureNameMap[key],
        credits: combinedFeatureUsage[key]
      }))

    return {
      available: value.remaining,
      used: value.total_used,
      total: value.total_available,
      usageBreakdown
    }
  }

  const handleBarLeave = () => {
    setHoverPosition(null)
    setHoverInfo(null)
  }

  const handleGetMoreCredit = () => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('view', 'credits')
    router.push(`?${params.toString()}`)
  }

  useEffect(() => {
    if (creditsSummary) {
      const mappedData = mapCreditsData(creditsSummary)
      setCreditsSummary(mappedData)
    }
  }, [])

  return (
    <div className='w-full rounded-[8px] border border-gray-100 bg-white p-6 shadow-sm'>
      {/* Header */}
      <div className='flex h-auto flex-col lg:flex-row'>
        <div className='mb-4 flex flex-row md:items-start xl:items-center'>
          <div className='mr-4 flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#EAF0FF] p-4 lg:h-[56px] lg:w-[56px]'>
            <Image
              src='/workspace-images/coins.svg'
              width={28}
              height={28}
              alt='coins'
              className='h-[36px] w-[36px] object-contain lg:h-[28px] lg:w-[28px]'
            />
          </div>
          <div className='flex w-full flex-row flex-wrap items-start gap-4 md:flex-col xl:flex-row'>
            <div>
              <h2 className='text-[14px] font-bold text-gray-900 lg:text-[18px] xl:text-[24px]'>
                Available Credits:{' '}
                {creditUsage?.available || userCreditsSummary?.available || 0}
              </h2>
              <p className='text-[14px] font-normal text-[#1D2126]'>
                Credits Used:{' '}
                {creditUsage?.used || userCreditsSummary?.used || 0}
              </p>
            </div>
            {daysUntilBilling && (
              <div className='inline-flex h-[28px] min-w-[167px] items-center justify-center rounded-[6px] border-[1px] border-[#66ABFF] px-4 text-center lg:mt-1.5 lg:h-[24px]'>
                <p className='text-[12px] font-normal text-blue-500 lg:text-[14px] xl:text-[16px]'>
                  Renewed in {daysUntilBilling} days
                </p>
              </div>
            )}
          </div>
        </div>
        <div className='flex h-auto flex-col gap-2 md:flex-row md:space-x-2 lg:ml-auto lg:flex-col lg:space-x-4 xl:flex-row'>
          <Dialog>
            <DialogTrigger
              className='rounded-md border-[1px] border-[#D3D6DA] lg:rounded-[28px]'
              asChild
            >
              <button className='h-[36px] w-full text-[12px] font-semibold text-[#5C6167] md:h-[40px] md:flex-1 lg:w-[170px] xl:w-[197px] xl:text-[14px]'>
                What Can Credits Buy?
              </button>
            </DialogTrigger>
            <DialogContent className='max-h-[80vh] w-[calc(100%-17px)] overflow-y-auto rounded-[16px] bg-[#FFFFFF] sm:max-w-[560px] md:mt-[86px] md:translate-y-[-70%] md:rounded-[16px] [&>button]:hidden'>
              <CreditDetailsPopup />
            </DialogContent>
          </Dialog>
          <button
            onClick={handleGetMoreCredit}
            className='h-[36px] w-full rounded-md bg-ui-orange text-[12px] font-semibold text-[#FFFFFF] md:mt-0 md:h-[40px] md:flex-1 lg:mt-3 lg:w-[156px] lg:rounded-[28px] xl:mt-0 xl:text-[14px]'
          >
            Get More Credits
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className='bar-wrapper relative mb-3 mt-6 overflow-visible'>
        <div
          className='relative flex h-[24px] w-full overflow-visible rounded-md bg-[#EDEDED]'
          onMouseLeave={handleBarLeave}
        >
          {activeServices.map((item, index) => {
            const isFirst = index === 0
            const isLast = index === activeServices.length - 1
            return (
              <div
                key={item.type}
                className={`h-full ${hasMultiple && index > 0 ? 'ml-0.5' : ''} ${isFirst ? 'rounded-l-[8px]' : ''} `}
                style={{
                  width: `${Math.max(item.percentage, 1)}%`,
                  backgroundColor: item.color
                }}
                onMouseMove={e => handleBarHover(e, item)}
              />
            )
          })}
          {remainingCredits >= 0 && (
            <div
              className='h-full rounded-md'
              style={{
                width:
                  remainingCredits === 0 ? '100%' : `${remainingPercentage}%`,
                backgroundColor: '#EDEDED',
                position: 'relative'
              }}
              onMouseMove={e =>
                handleBarHover(e, {
                  type:
                    remainingCredits === 0
                      ? 'Remaining Credits'
                      : 'Remaining Credits',
                  credits: remainingCredits,
                  percentage: remainingPercentage,
                  color: '#E5E7EB'
                })
              }
            />
          )}

          {hoverPosition && hoverInfo && (
            <div
              className='absolute z-50 flex h-[58px] w-[150px] items-center justify-center rounded bg-[#353A41] text-[12px] text-white shadow-lg'
              style={{
                left: `${hoverPosition.x}px`,
                top: '-65px',
                transform: 'translateX(-50%)'
              }}
            >
              <div className='flex flex-col items-center'>
                <div className='text-[14px] text-[#FFFFFF]'>
                  {hoverInfo.type}
                </div>
                <div className='text-[14px] font-normal'>
                  {hoverInfo.credits} credit(s)
                </div>
              </div>
              <div className='absolute bottom-[-4px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 transform bg-[#353A41]'></div>
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className='mt-[16px] grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:gap-2 xl:grid-cols-8'>
        {legendData.map(item => (
          <div key={item.type} className='flex items-center'>
            <div
              className='mr-2 h-3 w-3 rounded-full'
              style={{ backgroundColor: item.color }}
            ></div>
            <span className='text-[12px] font-normal text-[#000000]'>
              {item.type}
            </span>
          </div>
        ))}
      </div>

      {/* Info Message */}
      <div className='mt-6 flex w-full items-start gap-4 rounded-[8px] bg-[#E5F1FF] px-[12px] py-[12px] xl:gap-6'>
        <div>
          <svg
            width='24'
            height='24'
            viewBox='0 0 20 20'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className='h-[18px] w-[18px] xl:h-[24px] xl:w-[24px]'
          >
            <path
              fillRule='evenodd'
              clipRule='evenodd'
              d='M10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20ZM10.8629 5.87963C10.8733 5.39691 10.4848 5 10.002 5C9.51937 5 9.13098 5.39656 9.14103 5.87907L9.25294 11.2536C9.26141 11.6603 9.59349 11.9855 10.0002 11.9855C10.4068 11.9855 10.7388 11.6606 10.7475 11.2541L10.8629 5.87963ZM9.29091 14.6908C9.48788 14.8969 9.72424 15 10 15C10.1818 15 10.347 14.9533 10.4955 14.8599C10.647 14.7633 10.7682 14.6345 10.8591 14.4734C10.953 14.3124 11 14.1337 11 13.9372C11 13.6473 10.9 13.3994 10.7 13.1932C10.503 12.9871 10.2697 12.8841 10 12.8841C9.72424 12.8841 9.48788 12.9871 9.29091 13.1932C9.09697 13.3994 9 13.6473 9 13.9372C9 14.2335 9.09697 14.4847 9.29091 14.6908Z'
              fill='#2E6CFF'
            ></path>
          </svg>
        </div>
        <p className='text-[12px] font-medium text-[#646363] lg:text-[14px] xl:text-[16px]'>
          Use your credits to generate pages, create images, and edit designs
          with Walter. Your monthly plan credits reset automatically at the
          start of each billing cycle. Unused plan credits do not roll over. If
          you run out, don&apos;t worry - you can always buy more top-up credits
          anytime.
        </p>
      </div>
    </div>
  )
}
