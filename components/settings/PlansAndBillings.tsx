'use client'

import Image from 'next/image'

import Button from '../ui/Button'
import FormWrapper from './FormWrapper'
import { Pen } from 'lucide-react'
import FormInput from '../ui/Forms/FormInput'
import { useState } from 'react'
import { useBillingInfoForm } from '@/hooks/forms/useBillingInfoForm'
import ModalPaymentDetails from './modals/ModalPaymentDetails'
import { TabValue } from './SettingsTabs'
import {
  // getBillingInfo,
  // getUserPlan,
  updateBillingInfo
} from '@/lib/services'
// import { useToast } from '@/hooks/use-toast'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useToast } from '@/hooks/use-toast'
import Invoices from './Invoices'

interface IPlansAndBillingsProps {
  handleTabChange: (tabValue: TabValue) => void
}

const PlansAndBillings = ({ handleTabChange }: IPlansAndBillingsProps) => {
  const { settingsState, settingsDispatch } = useSettings()
  const { toast } = useToast()

  const {
    isFetching: isUpdatingBillingInfo
    // error: billingInfoError
  } = settingsState.billingInfo.updateBillingInfo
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

  // const { isFetching: isUpdatingUserPlan, error: userPlanError } =
  //   settingsState.userPlan

  const { plan, price, nextCharge, paymentMethod } = settingsState.userPlan.data

  const [isEditingInfo, setIsEditingInfo] = useState(false)
  const [isEditingPaymentDetails, setIsEditingPaymentDetails] = useState(false)

  // const { toast } = useToast()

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
          settingsDispatch({ type: 'UPDATE_BILLING_INFO_START' })
          const response = await updateBillingInfo(
            settingsState.user.data.userId,
            newBillingInfo
          )
          if (response?.status === 'success') {
            settingsDispatch({
              type: 'UPDATE_BILLING_INFO_SUCCESS',
              payload: {
                firstName: data.firstName,
                lastName: data.lastName,
                zip: data.zip,
                country: data.country,
                streetAddress: data.streetAddress,
                streetAddress2: data.streetAddress2,
                state: data.state,
                city: data.city
              }
            })
            setIsEditingInfo(false)
          } else {
            settingsDispatch({
              type: 'UPDATE_BILLING_INFO_ERROR',
              error: 'Something went wrong'
            })
            toast({
              variant: 'destructive',
              description: 'Something went wrong',
              duration: 5000
            })
          }
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
          settingsDispatch({
            type: 'UPDATE_BILLING_INFO_ERROR',
            error: error
          })
          toast({
            variant: 'destructive',
            description: error || 'Something went wrong',
            duration: 5000
          })
        }
      })()
    } else {
      setIsEditingInfo(true)
    }
  }

  return (
    <div className='flex flex-col gap-6'>
      <FormWrapper title='Subscription Summary'>
        <div className='flex items-start justify-between gap-6'>
          <div className='w-full max-w-[530px]'>
            <h5 className='font-figtree mb-2 font-semibold'>My Plan</h5>
            <div className='[&>div:last-child]:border-b-0 [&>div]:border-b [&>div]:border-gray-200'>
              <div className='flex items-center gap-1 py-2 text-sm font-medium'>
                <p className='text-neutral-500'>Plan:</p>
                <p className='text-neutral-900'>{plan || '-'}</p>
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
              <div className='flex items-center justify-between py-2 text-sm font-medium'>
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
              </div>
            </div>
          </div>
        </div>
        <div className='mt-8 flex items-center justify-end gap-4'>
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
      <FormWrapper title='Billing Information'>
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
      </FormWrapper>
      <Invoices />

      {isEditingPaymentDetails && (
        <ModalPaymentDetails
          onClose={() => {
            setIsEditingPaymentDetails(false)
          }}
        />
      )}
    </div>
  )
}

export default PlansAndBillings
