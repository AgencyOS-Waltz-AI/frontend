'use client'

import Image from 'next/image'
import Button from '../ui/Button'
import FormWrapper from './FormWrapper'
import { Pen, X, ChevronUp, ChevronDown } from 'lucide-react'
import FormInput from '../ui/Forms/FormInput'
import { useEffect, useState } from 'react'
import { useBillingInfoForm } from '@/hooks/forms/useBillingInfoForm'
import ModalPaymentDetails from './modals/ModalPaymentDetails'
import { TabValue } from './SettingsTabs'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useToast } from '@/hooks/use-toast'
import Invoices from './Invoices'
import ModalCancelSubscription from './modals/ModalCancelSubscription'
import { useSettingsActions } from '@/context/settings-context/actions'
import { CreditsAutoCharge } from '../billing/credit-auto-charge'

interface IPlansAndBillingsProps {
  handleTabChange: (tabValue: TabValue) => void
}

const PlansAndBillings = ({ handleTabChange }: IPlansAndBillingsProps) => {
  const { settingsState } = useSettings()
  const { toast } = useToast()
  const { updateBillingInfoAction, renewSubscriptionAction } =
    useSettingsActions()

  const { isFetching: isUpdatingBillingInfo } =
    settingsState.billingInfo.updateBillingInfo
  const {
    firstName,
    lastName,
    zip,
    country,
    streetAddress,
    streetAddress2,
    state,
    city
  } = settingsState.billingInfo.data

  const { plan, price, nextCharge, paymentMethod, cancelAt, autoRenews } =
    settingsState.userPlan.data
  const { email: userEmail, userId } = settingsState.user.data

  const [isEditingInfo, setIsEditingInfo] = useState(false)
  const [isEditingPaymentDetails, setIsEditingPaymentDetails] = useState(false)
  const [isCancelingSubscription, setIsCancelingSubscription] = useState(false)
  const [
    isRenewSubscriptionReminderVisible,
    setIsRenewSubscriptionReminderVisible
  ] = useState(!autoRenews && !!cancelAt && !nextCharge)
  const [isRenewingSubscription, setIsRenewingSubscription] = useState(false)
  const [isBillingInfoCollapsed, setIsBillingInfoCollapsed] = useState(false)

  const { register, errors, onSubmit } = useBillingInfoForm({
    firstName: firstName,
    lastName: lastName,
    zip: zip,
    country: country,
    streetAddress: streetAddress,
    streetAddress2: streetAddress2,
    state: state,
    city: city
  })

  const handleUpdatePlan = () => {
    handleTabChange('upgrade_plan')
  }

  const handleCancelSubscription = () => {
    setIsCancelingSubscription(!isCancelingSubscription)
  }

  const handleEditInfo = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isEditingInfo) {
      onSubmit(async data => {
        const newBillingInfo = {
          first_name: data.firstName,
          last_name: data.lastName,
          zip_code: data.zip,
          country: data.country,
          street_address: data.streetAddress,
          street_address_2: data.streetAddress2 || '',
          state: data.state,
          city: data.city
        }
        try {
          const result = await updateBillingInfoAction(userId, newBillingInfo)
          if (result.success) {
            setIsEditingInfo(false)
          } else {
            toast({
              variant: 'destructive',
              description: result.error || 'Something went wrong',
              duration: 5000
            })
          }
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
          toast({
            variant: 'destructive',
            description: error.message || 'Something went wrong',
            duration: 5000
          })
        }
      })()
    } else {
      setIsEditingInfo(true)
    }
  }

  const hideReminder = () => {
    setIsRenewSubscriptionReminderVisible(false)
  }

  const handleRenewSubscription = async () => {
    try {
      setIsRenewingSubscription(true)
      const result = await renewSubscriptionAction(userId)

      if (result.success) {
        setIsRenewSubscriptionReminderVisible(false)
        toast({
          description: 'Your subscription has been renewed successfully',
          duration: 5000
        })
      } else {
        toast({
          variant: 'destructive',
          description: result.error || 'Failed to renew subscription',
          duration: 5000
        })
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        description: String(error) || 'Something went wrong',
        duration: 5000
      })
    } finally {
      setIsRenewingSubscription(false)
    }
  }

  const renderRenewSubscriptionReminder = () => (
    <div className='flex items-center justify-between rounded-md bg-[#EAF0FF] px-6 py-3'>
      <div className='flex items-center gap-1 text-base'>
        <Image src={`/images/infoIcon.svg`} alt='Info' width={20} height={20} />
        <p className='font-medium text-neutral-700'>
          At your request, your subscription will be cancelled on {cancelAt}.
        </p>
        <button
          onClick={handleRenewSubscription}
          className='font-medium text-ui-plainBlue'
          disabled={isRenewingSubscription}
        >
          {isRenewingSubscription ? 'Renewing...' : 'Renew subscription'}
        </button>
      </div>
      <button onClick={hideReminder}>
        <X size={20} className='text-neutral-500' />
      </button>
    </div>
  )

  const renderSubscriptionButton = () =>
    !autoRenews && !!cancelAt && !nextCharge ? (
      <Button
        variant={'plainBlueOpposite'}
        size='plain'
        onClick={handleRenewSubscription}
        className='w-full max-w-[200px]'
        disabled={isRenewingSubscription}
      >
        {isRenewingSubscription ? 'Renewing...' : 'Renew Subscription'}
      </Button>
    ) : (
      <Button
        variant={'danger'}
        size='plain'
        onClick={handleCancelSubscription}
        className='w-full max-w-[200px]'
      >
        Cancel Subscription
      </Button>
    )

  const isReminderVisible =
    !autoRenews &&
    !!cancelAt &&
    !nextCharge &&
    isRenewSubscriptionReminderVisible

  useEffect(() => {
    if (!autoRenews && !!cancelAt && !nextCharge) {
      setIsRenewSubscriptionReminderVisible(true)
    }
  }, [autoRenews, cancelAt, nextCharge])

  return (
    <div className='flex flex-col gap-6'>
      {isReminderVisible && renderRenewSubscriptionReminder()}
      <FormWrapper title='Subscription Summary'>
        <div className='flex items-start justify-between gap-6'>
          <div className='w-full max-w-[530px]'>
            <h5 className='font-figtree mb-2 font-semibold'>My Plan</h5>
            <div className='[&>div:last-child]:border-b-0 [&>div]:border-b [&>div]:border-gray-200'>
              <div className='flex items-center gap-1 py-2 text-sm font-medium'>
                <p className='text-neutral-500'>Plan:</p>
                <p className='text-neutral-900'>
                  {price == 9.99 ? 'Business Trial' : plan || '-'}
                </p>
              </div>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-1 py-2 text-sm font-medium'>
                  <p className='text-neutral-500'>Card Details:</p>
                  <div className='flex items-center gap-1'>
                    {(paymentMethod?.brand === 'visa' ||
                      paymentMethod?.brand === 'mastercard') && (
                      <Image
                        src={`/images/${paymentMethod?.brand}Icon.svg`}
                        alt='credit card'
                        width={25}
                        height={20}
                      />
                    )}
                    <p className='text-neutral-900'>
                      {paymentMethod?.last4 &&
                      paymentMethod?.expMonth &&
                      paymentMethod?.expYear
                        ? `ending in ${paymentMethod?.last4} - ${paymentMethod?.expMonth.toString().padStart(2, '0')}/${paymentMethod?.expYear.toString().slice(2)}`
                        : '-'}
                    </p>
                  </div>
                </div>
                {plan && (
                  <button
                    onClick={() => setIsEditingPaymentDetails(true)}
                    className='flex items-center gap-1 text-ui-plainBlue'
                  >
                    <Pen size={16} />
                    <p className='font-mediumlue'>Edit</p>
                  </button>
                )}
              </div>
              <div className='flex items-center gap-1 py-2 text-sm font-medium'>
                <p className='text-neutral-500'>Next Charge:</p>
                <p className='text-neutral-900'>{nextCharge || '-'}</p>
              </div>
              <div className='flex items-center gap-1 py-2 text-sm font-medium'>
                <p className='text-neutral-500'>Price:</p>
                <p className='text-neutral-900'>{price ? `$${price}` : '-'}</p>
              </div>
            </div>
          </div>
          <div className='w-full max-w-[530px]'>
            <h5 className='font-figtree mb-2 font-semibold'>My Usage</h5>
            <div className='[&>div:last-child]:border-b-0 [&>div]:border-b [&>div]:border-gray-200'>
              <div className='flex items-center justify-between py-2 text-sm font-medium'>
                <p className='text-neutral-500'>Landing pages published:</p>
                <p className='text-neutral-900'>0/10</p>
              </div>
              <div className='flex items-center justify-between py-2 text-sm font-medium'>
                <p className='text-neutral-500'>Team members:</p>
                <p className='text-neutral-900'>0/10</p>
              </div>
              <div className='flex items-center justify-between py-2 text-sm font-medium'>
                <p className='text-neutral-500'>Workspaces:</p>
                <p className='text-neutral-900'>1/1</p>
              </div>
              <div className='flex items-center justify-between py-2 text-sm font-medium'>
                <p className='text-neutral-500'>Subdomains:</p>
                <p className='text-neutral-900'>0/2</p>
              </div>
              {/* <div className='flex items-center justify-between py-2 text-sm font-medium'>
                <p className='text-neutral-500'>Visitors per month:</p>
                <div className='flex items-center gap-2'>
                  <div className='relative h-2 w-[150px] rounded-full bg-gray-200'>
                    <div
                      className='absolute h-2 rounded-full bg-blue-500'
                      style={{ width: `${(11275 / 35000) * 100}%` }}
                    ></div>
                  </div>
                  <p className='text-neutral-900'>11275/35000</p>
                </div>
              </div> */}
            </div>
          </div>
        </div>
        <div className='mt-8 flex items-center justify-end gap-4'>
          {renderSubscriptionButton()}
          <Button
            variant={'plainBlue'}
            size='plain'
            onClick={handleUpdatePlan}
            className='w-full max-w-[145px]'
          >
            Update Plan
          </Button>
        </div>
      </FormWrapper>

      {/* Auto recharge credits */}
      {/* TODO: Integrate with backend */}
      <CreditsAutoCharge />
      {/* TODO: Integrate with backend */}

      <div className="border rounded-lg overflow-hidden">
        <div className="p-4 bg-white flex items-center justify-between cursor-pointer" onClick={() => setIsBillingInfoCollapsed(v => !v)}>
          <h3 className="text-lg font-medium">Billing Information</h3>
          {isBillingInfoCollapsed ? <ChevronDown className="h-5 w-5" /> : <ChevronUp className="h-5 w-5" />}
        </div>
        {!isBillingInfoCollapsed && (
          <div className="p-4 border-t">
            <form onSubmit={handleEditInfo}>
              <div className='flex items-start justify-between gap-6'>
                <div className='flex w-full max-w-[530px] flex-col gap-4'>
                  <FormInput
                    type={'text'}
                    placeholder='John'
                    label='First Name'
                    {...register('firstName')}
                    id='settings-firstName-input'
                    variant='plain'
                    labelClassName='font-normal text-grey-900 mb-1'
                    error={errors.firstName?.message}
                    disabled={!isEditingInfo || isUpdatingBillingInfo}
                  />
                  <div className='flex items-start justify-between gap-6'>
                    <FormInput
                      type={'text'}
                      placeholder='T5T 2P7'
                      label='ZIP'
                      {...register('zip')}
                      id='settings-zip-input'
                      variant='plain'
                      labelClassName='font-normal text-grey-900 mb-1'
                      wrapperClassName='w-full'
                      error={errors.zip?.message}
                      disabled={!isEditingInfo || isUpdatingBillingInfo}
                    />
                    <FormInput
                      type={'text'}
                      placeholder='Canada'
                      label='Country'
                      {...register('country')}
                      id='settings-country-input'
                      variant='plain'
                      labelClassName='font-normal text-grey-900 mb-1'
                      wrapperClassName='w-full'
                      error={errors.country?.message}
                      disabled={!isEditingInfo || isUpdatingBillingInfo}
                    />
                  </div>
                  <FormInput
                    type={'text'}
                    placeholder='1636 Altadore Ave SW'
                    label='Street Address'
                    {...register('streetAddress')}
                    id='settings-streetAddress-input'
                    variant='plain'
                    labelClassName='font-normal text-grey-900 mb-1'
                    error={errors.streetAddress?.message}
                    disabled={!isEditingInfo || isUpdatingBillingInfo}
                  />
                </div>
                <div className='flex w-full max-w-[530px] flex-col gap-4'>
                  <FormInput
                    type={'text'}
                    placeholder='Doe'
                    label='Last Name'
                    {...register('lastName')}
                    id='settings-lastName-input'
                    variant='plain'
                    labelClassName='font-normal text-grey-900 mb-1'
                    error={errors.lastName?.message}
                    disabled={!isEditingInfo || isUpdatingBillingInfo}
                  />
                  <div className='flex items-start justify-between gap-6'>
                    <FormInput
                      type={'text'}
                      placeholder='Alberta'
                      label='State'
                      {...register('state')}
                      id='settings-state-input'
                      variant='plain'
                      labelClassName='font-normal text-grey-900 mb-1'
                      wrapperClassName='w-full'
                      error={errors.state?.message}
                      disabled={!isEditingInfo || isUpdatingBillingInfo}
                    />
                    <FormInput
                      type={'text'}
                      placeholder='Edmonton'
                      label='City'
                      {...register('city')}
                      id='settings-city-input'
                      variant='plain'
                      labelClassName='font-normal text-grey-900 mb-1'
                      wrapperClassName='w-full'
                      error={errors.city?.message}
                      disabled={!isEditingInfo || isUpdatingBillingInfo}
                    />
                  </div>
                  <FormInput
                    type={'text'}
                    placeholder='Apt 123'
                    label='Street Address 2'
                    {...register('streetAddress2')}
                    id='settings-streetAddress2-input'
                    variant='plain'
                    labelClassName='font-normal text-grey-900 mb-1'
                    error={errors.streetAddress2?.message}
                    disabled={!isEditingInfo || isUpdatingBillingInfo}
                  />
                </div>
              </div>
              <div className='mt-8 flex items-center justify-end'>
                <Button
                  variant={isEditingInfo ? 'plainBlue' : 'plain'}
                  size='plain'
                  type='submit'
                  className='w-full max-w-[120px]'
                  disabled={isUpdatingBillingInfo}
                >
                  {isEditingInfo
                    ? isUpdatingBillingInfo
                      ? 'Saving...'
                      : 'Save'
                    : 'Edit'}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
      <Invoices />

      {isEditingPaymentDetails && (
        <ModalPaymentDetails
          onClose={() => {
            setIsEditingPaymentDetails(false)
          }}
        />
      )}
      {isCancelingSubscription && (
        <ModalCancelSubscription
          nextChargeDate={nextCharge}
          userId={userId}
          userEmail={userEmail}
          onClose={() => {
            setIsCancelingSubscription(false)
          }}
        />
      )}
    </div>
  )
}

export default PlansAndBillings
