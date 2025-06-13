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
import { Plan } from '@/context/settings-context/types'
import { useSettings } from '@/context/settings-context/SettingsContext'
import {
  User,
} from '@prisma/client'

export default function UpgradePlan() {
  const { settingsState } = useSettings()
  const [isYearly, setIsYearly] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isPageLoading, setIsPageLoading] = useState(true)
  const [error, setError] = useState<{ [key: string]: string }>({})
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const [showContactModal, setShowContactModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string>('')
  const [useHostedCheckout, setUseHostedCheckout] = useState(false)
  const { plans, isMonthlyPayment, userPlan, userUsage } = settingsState

  const params = useParams()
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
    router.back()
  }
  const isAlreadySubscribed = (card: PricingCard) => {
    if (!userPlan?.data?.plan || !userPlan?.data?.hasSubscription) {
      return false
    }

    const userPlanName = userPlan.data.plan.toLowerCase()
    const userBillingFrequency = userPlan.data.billingFrequency.toLowerCase()
    const cardTitle = card.title.toLowerCase()
    if (cardTitle === 'business trial') {
      const isTrialMatch =
        userPlanName.includes('business trial') ||
        userPlanName.includes('trial') ||
        userPlanName.includes('basic')

      if (isTrialMatch && userPlanName.includes('basic')) {
        const frequencyMatch = isYearly
          ? userBillingFrequency === 'yearly' ||
            userBillingFrequency === 'annual'
          : userBillingFrequency === 'monthly'
        return frequencyMatch
      }

      return isTrialMatch
    }
    if (cardTitle === 'basic') {
      const isBasicPlan = userPlanName.includes('basic')

      if (isBasicPlan) {
        const frequencyMatch = isYearly
          ? userBillingFrequency === 'yearly' ||
            userBillingFrequency === 'annual'
          : userBillingFrequency === 'monthly'
        return frequencyMatch
      }
      return false
    }

    // Handle Pro plan case
    if (cardTitle === 'pro') {
      const isProPlan = userPlanName.includes('pro')

      if (isProPlan) {
        const frequencyMatch = isYearly
          ? userBillingFrequency === 'yearly' ||
            userBillingFrequency === 'annual'
          : userBillingFrequency === 'monthly'
        return frequencyMatch
      }
      return false
    }
    if (cardTitle === 'enterprise') {
      const isEnterprisePlan = userPlanName.includes('enterprise')
      return isEnterprisePlan
    }
    return false
  }

  const handleButtonClick = async (card: PricingCard) => {
    if (isAlreadySubscribed(card)) {
      return
    }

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
      const agencyId = user?.agencyId
      const subscriptionId = user?.subscriptionId
      const subscriptionStatus = user?.subscriptionStatus
      if (!user) {
        throw new Error('Failed to get user details')
      }

      const savedData = await getOneItem('auth_data')
      const isComingFromGrapes = savedData?.data?.isComingFromGrapes
      let planIdentifier: string
      if (card.title.toLowerCase() === 'business trial') {
        planIdentifier = 'promo'
      } else if (card.title.toLowerCase() === 'pro') {
        planIdentifier = 'pro'
      } else {
        throw new Error('Invalid plan selected')
      }

      if (useHostedCheckout) {
        if (card.title === 'Business Trial') {
          const response = await subscribeToPlan(
            'promo',
            user.userId,
            agencyId || '',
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
            agencyId || '',
            isComingFromGrapes ? true : false
          )
          if (response?.url) {
            window.location.href = response.url
          } else {
            throw new Error('Failed to get subscription URL')
          }
        }
      } else {
        const planName = planIdentifier

        const checkoutUrl = `/agency/${agencyId}/payment-checkout?plan=${encodeURIComponent(planName)}&yearly=${isYearly}&agencyId=${agencyId}&isComingFromGrapes=${isComingFromGrapes}&fromSettings=true&subscriptionId=${subscriptionId}&subscriptionStatus=${subscriptionStatus}`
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
    <div className='pb-auto container mx-auto min-h-svh px-4 pt-4 md:px-6 lg:px-6'>
      {/* Show loading state while page is initializing */}
      {isPageLoading ? (
        <div className='flex min-h-[400px] items-center justify-center'>
          <div className='text-center'>
            <div className='mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-b-2 border-gray-900'></div>
            <p className='text-gray-500'>Loading pricing options...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Back Button */}
          <div className='mb-4'>
            <Button
              onClick={handleBackClick}
              variant='back'
              className='flex items-center gap-2 px-4 py-1.5 md:gap-0.5 lg:gap-1'
            >
              <Image
                src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/icons//arrow-left.svg'
                alt='Back Arrow'
                width={16}
                height={16}
                className='object-contain'
                priority={false}
                style={{
                  filter:
                    'invert(47%) sepia(8%) saturate(665%) hue-rotate(201deg) brightness(93%) contrast(86%)'
                }}
              />
              <span className='text-subtitle'>Back</span>
            </Button>
          </div>

          {/* Pricing Header */}
          <div className='mb-10 text-center'>
            <h1 className='mb-4 text-h4 text-gray-900'>Our Pricing Plans</h1>
            <p className='mb-10 text-regular text-gray-500'>
              Explore the right plan tailored to match your specific
              requirements and ambitions.
            </p>

            {/* Billing Toggle */}
            <div className='mb-4 flex items-center justify-center gap-2'>
              <span className='text-regular text-gray-500'>Monthly</span>
              <Switch checked={isYearly} onCheckedChange={setIsYearly} />
              <span className='text-regular text-gray-500'>Yearly</span>
            </div>

            <p className='mb-10 text-title text-gray-900'>
              Save up to 20% with yearly billing
            </p>
          </div>

          {/* Pricing Cards */}
          <div className='grid auto-rows-max grid-cols-1 gap-6 md:grid-cols-3'>
            {currentCards.map(card => {
              const alreadySubscribed = isAlreadySubscribed(card)

              return (
                <Card
                  key={card.title}
                  className='relative flex flex-col border border-gray-custom bg-white'
                >
                  {card.title === 'Business Trial' && !isYearly && (
                    <div className='absolute right-0 top-0 rounded-bl-2xl rounded-tr-2xl bg-primary-500 px-4 py-2 text-offer text-white'>
                      Limited Time Offer
                    </div>
                  )}
                  <CardHeader className='px-4 pt-10'>
                    <CardTitle className='text-h5 text-gray-900'>
                      {card.title}
                    </CardTitle>
                    <p className='mt-2 text-regular-normal text-gray-500 md:h-11 xl:h-auto'>
                      {card.description}
                    </p>
                  </CardHeader>
                  <CardContent className='flex flex-1 flex-col px-4 pb-6'>
                    {/* Group price, button, and error for consistent spacing */}
                    <div>
                      {card.isEnterprise ? (
                        <div className='mb-4 flex justify-start md:h-16 xl:h-auto'>
                          <Image
                            src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/icons/message-alt.svg'
                            alt='Contact Sales Icon'
                            width={48}
                            height={48}
                            className='object-contain'
                            priority={false}
                          />
                        </div>
                      ) : card.title === 'Business Trial' ? (
                        <div className='mb-4 md:h-16 xl:h-auto'>
                          {isYearly ? (
                            <div className='flex items-baseline md:flex-col md:items-start xl:flex-row xl:items-baseline'>
                              <span className='text-h3-lighter text-gray-900'>
                                {card.yearlyPrice}
                              </span>
                              <span className='ml-1 text-title text-gray-900 md:ml-0 xl:ml-1'>
                                / year
                              </span>
                            </div>
                          ) : (
                            <div className='mb-4 md:h-16 xl:h-auto'>
                              <div className='flex items-baseline md:flex-col md:items-start xl:flex-row xl:items-baseline'>
                                <span className='text-h3-lighter text-gray-900'>
                                  {card.monthlyPrice}
                                </span>
                                <div className='ml-1 flex flex-wrap items-baseline max-[320px]:ml-0 md:ml-0 xl:ml-1'>
                                  <span className='text-title text-gray-900 line-through'>
                                    $49.99
                                  </span>
                                  <span className='mr-1 text-title text-gray-900 max-[320px]:mr-0 md:mr-0 xl:mr-1'>
                                    /
                                  </span>
                                  <span className='text-title text-gray-900'>
                                    month {card.priceNote}
                                  </span>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className='mb-4 md:h-16 xl:h-auto'>
                          <div className='flex items-baseline md:flex-col md:items-start xl:flex-row xl:items-baseline'>
                            <span className='text-h3-lighter text-gray-900'>
                              {isYearly ? card.yearlyPrice : card.monthlyPrice}
                            </span>
                            <span className='ml-1 text-title text-gray-900 md:ml-0 xl:ml-1'>
                              / {isYearly ? 'year' : 'month'}
                            </span>
                          </div>
                          {card.priceNote && (
                            <p className='mt-1 text-title text-gray-900'>
                              {card.priceNote}
                            </p>
                          )}
                        </div>
                      )}
                      <Button
                        onClick={() => handleButtonClick(card)}
                        disabled={
                          alreadySubscribed ||
                          (isLoading && loadingPlan === card.title)
                        }
                        variant={card.isEnterprise ? 'secondary' : 'orange'}
                        size='orange'
                        className='w-full'
                      >
                        {alreadySubscribed
                          ? 'Already Subscribed'
                          : isLoading && loadingPlan === card.title
                            ? 'Processing...'
                            : card.buttonText ||
                              (card.isEnterprise
                                ? 'Contact Sales'
                                : `Start for Free with ${card.title}`)}
                      </Button>
                      {error[card.title] && (
                        <div className='mt-2 flex items-center justify-center gap-1'>
                          <Image
                            src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/icons/info.svg'
                            alt='Error Info Icon'
                            width={16}
                            height={16}
                            className='flex-shrink-0 object-contain'
                            priority={false}
                          />
                          <p className='error-caption text-center'>
                            {error[card.title]}
                          </p>
                        </div>
                      )}
                    </div>
                    {/* Features section with 24px space from the button section */}
                    <div className='mt-6 flex-1'>
                      <p className='mb-4 text-h6 text-gray-900'>Features</p>
                      <div className='space-y-2'>
                        {card.features.map((feature, i) => (
                          <div key={i} className='flex items-center gap-2'>
                            <Image
                              src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/icons//tick.svg'
                              alt='Check Icon'
                              width={20}
                              height={20}
                              className='flex-shrink-0 object-contain'
                              priority={false}
                              style={{
                                filter:
                                  'invert(45%) sepia(69%) saturate(2613%) hue-rotate(346deg) brightness(101%) contrast(94%)'
                              }}
                            />
                            <span
                              className={`text-regular-normal text-gray-500 ${
                                !card.isEnterprise &&
                                i >= card.features.length - 3
                                  ? 'line-through'
                                  : ''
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
              )
            })}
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
