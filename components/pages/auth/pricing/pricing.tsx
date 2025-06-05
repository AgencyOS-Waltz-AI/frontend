'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import {
  Card,
  CardContent,
  // CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
// import { Check } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Switch } from '@/components/ui/switch'
import { selfServiceCards } from '@/utils/constants'
import { subscribeToPlan } from '@/lib/strip-service'
import { useParams, useRouter } from 'next/navigation'
import ModalContactUs from '@/components/settings/modals/ModalContactUs'
import { getOneItem } from '@/lib/dexie'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)
  // const [selectedService, setSelectedService] = useState('self')
  const [isLoading, setIsLoading] = useState(false)
  const [isPageLoading, setIsPageLoading] = useState(true)
  const [error, setError] = useState<{ [key: string]: string }>({})
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const [showContactModal, setShowContactModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string>('')
  const [useHostedCheckout, setUseHostedCheckout] = useState(false)

  const params = useParams()
  const agencyId = params.agencyId as string
  const router = useRouter()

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

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPageLoading(false)
    }, 100)
    
    return () => clearTimeout(timer)
  }, [])

  const handleBackClick = () => {
    sessionStorage.setItem('signupStep', '4')
    sessionStorage.setItem('fromPricing', 'true')
    setTimeout(() => {
      router.push('/agency/signup?step=company&from=pricing')
    }, 100)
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

      const user = getUserData()
      if (!user) {
        throw new Error('Failed to get user details')
      }

      const savedData = await getOneItem('auth_data')
      const isComingFromGrapes = savedData?.data?.isComingFromGrapes

      if (useHostedCheckout) {
        // Use old Stripe Checkout (existing logic)
        if (card.title === 'Business Trial') {
          const response = await subscribeToPlan(
            'promo',
            user.userId,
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
            user?.userId,
            agencyId,
            isComingFromGrapes ? true : false
          )
          if (response?.url) {
            window.location.href = response.url
          } else {
            throw new Error('Failed to get subscription URL')
          }
        }
      } else {
        // Use new self-hosted checkout
        const planName = card.title === 'Business Trial' 
          ? 'promo' 
          : `${card.title.toLowerCase() === 'basic' ? 'starter' : card.title.toLowerCase()}_${isYearly ? 'yearly' : 'monthly'}`

        // Navigate to the new payment checkout page
        const checkoutUrl = `/agency/${agencyId}/payment-checkout?plan=${encodeURIComponent(planName)}&yearly=${isYearly}&agencyId=${agencyId}&isComingFromGrapes=${isComingFromGrapes}`
        router.push(checkoutUrl)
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
    <div className="container mx-auto px-4 md:px-6 lg:px-6 pt-4 pb-auto min-h-svh">
      {/* Show loading state while page is initializing */}
      {isPageLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p className="text-gray-500">Loading pricing options...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Back Button */}
          <div className="mb-4">
            <Button
              onClick={handleBackClick}
              variant="back"
              className="flex items-center gap-2 md:gap-0.5 lg:gap-1 px-4 py-1.5"
            >
              <Image
                src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/icons//arrow-left.svg"
                alt="Back Arrow"
                width={16}
                height={16}
                className="object-contain"
                priority={false}
                style={{ filter: 'invert(47%) sepia(8%) saturate(665%) hue-rotate(201deg) brightness(93%) contrast(86%)' }}
              />
              <span className="text-subtitle">Back</span>
            </Button>
          </div>

          {/* Pricing Header */}
          <div className="text-center mb-10">
            <h1 className="text-h4 text-gray-900 mb-4">Our Pricing Plans</h1>
            <p className="text-regular text-gray-500 mb-10">
              Explore the right plan tailored to match your specific requirements
              and ambitions.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-regular text-gray-500">Monthly</span>
              <Switch checked={isYearly} onCheckedChange={setIsYearly} />
              <span className="text-regular text-gray-500">Yearly</span>
            </div>

            <p className="text-title text-gray-900 mb-10">
              Save up to 20% with yearly billing
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-max">
            {currentCards.map(card => (
              <Card
                key={card.title}
                className="relative border border-gray-custom bg-white flex flex-col"
              >
                {card.title === 'Business Trial' && (
                  <div className="absolute right-0 top-0 rounded-bl-2xl rounded-tr-2xl bg-primary-500 px-4 py-2 text-offer text-white">
                    Limited Time Offer
                  </div>
                )}
                <CardHeader className="px-4 pt-10">
                  <CardTitle className="text-h5 text-gray-900">{card.title}</CardTitle>
                  <p className="mt-2 text-regular-normal text-gray-500 md:h-11 xl:h-auto">{card.description}</p>
                </CardHeader>
                <CardContent className="px-4 pb-6 flex-1 flex flex-col">
                  {/* Group price, button, and error for consistent spacing */}
                  <div>
                    {card.isEnterprise ? (
                      <div className="mb-4 md:h-16 xl:h-auto flex justify-start">
                        <Image
                          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/icons/message-alt.svg"
                          alt="Contact Sales Icon"
                          width={48}
                          height={48}
                          className="object-contain"
                          priority={false}
                        />
                      </div>
                    ) : card.title === 'Business Trial' ? (
                      <div className="mb-4 md:h-16 xl:h-auto">
                        {isYearly ? (
                          <div className="flex items-baseline md:flex-col md:items-start xl:flex-row xl:items-baseline">
                            <span className="text-h3-lighter text-gray-900">
                              {card.yearlyPrice}
                            </span>
                            <span className="ml-1 text-title text-gray-900 md:ml-0 xl:ml-1">
                              / year
                            </span>
                          </div>
                        ) : (
                          <div className="mb-4 md:h-16 xl:h-auto">
                            <div className="flex items-baseline md:flex-col md:items-start xl:flex-row xl:items-baseline">
                              <span className="text-h3-lighter text-gray-900">{card.monthlyPrice}</span>
                              <div className="flex items-baseline flex-wrap ml-1 md:ml-0 xl:ml-1 max-[320px]:ml-0">
                                <span className="text-title text-gray-900 line-through">$49.99</span>
                                <span className="text-title text-gray-900 mr-1 md:mr-0 xl:mr-1 max-[320px]:mr-0">/</span>
                                <span className="text-title text-gray-900">month {card.priceNote}</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="mb-4 md:h-16 xl:h-auto">
                        <div className="flex items-baseline md:flex-col md:items-start xl:flex-row xl:items-baseline">
                          <span className="text-h3-lighter text-gray-900">
                            {isYearly ? card.yearlyPrice : card.monthlyPrice}
                          </span>
                          <span className="ml-1 text-title text-gray-900 md:ml-0 xl:ml-1">
                            / {isYearly ? 'year' : 'month'}
                          </span>
                        </div>
                        {card.priceNote && (
                          <p className="mt-1 text-title text-gray-900">{card.priceNote}</p>
                        )}
                      </div>
                    )}
                    <Button
                      onClick={() => handleButtonClick(card)}
                      disabled={isLoading && loadingPlan === card.title}
                      variant={card.isEnterprise ? 'secondary' : 'orange'}
                      size="orange"
                      className="w-full"
                    >
                      {isLoading && loadingPlan === card.title
                        ? 'Loading...'
                        : card.buttonText || (card.isEnterprise ? 'Contact Sales' : `Start for Free with ${card.title}`)}
                    </Button>
                    {error[card.title] && (
                      <div className="mt-2 flex items-center justify-center gap-1">
                        <Image
                          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/icons/info.svg"
                          alt="Error Info Icon"
                          width={16}
                          height={16}
                          className="object-contain flex-shrink-0"
                          priority={false}
                        />
                        <p className="error-caption text-center">{error[card.title]}</p>
                      </div>
                    )}
                  </div>
                  {/* Features section with 24px space from the button section */}
                  <div className="mt-6 flex-1">
                    <p className="text-h6 text-gray-900 mb-4">Features</p>
                    <div className="space-y-2">
                      {card.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Image
                            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/icons//tick.svg"
                            alt="Check Icon"
                            width={20}
                            height={20}
                            className="object-contain flex-shrink-0"
                            priority={false}
                            style={{ filter: 'invert(45%) sepia(69%) saturate(2613%) hue-rotate(346deg) brightness(101%) contrast(94%)' }}
                          />
                          <span
                            className={`text-regular-normal text-gray-500 ${
                              !card.isEnterprise && i >= card.features.length - 3 ? 'line-through' : ''
                            }`}
                          >
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {showContactModal && (
            <ModalContactUs
              planName={selectedPlan}
              onClose={() => setShowContactModal(false)}
            />
          )}
        </>
      )}
    </div>
  )
}