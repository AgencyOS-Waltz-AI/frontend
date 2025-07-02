'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { User } from '@prisma/client'
import { loadStripe } from '@stripe/stripe-js'
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js'
import Button from '@/components/ui/Button'
import Image from 'next/image'
import {
  createPaymentIntent,
  createSubscription,
  updateUserPlan
} from '@/lib/strip-service'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { selfServiceCards } from '@/utils/constants'
// import { getUserByEmail } from '@/lib/user-service'
import Loader from '@/components/shared/Loader/Loader'
import { useToast } from '@/hooks/use-toast'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { getOneItem } from '@/lib/dexie'
import { deleteItem } from '@/lib/dexie'

// Initialize Stripe
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
)
interface CheckoutFormProps {
  planDetails: {
    title: string
    monthlyPrice?: string
    yearlyPrice?: string
    description: string
    features: string[]
    isHighlighted: boolean
    buttonText?: string
    isEnterprise?: boolean
    priceNote?: string
  }
  isYearly: boolean
  agencyId: string
  clientSecret: string
  paymentIntentId: string
  isFromSettings: boolean
  subscriptionId: string | null
  subscriptionStatus: string | null
  onSuccess: () => void
  onError: (error: string) => void
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({
  planDetails,
  isYearly,
  agencyId,
  // isFromSettings,
  // subscriptionId,
  // subscriptionStatus,
  // clientSecret,
  // paymentIntentId,
  onSuccess,
  onError
}) => {
  const stripe = useStripe()
  const elements = useElements()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState('')

  useEffect(() => {
    const user = getUserData()
    if (user?.email) {
      setEmail(user.email)
    }
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setIsLoading(true)

    try {
      const cardNumberElement = elements.getElement(CardNumberElement)
      if (!cardNumberElement) {
        throw new Error('Card element not found')
      }

      // Create payment method
      const { error: paymentMethodError, paymentMethod } =
        await stripe.createPaymentMethod({
          type: 'card',
          card: cardNumberElement,
          billing_details: {
            email: email
          }
        })

      if (paymentMethodError) {
        throw new Error(paymentMethodError.message)
      }

      const user = getUserData()
      if (!user) {
        throw new Error('User not found')
      }

      let actualPlanNameToSend: string

      if (planDetails.title === 'Business Trial' && isYearly) {
        actualPlanNameToSend = 'basic'
      } else if (planDetails.title === 'Business Trial') {
        actualPlanNameToSend = 'promo'
      } else {
        actualPlanNameToSend = planDetails.title.toLowerCase()
      }

      const subscriptionResult = await createSubscription({
        paymentMethodId: paymentMethod.id,
        userId: user.userId,
        agencyId,
        planName: actualPlanNameToSend,
        isYearly
      })

      if (subscriptionResult.error) {
        throw new Error(subscriptionResult.error)
      } else if (subscriptionResult.requires_action) {
        // Handle 3D Secure authentication if needed
        const { error } = await stripe.confirmCardPayment(
          subscriptionResult.client_secret || ''
        )
        if (error) {
          throw new Error(error.message)
        }
      } else if (subscriptionResult.success) {
        toast({
          title: 'success',
          description:
            subscriptionResult.message || 'Plan updated successfully',
          variant: 'success',
          duration: 5000
        })
        const { createClient } = await import('@/utils/supabase/client')
        const supabase = createClient()
        await supabase.auth.updateUser({
          data: {
            has_subscription: true
          }
        })
        await supabase.auth.refreshSession()
      }
      // if (
      //   isFromSettings &&
      //   subscriptionId === 'null' &&
      //   subscriptionStatus === 'null'
      // ) {
      //   const existingUser = localStorage.getItem('user')
      //   const userByEmail = await getUserByEmail(user.email)
      //   if (existingUser && userByEmail) {
      //     const parsedUser = JSON.parse(existingUser)
      //     parsedUser.userInfo.user.subscriptionStatus =
      //       userByEmail.subscriptionStatus
      //     parsedUser.userInfo.user.subscriptionId = userByEmail.subscriptionId
      //     localStorage.setItem('user', JSON.stringify(parsedUser))
      //   }
      // }
      onSuccess()
    } catch (error) {
      deleteItem('auth_data').catch(err => console.error('Failed to clear auth_data:', err))
      deleteItem('grapesEditor_content').catch(err => console.error('Failed to clear grapesEditor_content:', err))
      onError(error instanceof Error ? error.message : 'Payment failed')
    } finally {
      setIsLoading(false)
    }
  }

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4'
        }
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-4'>
      <div className='space-y-4 rounded-md bg-white p-4 shadow-xl'>
        <div className='flex items-center justify-between'>
          <span className='text-sm font-medium text-gray-700'>Email</span>
          <span className='text-sm text-black'>{email}</span>
        </div>

        <div className='space-y-2'>
          <span className='text-sm font-medium text-gray-700'>
            Payment Method
          </span>

          <div className='space-y-4'>
            <div>
              <label className='text-sm text-gray-600'>Card Number</label>
              <div className='rounded border border-gray-300 bg-white p-2'>
                <CardNumberElement options={cardElementOptions} />
              </div>
            </div>

            <div className='flex gap-4'>
              <div className='flex-1'>
                <label className='text-sm text-gray-600'>Expiration</label>
                <div className='rounded border border-gray-300 bg-white p-2'>
                  <CardExpiryElement options={cardElementOptions} />
                </div>
              </div>
              <div className='flex-1'>
                <label className='text-sm text-gray-600'>CVC</label>
                <div className='rounded border border-gray-300 bg-white p-2'>
                  <CardCvcElement options={cardElementOptions} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Button
        type='submit'
        variant='orange'
        size='default'
        className='font-regular mt-7 w-full rounded-full text-base'
        disabled={!stripe || isLoading}
      >
        {isLoading ? (
          <div className='mx-auto h-6 w-6 animate-spin rounded-full border-4 border-white border-t-transparent'></div>
        ) : (
          'Subscribe'
        )}
      </Button>
    </form>
  )
}

