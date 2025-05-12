'use client'

// import { Check, CheckIcon } from 'lucide-react'
// import Button from '../ui/Button'
// import ToggleSwitch from '../ui/ToggleSwitch'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useMemo, useState } from 'react'
import ModalContactUs from './modals/ModalContactUs'
import { Plan } from '@/context/settings-context/types'
import { useSettingsActions } from '@/context/settings-context/actions'
import { getCurrentUser } from '@/app/(main)/agency/(auth)/actions'
import { getOneItem } from '@/lib/dexie'
import { subscribeToPlan } from '@/lib/strip-service'
import { selfServiceCards } from '@/utils/constants'
import ToggleSwitch from '../ui/ToggleSwitch'
import Button from '../ui/Button'

interface IUpgradePlanProps {
  handleOpenUpdatePlanPage: (selectedPlan: Plan) => void
}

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

const featureLabels: { [key: string]: string } = {
  crmLeads: 'CRM Leads',
  abTesting: 'A/B Testing',
  analytics: 'Analytics',
  landingPages: 'Landing Pages',
  analyticsAiBot: 'Analytics AI Bot',
  campaignManagement: 'Campaign Management',
  predictiveModelling: 'Predictive Modelling',
  dynamicTrafficRouting: 'Dynamic Traffic Routing'
}

