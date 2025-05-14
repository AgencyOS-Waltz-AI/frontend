'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Check } from 'lucide-react'
// import { Switch } from '@/components/ui/switch'
import { selfServiceCards } from '@/utils/constants'
import { subscribeToPlan } from '@/lib/strip-service'
import { getUserByAgencyId } from '@/app/(main)/agency/(auth)/actions'
import { useParams } from 'next/navigation'
import ModalContactUs from '@/components/settings/modals/ModalContactUs'
import { getOneItem } from '@/lib/dexie'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)
  // const [selectedService, setSelectedService] = useState('self')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<{ [key: string]: string }>({})
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const [showContactModal, setShowContactModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string>('')

  const params = useParams()
  const agencyId = params.agencyId as string

  // const currentCards =
  //   selectedService === 'self' ? selfServiceCards : managedServiceCards
  const currentCards = selfServiceCards

  interface PricingCard {
    title: string
    description: string
    monthlyPrice?: string
    yearlyPrice?: string
    features: string[]
    isHighlighted?: boolean
    buttonText?: string
    isEnterprise?: boolean
    priceNote?: string
  }

  const handleButtonClick = async (card: PricingCard) => {
    if (card.isEnterprise) {
      setSelectedPlan(card.title)
      setShowContactModal(true)
      return
    }

    try {
      setError({})
      setIsLoading(true)
      setLoadingPlan(card.title)

      const currentUser = await getUserByAgencyId(agencyId)
      if (!currentUser?.success || !currentUser?.data?.userId) {
        throw new Error('Failed to get user details')
      }

      const savedData = await getOneItem('auth_data')
      const isComingFromGrapes = savedData?.data?.isComingFromGrapes

      if (card.title === 'Business Trial') {
        const response = await subscribeToPlan(
          'promo',
          currentUser?.data?.userId,
          agencyId,
          isComingFromGrapes ? true : false
        )
        if (response?.url) {
          window.location.href = response.url
        } else {
          throw new Error('Failed to get subscription URL')
        }
      } else {
        const planName = `${card.title.toLowerCase() === 'basic' ? 'starter' : card.title.toLowerCase()}_${isYearly ? 'yearly' : 'monthly'}`

        const response = await subscribeToPlan(
          planName,
          currentUser?.data?.userId,
          agencyId,
          isComingFromGrapes ? true : false
        )
        if (response?.url) {
          window.location.href = response.url
        } else {
          throw new Error('Failed to get subscription URL')
        }
      }
    } catch (error) {
      setError({
        [card.title]:
          error instanceof Error ? error.message : 'Failed to subscribe'
      })
    } finally {
      setIsLoading(false)
      setLoadingPlan(null)
    }
  }

  return (
    <div>
      <div className='mb-8 mt-[30px] text-center'>
        <h1 className='font-inter mb-6 text-center text-[48px] font-bold leading-[24px] text-[#0A0A0A]'>
          Our Pricing Plans
        </h1>
        <p className='font-inter mb-6 text-center text-[16px] font-normal leading-[24px] text-[#404040]'>
          Explore the right plan tailored to match your specific requirements
          and ambitions.
        </p>

        {/* {/ Billing Toggle /} */}
        {/* <div className='mb-4 mt-8 flex items-center justify-center gap-2'>
          <span className={!isYearly ? 'font-medium' : 'text-gray-500'}>
            Monthly
          </span>
          <Switch checked={isYearly} onCheckedChange={setIsYearly} />
          <span className={isYearly ? 'font-medium' : 'text-gray-500'}>
            Yearly
          </span>
        </div> */}

        {/* <p className='font-inter mb-6 text-[13px] font-normal leading-[24px] text-black'>
          Save up to 20% with yearly billing
        </p> */}

        {/* {/ Service Type Toggle /} */}
        {/* <div className='mb-12 flex justify-center'>
          <button
            onClick={() => setSelectedService('self')}
            className={`border-b-2 px-4 py-2 ${
              selectedService === 'self'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'border-gray-200 text-gray-500'
            }`}
          >
            Self service
          </button>
          <button
            onClick={() => setSelectedService('managed')}
            className={`border-b-2 px-4 py-2 ${
              selectedService === 'managed'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'border-gray-200 text-gray-500'
            }`}
          >
            Managed service
          </button>
        </div> */}
      </div>

      <div className='flex flex-wrap justify-center gap-6'>
        {currentCards.map(card => {
          return (
            <Card
              key={card.title}
              className={`relative w-[400px] ${
                card.isHighlighted
                  ? 'bg-[#EAF0FF]'
                  : 'border border-gray-200 bg-white'
              }`}
            >
              {/* {card.isHighlighted && (
                <div className='absolute right-4 top-4 rounded-lg bg-white px-[16px] py-[8px] text-sm text-blue-600'>
                  Best Plan
                </div>
              )} */}
              <CardHeader className='px-6 pt-8 text-left'>
                {card.title == 'Business Trial' && (
                  <div className='absolute right-0 top-0 rounded-bl-2xl rounded-tr-2xl bg-[#4074FF] px-4 py-2 text-white'>
                    Limited Time Offer
                  </div>
                )}
                <CardTitle className='font-inter text-[20px] font-bold leading-[24px] text-black'>
                  {card.title}
                </CardTitle>
                <p className='font-inter mt-2 text-[14px] font-normal leading-[24px] text-[#404040]'>
                  {card.description}
                </p>
              </CardHeader>
              <CardContent className='px-6'>
                {card.isEnterprise ? (
                  <div className='mb-4 flex justify-start'>
                    <div className=''>
                      <svg
                        width='36'
                        height='36'
                        viewBox='0 0 36 36'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          d='M8.83333 0.958496C4.02385 0.958496 0.125 4.85735 0.125 9.66683V18.813C0.125 22.6213 3.21221 25.7085 7.02048 25.7085C8.04459 25.7085 9.03245 26.0876 9.79366 26.7727L10.6667 27.5584V24.0014C9.5794 23.324 8.31741 22.9585 7.02048 22.9585C4.731 22.9585 2.875 21.1025 2.875 18.813V9.66683C2.875 6.37613 5.54264 3.7085 8.83333 3.7085H21.6667C24.9574 3.7085 27.625 6.37613 27.625 9.66683V11.5002H30.375V9.66683C30.375 4.85735 26.4761 0.958496 21.6667 0.958496H8.83333Z'
                          fill='black'
                        />
                        <path
                          d='M18 24.3335C18.7594 24.3335 19.375 23.7179 19.375 22.9585C19.375 22.1991 18.7594 21.5835 18 21.5835C17.2406 21.5835 16.625 22.1991 16.625 22.9585C16.625 23.7179 17.2406 24.3335 18 24.3335Z'
                          fill='black'
                        />
                        <path
                          d='M24.875 22.9585C24.875 23.7179 24.2594 24.3335 23.5 24.3335C22.7406 24.3335 22.125 23.7179 22.125 22.9585C22.125 22.1991 22.7406 21.5835 23.5 21.5835C24.2594 21.5835 24.875 22.1991 24.875 22.9585Z'
                          fill='black'
                        />
                        <path
                          d='M29 24.3335C29.7594 24.3335 30.375 23.7179 30.375 22.9585C30.375 22.1991 29.7594 21.5835 29 21.5835C28.2406 21.5835 27.625 22.1991 27.625 22.9585C27.625 23.7179 28.2406 24.3335 29 24.3335Z'
                          fill='black'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M11.125 17.0002C11.125 14.2157 13.3822 11.9585 16.1667 11.9585H30.8333C33.6178 11.9585 35.875 14.2157 35.875 17.0002V26.5171C35.875 29.7156 33.2821 32.3085 30.0836 32.3085C29.3323 32.3085 28.6075 32.5866 28.049 33.0892L26.8727 34.1479C24.9553 35.8736 22.0447 35.8736 20.1273 34.1479L18.951 33.0892C18.3925 32.5866 17.6677 32.3085 16.9164 32.3085C13.7179 32.3085 11.125 29.7156 11.125 26.5171V17.0002ZM16.1667 14.7085C14.901 14.7085 13.875 15.7345 13.875 17.0002V26.5171C13.875 28.1968 15.2367 29.5585 16.9164 29.5585C18.3471 29.5585 19.7272 30.0881 20.7906 31.0452L21.967 32.1039C22.8385 32.8883 24.1615 32.8883 25.033 32.1039L26.2094 31.0452C27.2728 30.0881 28.6529 29.5585 30.0836 29.5585C31.7633 29.5585 33.125 28.1968 33.125 26.5171V17.0002C33.125 15.7345 32.099 14.7085 30.8333 14.7085H16.1667Z'
                          fill='black'
                        />
                      </svg>
                    </div>
                  </div>
                ) : card.title == 'Business Trial' ? (
                  <div className='mb-6'>
                    <div className='flex items-baseline'>
                      <span className='text-base text-gray-700'>
                        <span className='text-4xl font-bold text-black'>
                          $9.99{' '}
                        </span>
                        <b className='line-through'>$49.99</b>/ month{' '}
                        <b>for 3 months</b>
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className='mb-4'>
                    <span className='font-inter text-[28px] font-semibold leading-[36px] tracking-[-0.72px] text-black'>
                      {isYearly ? card.yearlyPrice : card.monthlyPrice}
                    </span>
                    <span className='ml-1 text-sm'>
                      /{isYearly ? 'month' : 'month'}
                    </span>
                    {card.priceNote && (
                      <p className='mt-1 text-xs font-medium text-blue-600'>
                        {card.priceNote}
                      </p>
                    )}
                  </div>
                )}
                <button
                  onClick={() => handleButtonClick(card)}
                  disabled={isLoading}
                  className={`font-inter w-full rounded-[30px] py-2 text-[16px] font-medium leading-[24px] ${
                    card.isHighlighted
                      ? 'bg-blue-600 text-white'
                      : 'border border-[#EDEDED] text-[#646363]'
                  } ${
                    isLoading && loadingPlan === card.title
                      ? 'cursor-not-allowed opacity-50'
                      : ''
                  }`}
                >
                  {isLoading && loadingPlan === card.title
                    ? 'Loading...'
                    : card.buttonText ||
                      (card.isEnterprise
                        ? 'Contact Sales'
                        : `Start for Free with ${card.title}`)}
                </button>
                {error[card.title] && (
                  <p className='mt-2 text-center text-sm text-red-500'>
                    {error[card?.title]}
                  </p>
                )}
              </CardContent>

              <CardFooter className='flex flex-col items-start px-6 pb-8'>
                <p className='font-inter mb-4 text-[16px] font-bold leading-[24px] text-black'>
                  Features
                </p>
                <div className='space-y-3'>
                  {card.features.map((feature, i) => (
                    <div key={i} className='flex items-center gap-2'>
                      <Check className='h-4 w-4 flex-shrink-0 text-blue-600' />
                      <span
                        className={`text-[14px] ${
                          i >= card.features.length - 3
                            ? 'line-through'
                            : 'text-black'
                        }`}
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </CardFooter>
            </Card>
          )
        })}
      </div>
      {showContactModal && (
        <ModalContactUs
          planName={selectedPlan}
          onClose={() => setShowContactModal(false)}
        />
      )}
    </div>
  )
}
