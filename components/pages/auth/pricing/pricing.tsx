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
import { Switch } from '@/components/ui/switch'
import { managedServiceCards, selfServiceCards } from '@/utils/constants'
import { subscribeToPlan } from '@/lib/services'
import { getCurrentUser } from '@/app/(main)/agency/(auth)/actions'
import { useParams } from 'next/navigation'
import ModalContactUs from '@/components/settings/modals/ModalContactUs'
import { getOneItem } from '@/lib/dexie'

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)
  const [selectedService, setSelectedService] = useState('self')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<{ [key: string]: string }>({})
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const [showContactModal, setShowContactModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string>('')

  const params = useParams()
  const agencyId = params.agencyId as string

  const currentCards =
    selectedService === 'self' ? selfServiceCards : managedServiceCards

  interface PricingCard {
    title: string
    description: string
    monthlyPrice?: string
    yearlyPrice?: string
    features: string[]
    isHighlighted?: boolean
    buttonText?: string
  }

  const handleButtonClick = async (card: PricingCard) => {
    if (selectedService === 'managed') {
      setSelectedPlan(card.title)
      setShowContactModal(true)
      return
    }

    try {
      setError({})
      setIsLoading(true)
      setLoadingPlan(card.title)

      const currentUser = await getCurrentUser()
      if (!currentUser?.success || !currentUser?.data?.userId) {
        throw new Error('Failed to get user details')
      }

      const planName = `${card.title.toLowerCase()}_${isYearly ? 'yearly' : 'monthly'}`

      const savedData = await getOneItem(1)
      const isComingFromGrapes = savedData?.data?.isComingFromGrapes

      const response = await subscribeToPlan(
        planName,
        currentUser?.data?.userId,
        agencyId,
        isComingFromGrapes ? true : false
      )
      console.log('response==>', response)
      if (response?.url) {
        window.location.href = response.url
      } else {
        throw new Error('Failed to get subscription URL')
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
        <div className='mb-4 mt-8 flex items-center justify-center gap-2'>
          <span className={!isYearly ? 'font-medium' : 'text-gray-500'}>
            Monthly
          </span>
          <Switch checked={isYearly} onCheckedChange={setIsYearly} />
          <span className={isYearly ? 'font-medium' : 'text-gray-500'}>
            Yearly
          </span>
        </div>

        <p className='font-inter mb-6 text-[13px] font-normal leading-[24px] text-black'>
          Save up to 20% with yearly billing
        </p>

        {/* {/ Service Type Toggle /} */}
        <div className='mb-12 flex justify-center'>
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
        </div>
      </div>

      <div className='flex h-[523px] flex-wrap justify-center gap-6'>
        {currentCards.map(card => {
          return (
            <Card
              key={card.title}
              className={`relative w-[400px] ${
                card.isHighlighted ? 'bg-blue-600 text-white' : 'bg-[#EAF0FF]'
              } ${card.isHighlighted ? '' : 'mt-[70px]'}`}
            >
              {card.isHighlighted && (
                <div className='absolute right-4 top-4 rounded-lg bg-white px-[16px] py-[8px] text-sm text-blue-600'>
                  Best Plan
                </div>
              )}
              <CardHeader
                className={`text-left ${card.isHighlighted ? 'mt-[60px]' : ''}`}
              >
                <CardTitle
                  className={`font-inter text-[24px] font-bold leading-[24px] ${
                    card.isHighlighted ? 'text-white' : 'text-black'
                  }`}
                >
                  {card.title}
                </CardTitle>
                {/* {/ <p className="text-sm mt-2">{card.description}</p> /} */}
                <p
                  className={`font-inter mt-2 text-[15px] font-normal leading-[24px] ${
                    card.isHighlighted ? 'text-white' : 'text-[#404040]'
                  }`}
                >
                  {card.description}
                </p>
              </CardHeader>
              <CardContent className='text-left'>
                {selectedService === 'self' ? (
                  <div className='mb-4'>
                    <span
                      className={`font-inter text-[36px] font-semibold leading-[44px] tracking-[-0.72px] ${
                        card.isHighlighted ? 'text-white' : 'text-black'
                      }`}
                    >
                      {isYearly ? card.yearlyPrice : card.monthlyPrice}
                    </span>
                    <span className='ml-1'>/{isYearly ? 'year' : 'month'}</span>
                  </div>
                ) : (
                  <div className='mb-4'>
                    <h3
                      className={`font-inter text-[32px] font-semibold leading-[44px] tracking-[-0.64px] ${
                        card.isHighlighted ? 'text-white' : 'text-black'
                      }`}
                    >
                      Contact us
                    </h3>
                  </div>
                )}
                <button
                  onClick={() => handleButtonClick(card)}
                  // disabled={isLoading && loadingPlan === card.title}
                  disabled={isLoading}
                  className={`font-inter w-full rounded-[40px] py-2 text-[16px] font-medium leading-[24px] ${card.isHighlighted ? 'bg-white text-[#212121]' : 'bg-blue-600 text-white'} ${isLoading && loadingPlan === card.title ? 'cursor-not-allowed opacity-50' : ''} `}
                >
                  {isLoading && loadingPlan === card.title
                    ? card.buttonText || `Get ${card.title}`
                    : card.buttonText || `Get ${card.title}`}
                </button>
                {error[card.title] && (
                  <p className='mt-2 text-center text-sm text-red-500'>
                    {error[card?.title]}
                  </p>
                )}
              </CardContent>
              <CardFooter className='flex flex-col items-start'>
                <p
                  className={`font-inter mb-4 text-[20px] font-bold leading-[24px] ${
                    card.isHighlighted ? 'text-white' : 'text-black'
                  }`}
                >
                  Features
                </p>
                <div className='space-y-3'>
                  {card.features.map((feature, i) => (
                    <div key={i} className='flex items-center gap-2'>
                      <Check className='h-4 w-4 flex-shrink-0' />
                      <span
                        className={`text-[14px] ${
                          i >= card.features.length - 3 ? 'line-through' : ''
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