const TickIcon = () => (
  <svg
    width='20'
    height='20'
    viewBox='0 0 20 20'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M16.6668 5L7.50016 14.1667L3.3335 10'
      stroke='black'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

const EnterpriseIcon = () => (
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
)

const UpgradePlan = ({ handleOpenUpdatePlanPage }: IUpgradePlanProps) => {
  const { settingsState } = useSettings()
  const [isYearly, setIsYearly] = useState(false)

  const { plans, isMonthlyPayment, userPlan, userUsage } = settingsState
  const { selectAnnualPayment, selectMonthlyPayment } = useSettingsActions()
  const [isLoading, setIsLoading] = useState(false)

  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const [error, setError] = useState<{ [key: string]: string }>({})
  const [showContactModal, setShowContactModal] = useState(false)
  const currentCards = selfServiceCards

  const [isContactUsFormVisible, setContactUsFormVisible] =
    useState<boolean>(false)
  const [selectedCustomPlanName, setSelectedCustomPlanName] =
    useState<string>('')

  const agencyId = userUsage?.data?.agencyId || ''

  const [selectedPlan, setSelectedPlan] = useState<string>('')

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

      const currentUser = await getCurrentUser()
      if (!currentUser?.success || !currentUser?.data?.userId) {
        throw new Error('Failed to get user details')
      }

      const savedData = await getOneItem('auth_data')
      const isComingFromGrapes = savedData?.data?.isComingFromGrapes

      if (card.title === 'Business Trial') {
        const response = await subscribeToPlan(
          'promo',
          currentUser.data.userId,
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
          currentUser.data.userId,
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

  const selfPlans = useMemo(() => {
    return plans.data
      .filter(plan =>
        isMonthlyPayment
          ? (plan.monthlyCost ?? 0) > 0
          : (plan.annualCost ?? 0) > 0
      )
      .filter(plan =>
        isMonthlyPayment
          ? plan.name.toLowerCase().includes('monthly')
          : plan.name.toLowerCase().includes('yearly')
      )
      .filter(plan => !plan.name.toLowerCase().includes('growth'))
      .sort((a, b) =>
        isMonthlyPayment
          ? (a.monthlyCost ?? 0) - (b.monthlyCost ?? 0)
          : (a.annualCost ?? 0) - (b.annualCost ?? 0)
      )
  }, [isMonthlyPayment, plans])

  const handleChangePaymentFrequency = () => {
    if (isMonthlyPayment) {
      selectAnnualPayment()
    } else {
      selectMonthlyPayment()
    }
  }

  const handleCloseContactUsModal = () => {
    setContactUsFormVisible(false)
    setSelectedCustomPlanName('')
  }

  const isUserPlanEmpty = false
  const isBusinessTrialActive =
    userPlan.data?.price === 9.99 && userUsage?.data?.plan?.businessTrial
  const isBusinessTrialEnded =
    userPlan.data?.price === 49.99 && userUsage?.data?.plan?.businessTrial

  return (
    <div>
      {userPlan.isFetching || userUsage.isFetching ? (
        <div className='my-6 flex justify-center'>
          <div className='h-6 w-6 animate-spin rounded-full border-b-2 border-t-2 border-[#2E6CFF]'></div>
        </div>
      ) : (
        <div>
          <h1 className='font-figtree mb-4 text-4xl font-semibold'>
            Our Pricing Plans
          </h1>
          <div className='mb-6 flex items-center justify-between'>
            <h3 className='text-base text-gray-700'>
              Explore the right plan tailored to match your specific
              requirements and ambitions.
            </h3>
            <ToggleSwitch
              firstOption='Monthly'
              secondOption='Yearly'
              onChange={handleChangePaymentFrequency}
              value={isMonthlyPayment}
            />
          </div>
          <div className='flex flex-wrap items-stretch justify-center gap-2'>
            {isUserPlanEmpty ? (
              selfPlans.map(plan => (
                <div
                  key={plan.name}
                  className={`w-full max-w-[360px] rounded-lg border ${plan.name.toLowerCase().includes('pro') ? 'bg-[#EAF0FF]' : 'bg-white'} p-6 shadow-sm`}
                >
                  <h5 className='mb-3 text-2xl font-bold'>
                    {plan.name.replace(/(yearly|monthly)/gi, '').trim()}
                  </h5>
                  <p className='text-[15px] leading-[24px] text-gray-700'>
                    {plan.description}
                  </p>
                  <div className='my-4 flex items-end gap-1'>
                    <h3 className='text-4xl font-semibold'>
                      {isMonthlyPayment &&
                      plan.monthlyCost &&
                      plan.monthlyCost > 0
                        ? `$${plan.monthlyCost.toFixed(2)}`
                        : !isMonthlyPayment &&
                            plan.annualCost &&
                            plan.annualCost > 0
                          ? `$${(plan.annualCost / 12).toFixed(2)}`
                          : 'Contact Us'}
                    </h3>
                    {((isMonthlyPayment &&
                      !!plan.monthlyCost &&
                      plan.monthlyCost > 0) ||
                      (!isMonthlyPayment &&
                        !!plan.annualCost &&
                        plan.annualCost > 0)) && (
                      <p className='text-sm'>
                        {isMonthlyPayment ? '/month' : '/month'}
                      </p>
                    )}
                  </div>
                  <Button
                    onClick={() => handleOpenUpdatePlanPage(plan)}
                    variant='plainBlue'
                    size='plain'
                    className={`mb-6 w-full rounded-full text-white ${plan.name.toLowerCase().includes('pro') || 'border border-[#EDEDED] bg-white text-[#646363]'}`}
                  >
                    {plan.name.toLowerCase().includes('pro')
                      ? 'Start for Free with Pro'
                      : 'Start for Free with Basic'}
                  </Button>
                  <div>
                    <p className='mb-4 text-xl font-bold'>Features</p>
                    <ul className='flex flex-col gap-2'>
                      {plan.features &&
                        typeof plan.features === 'object' &&
                        Object.entries(plan.features).map(
                          ([featureKey, featureValue]) => {
                            const isIncluded = featureValue !== false
                            const label =
                              featureLabels[featureKey] || featureKey
                            const displayValue =
                              typeof featureValue === 'number' ||
                              (typeof featureValue === 'string' &&
                                featureValue !== 'Included')
                                ? featureValue
                                : ''

                            return (
                              <li
                                key={featureKey}
                                className={`flex items-center gap-2 text-sm ${isIncluded ? 'text-neutral-800' : 'line-through'}`}
                              >
                                <div className='w-5'>{TickIcon()}</div>
                                {label} {displayValue && `: ${displayValue}`}
                              </li>
                            )
                          }
                        )}
                    </ul>
                  </div>
                </div>
              ))
            ) : (
              <div className='relative w-[360px] flex-shrink-0 rounded-2xl border bg-white p-6 shadow-sm'>
                {!isBusinessTrialEnded && (
                  <div className='absolute right-0 top-0 rounded-bl-2xl rounded-tr-2xl bg-[#4074FF] px-4 py-2 text-white'>
                    Limited Time Offer
                  </div>
                )}

                <h5
                  className={`mb-3 ${isBusinessTrialEnded ? 'mt-1' : 'mt-7'} text-3xl font-bold`}
                >
                  {isBusinessTrialEnded
                    ? 'Business Plan'
                    : 'Business Trial Plan'}
                </h5>
                <p className='my-6 text-base text-gray-700'>
                  {isBusinessTrialEnded
                    ? 'For startups and organizations'
                    : 'Automatically renews at $49.99/month after trial'}
                </p>

                <div className='mb-3 flex items-baseline'>
                  <span className='text-base text-gray-700'>
                    {isBusinessTrialEnded ? (
                      <>
                        <div className='my-4 flex items-end gap-1'>
                          <h3 className='text-4xl font-semibold'>$49.99</h3>
                          <p className='text-sm'>/ month</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <span className='text-4xl font-bold text-black'>
                          $9.99{' '}
                        </span>
                        <b className='line-through'>$49.99</b>/ month{' '}
                        <b>for 3 months</b>
                      </>
                    )}
                  </span>
                </div>

                <button
                  onClick={async () => {
                    handleButtonClick(currentCards[0])
                  }}
                  className='mb-8 w-full rounded-full border border-[#EDEDED] bg-white py-3 font-medium text-[#646363] transition-colors duration-200 hover:text-[#2E6CFF] disabled:cursor-not-allowed disabled:opacity-50'
                  disabled={
                    isLoading || isBusinessTrialActive || isBusinessTrialEnded
                  }
                >
                  {isLoading
                    ? 'Loading...'
                    : isBusinessTrialActive || isBusinessTrialEnded
                      ? 'Already Subscribed'
                      : 'Subscribe Now'}
                </button>

                <h3 className='mb-4 text-2xl font-bold'>Features</h3>
                <ul className='flex flex-col gap-3'>
                  {[
                    'Up to 12 landing page/month',
                    '1,000 emails per month',
                    '200 AI images generated',
                    '40 AI image edits',
                    '30 Published Pages',
                    'Access to standard templates',
                    'Basic AI A/b testing',
                    'Email support',
                    '24/7 Live Chat Support'
                  ].map((feature, index) => (
                    <li
                      key={feature}
                      className={`flex items-center gap-2 ${index >= 6 ? 'text-gray-500 line-through' : 'text-black'}`}
                    >
                      {TickIcon()}
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className='w-[360px] flex-shrink-0 rounded-2xl border bg-white p-6 shadow-sm'>
              <h5 className='mb-3 mt-7 text-3xl font-bold'>Enterprise</h5>
              <p className='my-6 text-base text-gray-700'>
                Custom solution to your needs
              </p>
              <div className='my-11 flex items-baseline justify-start'>
                {EnterpriseIcon()}
              </div>
              <button
                onClick={() => {
                  setSelectedCustomPlanName('Enterprise')
                  setContactUsFormVisible(true)
                }}
                className='mb-8 w-full rounded-full border border-[#EDEDED] bg-white py-3 font-medium text-[#646363] transition-colors duration-200 hover:text-[#2E6CFF] disabled:cursor-not-allowed disabled:opacity-50'
              >
                Contact Sales
              </button>

              <h3 className='mb-4 text-2xl font-bold'>Features</h3>
              <ul className='flex flex-col gap-3'>
                {[
                  'Up to 10 landing page/month',
                  'Access to standard templates',
                  'Basic AI A/b testing',
                  'Email support',
                  '24/7 Live Chat Support'
                ].map((feature, index) => (
                  <li
                    key={feature}
                    className={`flex items-center gap-2 ${index >= 2 ? 'text-gray-500 line-through' : 'text-black'}`}
                  >
                    {TickIcon()}
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {isContactUsFormVisible && (
            <ModalContactUs
              planName={selectedCustomPlanName}
              onClose={handleCloseContactUsModal}
            />
          )}
        </div>
      )}
    </div>
  )
}

export default UpgradePlan
