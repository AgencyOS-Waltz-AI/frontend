'use client'

import { useState } from 'react'
import Title from '../ui/Title'
import ToggleSwitch from '../ui/ToggleSwitch'
import { ArrowLeft, Pen } from 'lucide-react'
import Image from 'next/image'
import ModalPaymentDetails from './modals/ModalPaymentDetails'
import Button from '../ui/Button'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { getUserPlan, updateUserPlan } from '@/lib/services'
import { Plan } from '@prisma/client'
import { useToast } from '@/hooks/use-toast'
import { userPlanDataInitialState } from '@/context/settings-context/types'

interface IPlanUpdateProps {
  onReturn: () => void
}

function getBasePlanName(planName?: string): string | undefined {
  if (!planName) return undefined
  const lowerName = planName.toLowerCase()
  if (lowerName.includes('starter')) return 'starter'
  if (lowerName.includes('growth')) return 'growth'
  if (lowerName.includes('pro')) return 'pro'
  return undefined
}

function findPlan(
  plans: Plan[],
  baseName: string,
  paymentPeriod: 'monthly' | 'yearly'
) {
  return plans?.find((plan: Plan) => {
    const name = plan.name.toLowerCase()
    return name.includes(baseName) && name.includes(paymentPeriod)
  })
}

const PlanUpdate: React.FC<IPlanUpdateProps> = ({
  onReturn
}: IPlanUpdateProps) => {
  const [isEditingPaymentMethod, setIsEditingPaymentMethod] = useState(false)

  const { settingsState, settingsDispatch } = useSettings()
  const {
    selectedSubscriptionPlan,
    userPlan,
    isMonthlyPayment,
    planUpdate,
    plans,
    user
  } = settingsState

  const { toast } = useToast()

  const basePlanName = getBasePlanName(selectedSubscriptionPlan?.name)
  const planName = selectedSubscriptionPlan?.name
    ?.replace(/(yearly|monthly)/gi, '')
    .trim()

  const togglePaymentFrequency = () => {
    if (!basePlanName || !plans) return
    const newPaymentPeriod = isMonthlyPayment ? 'yearly' : 'monthly'
    const newSelectedPlan = findPlan(plans.data, basePlanName, newPaymentPeriod)

    if (newSelectedPlan) {
      settingsDispatch({
        type: 'SELECT_SUBSCRIPTION_PLAN',
        payload: newSelectedPlan
      })
    }

    settingsDispatch({
      type: isMonthlyPayment
        ? 'SELECT_ANNUAL_PAYMENT'
        : 'SELECT_MONTHLY_PAYMENT'
    })
  }

  const handleUpdatePlan = async () => {
    const plan = basePlanName
    const period = isMonthlyPayment ? 'monthly' : 'yearly'
    const selectedPlanType = plan ? `${plan}_${period}` : 'starter_monthly'

    settingsDispatch({ type: 'FETCH_PLAN_UPDATE_START' })

    try {
      const updateUserPlanResponse = await updateUserPlan(
        user.data.userId,
        selectedPlanType,
        period
      )

      if (!updateUserPlanResponse || !updateUserPlanResponse.status) {
        throw new Error('An error occured during plan update')
      }

      const getUserPlanResponse = await getUserPlan(user.data.userId)

      if (updateUserPlanResponse && getUserPlanResponse) {
        if ('has_subscription' in getUserPlanResponse.data) {
          settingsDispatch({
            type: 'UPDATE_USER_PLAN_SUCCESS',
            payload: userPlanDataInitialState
          })
        } else {
          settingsDispatch({
            type: 'UPDATE_USER_PLAN_SUCCESS',
            payload: {
              plan: getUserPlanResponse.data.plan,
              price: getUserPlanResponse.data.price,
              billingFrequency: getUserPlanResponse.data.billing_frequency,
              nextCharge: getUserPlanResponse.data.next_charge,
              paymentMethod: {
                brand: getUserPlanResponse.data.payment_method.brand,
                last4: getUserPlanResponse.data.payment_method.last4,
                expMonth: getUserPlanResponse.data.payment_method.exp_month,
                expYear: getUserPlanResponse.data.payment_method.exp_year
              },
              status: getUserPlanResponse.data.status,
              autoRenews: getUserPlanResponse.data.auto_renews,
              cancelAt: getUserPlanResponse.data.cancel_at,
              hasSubscription: true
            }
          })
        }
        settingsDispatch({
          type: 'FETCH_PLAN_UPDATE_SUCCESS',
          payload: updateUserPlanResponse.data
        })

        toast({
          description: updateUserPlanResponse.message,
          duration: 5000
        })
        onReturn()
      }
    } catch (error) {
      settingsDispatch({
        type: 'FETCH_PLAN_UPDATE_ERROR',
        error: String(error)
      })
    }
  }

  const isFetching = planUpdate.isFetching || userPlan.isFetching

  return (
    <>
      <button
        onClick={onReturn}
        disabled={isFetching}
        className='mb-4 flex items-center gap-2 text-[12px] font-medium text-ui-marine'
      >
        <ArrowLeft size={14} />
        <span>Back</span>
      </button>

      <div className='flex justify-between'>
        <div className='flex w-[540px] flex-col gap-6'>
          <div>
            <Title
              tag='h2'
              text='Happy to see you back!'
              className='mb-6 !text-2xl font-semibold leading-[56px]'
            />
            <div className='flex items-center justify-between rounded-lg border border-gray-200 px-4 py-6'>
              <p className='font-figtree text-lg font-semibold'>{planName}</p>
              <ToggleSwitch
                firstOption='Monthly'
                secondOption='Yearly'
                onChange={togglePaymentFrequency}
                value={isMonthlyPayment}
                disabled={isFetching}
              />
            </div>
          </div>

          <div>
            <Title
              tag='h3'
              text='Payment Method'
              className='font-figtree mb-2 !text-lg font-semibold'
            />
            <div className='flex items-center justify-between rounded-lg border border-gray-200 px-4 py-6'>
              <div className='flex items-center gap-2'>
                {(userPlan.data.paymentMethod.brand === 'visa' ||
                  userPlan.data.paymentMethod.brand === 'mastercard') && (
                  <Image
                    src={`/images/${userPlan.data.paymentMethod?.brand}Icon.svg`}
                    alt='credit card'
                    width={25}
                    height={20}
                  />
                )}
                <p className='text-sm font-medium text-neutral-500'>
                  {userPlan.data.paymentMethod.last4
                    ? `**** ${userPlan.data.paymentMethod.last4}`
                    : '-'}
                </p>
              </div>
              <button
                onClick={() => setIsEditingPaymentMethod(true)}
                className='flex items-center gap-1 text-ui-plainBlue'
              >
                <Pen size={16} />
                <p className='font-medium'>Edit</p>
              </button>
            </div>
          </div>

          <div>
            <Title
              tag='h3'
              text='Order Summary'
              className='font-figtree mb-2 !text-lg font-semibold'
            />
            <div className='flex items-center justify-between rounded-lg border border-transparent bg-neutral-100 px-4 py-6'>
              <p className='text-sm font-medium text-neutral-500'>
                {planName} ({isMonthlyPayment ? 'Monthly' : 'Yearly'})
              </p>
              <p className='text-sm font-medium text-neutral-900'>
                USD $
                {isMonthlyPayment
                  ? selectedSubscriptionPlan?.monthlyCost
                  : selectedSubscriptionPlan?.annualCost}
                /{isMonthlyPayment ? 'Monthly' : 'Yearly'}
              </p>
            </div>
          </div>

          <Button
            onClick={handleUpdatePlan}
            variant='plainBlue'
            size='plain'
            className='mt-[14px]'
            disabled={planUpdate.isFetching}
          >
            {planUpdate.isFetching ? 'Updating...' : 'Update Plan'}
          </Button>
        </div>

        <div className='flex w-[350px] flex-col gap-6'>
          <Title
            tag='h2'
            text='Overview'
            className='mb-2 text-2xl font-semibold'
          />
          <div className='rounded-lg bg-blue-50 p-6'>
            <p className='mb-3 text-xl font-bold'>{planName}</p>
            <p className='mb-4 text-[15px] text-[#404040]'>
              Best suited for growing businesses with expanding needs.
            </p>
            <div className='flex items-end gap-1'>
              <p className='text-3xl font-semibold leading-none'>
                $
                {isMonthlyPayment
                  ? selectedSubscriptionPlan?.monthlyCost
                  : selectedSubscriptionPlan?.annualCost}
              </p>
              <p className='text-sm'>/{isMonthlyPayment ? 'month' : 'year'}</p>
            </div>
          </div>
        </div>
      </div>

      {isEditingPaymentMethod && (
        <ModalPaymentDetails onClose={() => setIsEditingPaymentMethod(false)} />
      )}
    </>
  )
}

export default PlanUpdate
