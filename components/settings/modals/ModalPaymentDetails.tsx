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
import { useSettings } from '@/context/settings-context/SettingsContext'
import { Control, FieldValues } from 'react-hook-form'
import {
  StripeCardCvcElementChangeEvent,
  StripeCardExpiryElementChangeEvent,
  StripeCardNumberElementChangeEvent
} from '@stripe/stripe-js'
import { useSettingsActions } from '@/context/settings-context/actions'

interface ModalPaymentDetailsProps {
  onClose: () => void
}

const ModalPaymentDetails = ({ onClose }: ModalPaymentDetailsProps) => {
  const { register, onSubmit, errors, control, setValue } =
    usePaymentDetailsForm()

  const stripe = useStripe()
  const elements = useElements()
  const { toast } = useToast()
  const { settingsState } = useSettings()
  const { setPaymentMethod } = useSettingsActions()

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
    try {
      const successMessage = await setPaymentMethod({
        stripe,
        elements,
        data,
        userId: user.data.userId,
        onClose
      })
      toast({
        variant: 'default',
        description: successMessage,
        duration: 5000
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast({
        variant: 'destructive',
        description: error.message || 'Error processing payment',
        duration: 5000
      })
    }
  })

  const countryOptions = Object.entries(countriesList).map(([code, name]) => ({
    value: code,
    text: name
  }))

  return (
    <Modal
      onClose={onClose}
      title='Enter Payment Details'
      hideHeaderMargin={true}
      headerClassName='mb-6 text-[20px] font-semibold font-normal'
    >
      <form onSubmit={handleSubmit}>
        <FormInput
          placeholder='example@example.com'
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

        <div className='mb-4 mt-4'>
          <h3 className='text-sm font-medium text-gray-900'>
            Save Card information
          </h3>
        </div>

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
          label='Country or region'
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

        <div className='mt-10 flex justify-end gap-4'>
          <Button
            onClick={onClose}
            variant='plainOrangeOutlined'
            className='w-full max-w-[110px]'
            size='plain'
            disabled={updateUserPlan.isFetching}
          >
            Cancel
          </Button>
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
