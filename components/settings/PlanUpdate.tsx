'use client'

import { useState } from 'react'
import Title from '../ui/Title'
import ToggleSwitch from '../ui/ToggleSwitch'
import { ArrowLeft, Pen } from 'lucide-react'
import Image from 'next/image'
import ModalPaymentDetails from './modals/ModalPaymentDetails'
import Button from '../ui/Button'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useToast } from '@/hooks/use-toast'
import { useSettingsActions } from '@/context/settings-context/actions'
import { Plan } from '@/context/settings-context/types'

interface IPlanUpdateProps {
  onReturn: () => void
}

function getBasePlanName(planName?: string): string | undefined {
  if (!planName) return undefined
  const lowerName = planName.toLowerCase()
  if (lowerName.includes('basic')) return 'starter'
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

  const { settingsState } = useSettings()
  const {
    selectedSubscriptionPlan,
    userPlan,
    isMonthlyPayment,
    planUpdate,
    plans,
    user
  } = settingsState

  const { toast } = useToast()
  const {
    selectSubscriptionPlan,
    selectAnnualPayment,
    selectMonthlyPayment,
    updatePlanAction
  } = useSettingsActions()

  const basePlanName = getBasePlanName(selectedSubscriptionPlan?.name)
  const planName = selectedSubscriptionPlan?.name
    ?.replace(/(yearly|monthly)/gi, '')
    .trim()

  const togglePaymentFrequency = () => {
    if (!basePlanName || !plans) return
    const newPaymentPeriod = isMonthlyPayment ? 'yearly' : 'monthly'
    const normalizedBasePlanName = basePlanName === 'starter' ? 'basic' : basePlanName

    const newSelectedPlan = findPlan(plans.data, normalizedBasePlanName , newPaymentPeriod)

    if (newSelectedPlan) {
      selectSubscriptionPlan(newSelectedPlan)
    }

    if (isMonthlyPayment) {
      selectAnnualPayment()
    } else {
      selectMonthlyPayment()
    }
  }

  const handleUpdatePlan = async () => {
    const period = isMonthlyPayment ? 'monthly' : 'yearly'
    const finalBasePlanName = basePlanName === 'basic' ? 'starter' : basePlanName
    const selectedPlanType = basePlanName
      ? `${finalBasePlanName}_${period}`
      : 'starter_monthly'

    const result = await updatePlanAction(
      user.data.userId,
      selectedPlanType,
      period
    )

    if (result.success) {
      toast({
        description: result.message,
        duration: 5000
      })
      onReturn()
    } else {
      toast({
        variant: 'destructive',
        description: result.error || 'An error occurred during plan update',
        duration: 5000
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
                  : selectedSubscriptionPlan?.annualCost
                    ? (selectedSubscriptionPlan.annualCost / 12).toFixed(2)
                    : '0.00'}
                /{isMonthlyPayment ? 'Monthly' : 'Monthly'}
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
                  : selectedSubscriptionPlan?.annualCost
                    ? (selectedSubscriptionPlan.annualCost / 12).toFixed(2)
                    : '0.00'}
              </p>
              <p className='text-sm'>/{isMonthlyPayment ? 'month' : 'month'}</p>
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
