'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { useRouter, useSearchParams } from 'next/navigation'
import CreditDetailsPopup from './CreditDetailsPopup'
import Loader from '@/components/ui/loader'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useCredits } from "@/context/credits-context/Credits-context"
import { useCreditWebSocket } from "@/hooks/useCreditWebSocket"

type UsageInfo = {
  type: string
  credits: number
  percentage: number
  color: string
}

interface UsageBreakdownItem {
  type: string;
  credits: number;
}

interface CreditsSummary {
  available: number;
  used: number;
  total: number;
  usageBreakdown: UsageBreakdownItem[];
}

type HoverPosition = { x: number } | null

const usageColors: Record<string, string> = {
  'Page generation': '#739DFF',
  'Image generation': '#F9AE55',
  'Image editing': '#FF7D61',
  'Object removal': '#BC8EFE',
  'Emails': '#C2E966'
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
];


export default function CreditDetailsBars() {
  const [hoverPosition, setHoverPosition] = useState<HoverPosition>(null)
  const [hoverInfo, setHoverInfo] = useState<UsageInfo | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { settingsState } = useSettings()
  const [userCreditsSummary, setCreditsSummary] = useState<CreditsSummary | null>(null)
  const { creditsSummary, wsCreditUsage } = useCredits()

  const totalUsed = userCreditsSummary?.used || 0;
  const remainingCredits = userCreditsSummary?.available || 0;
  const total = totalUsed + remainingCredits;
  const { nextCharge } = settingsState.userPlan.data


  const calculateDaysUntilNextBilling = (nextChargeDate: string) => {
    if (!nextChargeDate) {
      return null; 
    }
  
    try {
      const today = new Date();
      const nextBillingDate = new Date((nextChargeDate));
      
      if (isNaN(nextBillingDate.getTime())) {
        return null;
      }
  
      const diffTime = nextBillingDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    } catch (error) {
      console.error('Error calculating next billing date:', error);
      return null;
    }
  };
  
  const daysUntilBilling = calculateDaysUntilNextBilling(nextCharge);

  const activeServices: UsageInfo[] = (userCreditsSummary?.usageBreakdown || [])
      .filter(item => item?.credits > 0)
    .map(item => ({
      ...item,
        percentage: total > 0 ? (item.credits / total) * 100 : 0,
      color: usageColors[item.type] || '#999999'
      }));

  const remainingPercentage = total > 0 ? (remainingCredits / total) * 100 : 0;
  const hasMultiple = activeServices.length > 1;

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
    total_available: number;
    total_used: number;
    remaining: number;
    feature_usage: Record<string, number>;
  }) {
    const featureNameMap: Record<string, string> = {
      'web-page-generation': 'Page generation',
      'web-page-editing': 'Page generation',
      'image-generation': 'Image generation',
      'image-editing': 'Image editing',
      'object-removal': 'Object removal',
      'email-sending': 'Emails'
    };

    // Define the desired order
    const featureOrder = [
      'web-page-generation',  // This will include web-page-editing
      'image-generation',
      'image-editing',
      'object-removal',
      'email-sending'
    ];
    
    // Combine credits where needed
    const combinedFeatureUsage: Record<string, number> = {};
    for (const [key, credits] of Object.entries(value.feature_usage || {})) {
      if (key === 'web-page-generation' || key === 'web-page-editing') {
        combinedFeatureUsage['web-page-generation'] = (combinedFeatureUsage['web-page-generation'] || 0) + credits;
      } else {
        combinedFeatureUsage[key] = (combinedFeatureUsage[key] || 0) + credits;
      }
    }
  
    // Create and sort the usage breakdown
    const usageBreakdown = featureOrder
      .filter(key => combinedFeatureUsage[key] !== undefined)
      .map(key => ({
        type: featureNameMap[key],
        credits: combinedFeatureUsage[key]
      }));

    return {
      available: value.remaining,
      used: value.total_used,
      total: value.total_available,
      usageBreakdown
    };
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
  }, [creditsSummary])

  useEffect(() => {
    if (wsCreditUsage) {
      const mappedData = mapCreditsData({
        total_available: wsCreditUsage.total,
        total_used: wsCreditUsage.used,
        remaining: wsCreditUsage.available,
        feature_usage: wsCreditUsage.usage_breakdown
      });
      setCreditsSummary(mappedData);
    }
  }, [wsCreditUsage]);

  if (!userCreditsSummary) {
    return <Loader className='mt-24' />
  }
  

  return (
    <div className='w-full rounded-[8px] border border-gray-100 bg-white p-6 shadow-sm'>
      {/* Header */}
      <div className='flex flex-col lg:flex-row h-auto'>
        <div className='mb-4 flex flex-row md:items-start xl:items-center'>
          <div className='flex justify-center items-center shrink-0 mr-4 h-[50px] w-[50px] rounded-full bg-[#EAF0FF] p-4 lg:h-[56px] lg:w-[56px]'>
            <Image
              src='/workspace-images/coins.svg'
              width={28}
              height={28}
              alt='coins'
              className='lg:w-[28px] lg:h-[28px] w-[36px] h-[36px] object-contain'
            />
          </div>
          <div className='w-full flex flex-row items-start md:flex-col xl:flex-row flex-wrap gap-4'>
            <div>
              <h2 className='font-bold text-gray-900 lg:text-[18px] xl:text-[24px] text-[14px]'>
                Available Credits: {userCreditsSummary?.available}
              </h2>
              <p className='text-[14px] font-normal text-[#1D2126]'>
                Credits Used: {userCreditsSummary?.used}
              </p>
            </div>
            {daysUntilBilling && (
                <div className='inline-flex justify-center items-center rounded-[6px] border-[1px] border-[#66ABFF] px-4 lg:h-[24px] h-[28px] text-center lg:mt-1.5 min-w-[167px]'>
                  <p className='lg:text-[14px] text-[12px] font-normal xl:text-[16px] text-blue-500'>Renewed in {daysUntilBilling} days</p> 
                </div>
            )}
          </div>
        </div>
        <div className='h-auto flex flex-col gap-2 md:space-x-2 lg:ml-auto lg:flex-col lg:space-x-4 md:flex-row xl:flex-row'>
          <Dialog>
            <DialogTrigger
              className='lg:rounded-[28px] rounded-md border-[1px] border-[#D3D6DA]'
              asChild
            >
              <button className='md:h-[40px] h-[36px] lg:w-[170px] md:flex-1 w-full text-[12px] font-semibold text-[#5C6167] xl:w-[197px] xl:text-[14px]'>
                What Can Credits Buy?
              </button>
            </DialogTrigger>
            <DialogContent className='rounded-[16px] bg-[#FFFFFF] sm:max-w-[560px] max-h-[80vh] overflow-y-auto  md:translate-y-[-70%] md:mt-[86px] [&>button]:hidden'>
              <CreditDetailsPopup />
            </DialogContent>
          </Dialog>
          <button
            onClick={handleGetMoreCredit}
            className='md:h-[40px] h-[36px] lg:w-[156px] md:flex-1 w-full lg:rounded-[28px] rounded-md  bg-ui-orange text-[12px] font-semibold text-[#FFFFFF] md:mt-0 lg:mt-3 xl:mt-0 xl:text-[14px]'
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
          {( remainingCredits >= 0) && (
            <div
              className={`h-full ${userCreditsSummary?.available === userCreditsSummary?.total ? 'rounded-r-md' : 'rounded-md '}`}
              style={{
                width: remainingCredits === 0 ? '100%' : `${remainingPercentage}%`,
                backgroundColor: '#EDEDED',
                position: 'relative'
              }}
              onMouseMove={e =>
                handleBarHover(e, {
                  type: remainingCredits === 0 ? 'Remaining Credits' : 'Remaining Credits',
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
      <div className='mt-[16px] grid grid-cols-2 md:grid-cols-3  xl:grid-cols-8 gap-3 md:gap-4 lg:gap-2'>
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
          Use them to create, design and edit with Walter. Walter credits refill
          at the start of each billing cycle. Once you&apos;ve reached your
          credits this month, don&apos;t worry! These limits will reset at the
          beginning of your next billing cycle or you can buy more credits.
        </p>
      </div>
    </div>
  )
}
