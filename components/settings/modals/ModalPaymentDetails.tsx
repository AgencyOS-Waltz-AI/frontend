'use client'

import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import FormSelect from '@/components/ui/Forms/FormSelect'
import FormError from '@/components/ui/Forms/FormError'
import { usePaymentDetailsForm } from '@/hooks/forms/usePaymentDetailsForm'
import { useToast } from '@/hooks/use-toast'
import { countriesList } from '@/utils/constants'
import { Mail } from 'lucide-react'
import {
  useStripe,
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement
} from '@stripe/react-stripe-js'
import { getUserPlan, updatePaymentDetails } from '@/lib/services'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { userPlanDataInitialState } from '@/context/settings-context/types'
import { Control, FieldValues } from 'react-hook-form'
import {
  StripeCardCvcElementChangeEvent,
  StripeCardExpiryElementChangeEvent,
  StripeCardNumberElementChangeEvent
} from '@stripe/stripe-js'

interface ModalPaymentDetailsProps {
  onClose: () => void
}

const ModalPaymentDetails = ({ onClose }: ModalPaymentDetailsProps) => {
  const { register, onSubmit, errors, control, setValue } =
    usePaymentDetailsForm()

  const stripe = useStripe()
  const elements = useElements()
  const { toast } = useToast()
  const { settingsState, settingsDispatch } = useSettings()

  const { userPlan, user } = settingsState
  const { updateUserPlan } = userPlan

  const handleCardNumberChange = (
    event: StripeCardNumberElementChangeEvent
  ) => {
    if (event.error || !event.complete) {
      setValue('cardNumberComplete', false)
    } else {
      setValue('cardNumberComplete', true, { shouldValidate: true })
    }
  }

  const handleCardExpiryChange = (
    event: StripeCardExpiryElementChangeEvent
  ) => {
    if (event.error || !event.complete) {
      setValue('cardExpiryComplete', false)
    } else {
      setValue('cardExpiryComplete', true, { shouldValidate: true })
    }
  }

  const handleCardCvvChange = (event: StripeCardCvcElementChangeEvent) => {
    if (event.error || !event.complete) {
      setValue('cardCvcComplete', false)
    } else {
      setValue('cardCvcComplete', true, { shouldValidate: true })
    }
  }

  const handleSubmit = onSubmit(async data => {
    if (!stripe || !elements) {
      toast({
        variant: 'destructive',
        description: 'Stripe has not been initialized. Please try again later.',
        duration: 5000
      })
      return
    }

    const cardElement = elements.getElement(CardNumberElement)
    if (!cardElement) {
      toast({
        variant: 'destructive',
        description: 'Could not retrieve card details.',
        duration: 5000
      })
      return
    }

    try {
      settingsDispatch({ type: 'UPDATE_USER_PLAN_START' })

      const result = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          email: data.email,
          name: data.cardholderName,
          address: { country: data.country }
        }
      })

      if (result.error) {
        settingsDispatch({
          type: 'UPDATE_USER_PLAN_ERROR',
          error: result.error.message || 'Error saving card details'
        })
        toast({
          variant: 'destructive',
          description: result.error.message || 'Error saving card details',
          duration: 5000
        })
        return
      }

      const paymentMethod = result.paymentMethod
      const response = await updatePaymentDetails(
        user.data.userId,
        paymentMethod.id
      )
      const userPlanResponse = await getUserPlan(user.data.userId)

      if (response && userPlanResponse) {
        if ('has_subscription' in userPlanResponse.data) {
          settingsDispatch({
            type: 'UPDATE_USER_PLAN_SUCCESS',
            payload: userPlanDataInitialState
          })
        } else {
          settingsDispatch({
            type: 'UPDATE_USER_PLAN_SUCCESS',
            payload: {
              plan: userPlanResponse.data.plan,
              price: userPlanResponse.data.price,
              billingFrequency: userPlanResponse.data.billing_frequency,
              nextCharge: userPlanResponse.data.next_charge,
              paymentMethod: {
                brand: userPlanResponse.data.payment_method.brand,
                last4: userPlanResponse.data.payment_method.last4,
                expMonth: userPlanResponse.data.payment_method.exp_month,
                expYear: userPlanResponse.data.payment_method.exp_year
              },
              status: userPlanResponse.data.status,
              autoRenews: userPlanResponse.data.auto_renews,
              cancelAt: userPlanResponse.data.cancel_at,
              hasSubscription: true
            }
          })
        }
        toast({
          variant: 'default',
          description: 'Payment details saved successfully',
          duration: 5000
        })
      }

      onClose()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      settingsDispatch({
        type: 'UPDATE_USER_PLAN_ERROR',
        error: error.message || 'Error processing payment on server'
      })
      toast({
        variant: 'destructive',
        description: error.message || 'Error processing payment on server',
        duration: 5000
      })
    }
  })

  const countryOptions = Object.entries(countriesList).map(([code, name]) => ({
    value: code,
    text: name
  }))

  return (
    <Modal onClose={onClose} title='Enter Payment Details'>
      <form onSubmit={handleSubmit}>
        <FormInput
          placeholder='johndoe@gmail.com'
          label='Email'
          type='email'
          {...register('email')}
          id='modalPaymentDetails-email-input'
          variant='plain'
          className='w-full'
          icon={Mail}
          iconClassName='absolute top-[35px] right-4 text-neutral-500'
          labelClassName='font-normal text-gray-900 mb-1'
          error={errors.email?.message}
          disabled={updateUserPlan.isFetching}
        />

        <div className='mt-4'>
          <label className='mb-1 block text-sm font-normal text-gray-900'>
            Card Number
          </label>
          <div className='w-full rounded-tl-lg rounded-tr-lg border border-b-0 border-gray-200 bg-transparent px-4 py-3 text-sm font-medium outline-none placeholder:text-neutral-500 focus:border-ui-black placeholder:disabled:text-neutral-400'>
            <CardNumberElement
              onChange={handleCardNumberChange}
              options={{
                style: {
                  base: {
                    fontSize: '14px',
                    color: '#424770',
                    '::placeholder': { color: 'rgb(115 115 115)' }
                  }
                },
                disabled: updateUserPlan.isFetching
              }}
            />
          </div>
        </div>

        <div className='flex'>
          <div className='flex-1'>
            <div className='w-full rounded-bl-lg border border-gray-200 bg-transparent px-4 py-3 text-sm font-medium outline-none placeholder:text-neutral-500 focus:border-ui-black placeholder:disabled:text-neutral-400'>
              <CardExpiryElement
                onChange={handleCardExpiryChange}
                options={{
                  style: {
                    base: {
                      fontSize: '14px',
                      color: '#424770',
                      '::placeholder': { color: 'rgb(115 115 115)' }
                    }
                  },
                  disabled: updateUserPlan.isFetching
                }}
              />
            </div>
          </div>

          <div className='flex-1'>
            <div className='w-full rounded-br-lg border border-l-0 border-gray-200 bg-transparent px-4 py-3 text-sm font-medium outline-none placeholder:text-neutral-500 focus:border-ui-black placeholder:disabled:text-neutral-400'>
              <CardCvcElement
                onChange={handleCardCvvChange}
                options={{
                  style: {
                    base: {
                      fontSize: '14px',
                      color: '#424770',
                      '::placeholder': { color: 'rgb(115 115 115)' }
                    }
                  },
                  disabled: updateUserPlan.isFetching
                }}
              />
            </div>
          </div>
        </div>
        {errors.cardNumberComplete && (
          <FormError
            wrapperClassName='mt-2'
            text={errors.cardNumberComplete.message}
          />
        )}
        {errors.cardExpiryComplete && (
          <FormError
            wrapperClassName='mt-2'
            text={errors.cardExpiryComplete.message}
          />
        )}
        {errors.cardCvcComplete && (
          <FormError
            wrapperClassName='mt-2'
            text={errors.cardCvcComplete.message}
          />
        )}
        <FormInput
          placeholder='Cardholder Name'
          label='Cardholder Name'
          type='text'
          {...register('cardholderName')}
          id='modalPaymentDetails-cardholderName-input'
          variant='plain'
          className='w-full'
          wrapperClassName='mt-4'
          labelClassName='font-normal text-gray-900 mb-1'
          error={errors.cardholderName?.message}
          disabled={updateUserPlan.isFetching}
        />

        <FormSelect
          id='modalPaymentDetails-country-select'
          label='Country / Region'
          options={countryOptions}
          control={control as unknown as Control<FieldValues>}
          wrapperClassName='mt-4'
          dropdownClassName='max-h-[300px] overflow-y-auto'
          labelClassName='font-normal text-gray-900 mb-1'
          className='rounded-lg border border-gray-200 bg-transparent px-4 py-3 text-sm font-medium outline-none focus:border-ui-black'
          placeholder='Select a country'
          {...register('country')}
          error={errors.country?.message}
          disabled={updateUserPlan.isFetching}
        />

        <div className='mt-10 flex justify-end'>
          <Button
            variant='plainBlue'
            className='w-full max-w-[130px]'
            size='plain'
            type='submit'
            disabled={updateUserPlan.isFetching}
          >
            {updateUserPlan.isFetching ? 'Saving...' : 'Save card'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default ModalPaymentDetails