export default function PaymentCheckout() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [planDetails, setPlanDetails] = useState<
    (typeof selfServiceCards)[0] | null
  >(null)
  const [isYearly, setIsYearly] = useState(false)
  const [agencyId, setAgencyId] = useState('')
  const [clientSecret, setClientSecret] = useState('')
  const [paymentIntentId, setPaymentIntentId] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isButtonLoading, setIsButtonLoading] = useState(false)
  const [error, setError] = useState('')
  const [isFromSettings, setIsFromSettings] = useState(false)
  const [subscriptionId, setSubscriptionId] = useState<string | null>(null)
  const [subscriptionStatus, setSubscriptionStatus] = useState<string | null>(
    null
  )
  const [localUser, setLocalUser] = useState<User | null>(null)
  const [isComingFromGrapes, setIsComingFromGrapes] = useState(false)
  const planNameFromSearch = searchParams.get('plan') || ''
  const redirectURL = searchParams.get('redirectURL') || ''
  const { toast } = useToast()

  useEffect(() => {
    const initializePayment = async () => {
      try {
        const planName = searchParams.get('plan')
        const yearly = searchParams.get('yearly') === 'true'
        const agency = searchParams.get('agencyId')
        const fromSettings = searchParams.get('fromSettings') === 'true'
        const subId = searchParams.get('subscriptionId')
        const subStatus = searchParams.get('subscriptionStatus')

        if (!planName || !agency) {
          throw new Error('Missing required parameters')
        }
        const savedData = await getOneItem('auth_data')
        const isComingFromGrapes = savedData?.data?.isComingFromGrapes
        setIsComingFromGrapes(isComingFromGrapes)
        setIsYearly(yearly)
        setAgencyId(agency || '')
        setIsFromSettings(fromSettings)
        setSubscriptionId(subId)
        setSubscriptionStatus(subStatus)

        const planNameMap: Record<string, string> = {
          pro: 'Pro',
          promo: 'Business Trial',
          basic: 'Basic',
          enterprise: 'Enterprise'
        }

        const mappedTitle = planNameMap[planName]
        const plan = selfServiceCards.find(card => card.title === mappedTitle)

        if (!plan) {
          throw new Error('Plan not found')
        }
        setPlanDetails(plan)
        // Get user data
        const user = getUserData()
        if (!user) {
          throw new Error('User not authenticated')
        }

        // Determine if we need to create payment intent
        const shouldShowStripeCheckout =
          !fromSettings ||
          (fromSettings && subId === 'null' && subStatus === 'null')

        if (shouldShowStripeCheckout) {
          const paymentIntentResult = await createPaymentIntent({
            planName,
            userId: user.userId,
            agencyId: agency!,
            isComingFromGrapes
          })

          if (paymentIntentResult.error) {
            throw new Error(paymentIntentResult.error)
          }

          if (!paymentIntentResult) {
            throw new Error('Failed to create payment intent')
          }
          setClientSecret(paymentIntentResult.clientSecret || '')
        }
      } catch (error) {
        deleteItem('auth_data').catch(err => console.error('Failed to clear auth_data:', err))
        deleteItem('grapesEditor_content').catch(err => console.error('Failed to clear grapesEditor_content:', err))
        setError(
          error instanceof Error
            ? error.message
            : 'Failed to initialize payment'
        )
      } finally {
        setIsLoading(false)
      }
    }

    initializePayment()
  }, [searchParams])

  useEffect(() => {
    const userData = getUserData()
    if (userData) {
      setLocalUser(userData)
    }
  }, [getUserData])

  const { setIsRedirected } = useSubscription()

  const handleUpdatePlan = async () => {
    if (!localUser) {
      // console.error('User not loaded yet.')
      return
    }

    const planToSend =
      planNameFromSearch === 'promo' && isYearly ? 'basic' : planNameFromSearch
    setIsButtonLoading(true)
    try {
      await updateUserPlan(
        localUser.userId,
        planToSend,
        isYearly ? 'yearly' : 'monthly'
      )
      toast({
        title: 'success',
        description: 'Plan updated successfully',
        variant: 'success',
        duration: 5000
      })
      if (redirectURL) {
        setIsRedirected(true)
        router.push(redirectURL)
      } else {
        router.push('/settings/workspace?tab=plans_and_billings')
      }
    } catch (error) {
      deleteItem('auth_data').catch(err => console.error('Failed to clear auth_data:', err))
      deleteItem('grapesEditor_content').catch(err => console.error('Failed to clear grapesEditor_content:', err))
      toast({
        title: 'Error',
        description: 'Failed to update plan. Please try again.',
        variant: 'destructive',
        duration: 5000
      })
    } finally {
      setIsButtonLoading(false)
    }
  }

  const handlePaymentSuccess = () => {
    // Redirect based on context
    if (isComingFromGrapes){
      router.push('/auth/payment-confirm')
    } else if (isFromSettings) {
      router.push('/settings/workspace?tab=plans_and_billings')
    } else {
      router.push(`/agency/${agencyId}/invite-members`)
    }
  }

  const handlePaymentError = (errorMessage: string) => {
    setError(errorMessage)
  }

  const handleBackClick = () => {
    router.back()
  }

  // Determine what UI to show
  const shouldShowStripeCheckout = !isFromSettings

  const shouldShowUpdateButton = isFromSettings

  if (isLoading) {
    return (
      <div className='flex min-h-screen flex-col items-center justify-center'>
        <Loader />
        <p className='text-gray-600'>Loading payment details...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className='flex min-h-screen items-center justify-center'>
        <div className='text-center'>
          <div className='mb-4 flex items-center justify-center gap-2'>
            <Image
              src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/icons/info.svg'
              alt='Error'
              width={24}
              height={24}
            />
            <p className='text-red-600'>{error}</p>
          </div>
          <Button onClick={handleBackClick} variant='secondary'>
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  if (!planDetails) {
    return (
      <div className='flex min-h-screen items-center justify-center'>
        <p className='text-gray-600'>Payment details not available</p>
      </div>
    )
  }

  const currentPrice = isYearly
    ? planDetails.yearlyPrice
    : planDetails.monthlyPrice
  const interval = isYearly ? 'year' : 'month'
  const intervalText = isYearly ? 'yearly' : 'monthly'

  return (
    <div className='container mx-auto h-full pt-[100px] sm:p-0 sm:pt-0'>
      <div className='fixed left-0 top-[60px] sm:left-2 sm:top-5'>
        <Button
          onClick={handleBackClick}
          variant='back'
          className='flex items-center gap-2 px-4 py-1.5'
        >
          <Image
            src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/icons/arrow-left.svg'
            alt='Back Arrow'
            width={16}
            height={16}
            className='object-contain'
            style={{
              filter:
                'invert(47%) sepia(8%) saturate(665%) hue-rotate(201deg) brightness(93%) contrast(86%)'
            }}
          />
          <span className='text-subtitle'>Back</span>
        </Button>
      </div>

      <div className='flex h-full flex-col sm:flex-row sm:justify-center sm:gap-8'>
        <div className='flex flex-col justify-center bg-gray-10 p-6 px-10 sm:w-1/2'>
          <h2 className='mb-1 text-regular font-medium text-gray-500'>
            {isFromSettings
              ? shouldShowStripeCheckout
                ? 'Create your'
                : 'Update your'
              : 'Subscribe to'}{' '}
            Waltz-AI {planDetails.title} subscription
          </h2>
          <p className='mb-1 text-4xl font-bold text-gray-900'>
            {currentPrice}
            <span className='text-base font-medium text-gray-300'>
              /{interval}
            </span>
          </p>
          <p className='mb-6 text-sm text-gray-500'>
            {currentPrice} per {interval} with {intervalText} billing
          </p>

          <div>
            <div className='mb-1 flex justify-between'>
              <span className='text-base text-gray-900'>
                Waltz-AI {planDetails.title} subscription
              </span>
              <span className='text-base text-gray-900'>{currentPrice}</span>
            </div>
            <div className=''>
              <span className='text-sm text-gray-300'>
                1 with {intervalText} invoicing
              </span>
            </div>
            <div className='my-4 border-t'></div>

            <div className='mb-1 flex justify-between text-base text-gray-900'>
              <span>Subtotal</span>
              <span>{currentPrice}</span>
            </div>

            <div className='flex items-center justify-between text-base text-gray-900'>
              <span>Fee</span>
              <span>$0.00</span>
            </div>

            <div className='my-4 border-t'></div>

            <div className='flex justify-between text-base text-gray-900'>
              <span>Total</span>
              <span>{currentPrice}</span>
            </div>
          </div>

          {shouldShowUpdateButton && (
            <Button
              variant='orange'
              size='default'
              className='font-regular mt-7 w-full rounded-full text-base'
              disabled={isButtonLoading}
              onClick={handleUpdatePlan}
            >
              {isButtonLoading ? (
                <div className='mx-auto h-6 w-6 animate-spin rounded-full border-4 border-white border-t-transparent'></div>
              ) : (
                'Upgrade Subscription'
              )}
            </Button>
          )}
        </div>

        {shouldShowStripeCheckout && (
          <div className='mt-0 p-6 sm:w-1/2 md:mt-8'>
            <div className='mx-auto max-w-sm'>
              <Elements stripe={stripePromise}>
                <CheckoutForm
                  planDetails={planDetails}
                  isYearly={isYearly}
                  agencyId={agencyId}
                  clientSecret={clientSecret}
                  paymentIntentId={paymentIntentId}
                  isFromSettings={isFromSettings}
                  subscriptionId={subscriptionId}
                  subscriptionStatus={subscriptionStatus || ''}
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                />
              </Elements>
              <p className='mt-4 text-center text-xs text-gray-500'>
                By confirming your subscription, you hereby authorize WaltzAI to
                debit your account for future payments in accordance with the
                company&apos;s terms and conditions. You can cancel your
                subscription at any time.
              </p>

              <div className='mt-6 text-center text-xs text-gray-400'>
                <p>Terms & Conditions · Confidence</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
