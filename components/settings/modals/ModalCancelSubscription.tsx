import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import FormTextArea from '@/components/ui/Forms/FormTextArea'
import Title from '@/components/ui/Title'
import { useSettingsActions } from '@/context/settings-context/actions'
import { useCancelSubscriptionSuccessForm } from '@/hooks/forms/useCancelSubscriptionSuccessForm'
import { useToast } from '@/hooks/use-toast'
import { cancelSubscription } from '@/lib/services'
import { useRef, useState } from 'react'

interface IModalCancelSubscriptionProps {
  nextChargeDate: string
  userEmail: string
  userId: string
  onClose: () => void
}

const ModalCancelSubscription: React.FC<IModalCancelSubscriptionProps> = ({
  nextChargeDate,
  userEmail,
  userId,
  onClose
}: IModalCancelSubscriptionProps) => {
  const [isSuccess, setIsSuccess] = useState<boolean>(false)
  const [reasonSubscriptionId, setReasonSubscriptionId] = useState<string>('')
  const [isCancellingSubscription, setIsCancellingSubscription] =
    useState<boolean>(false)
  const lastNextChargeDate = useRef<string>(nextChargeDate)

  const { toast } = useToast()
  const { fetchUserNewPlan } = useSettingsActions()

  const errorCb = () => {
    toast({
      description: 'An error occurred while sending your details',
      variant: 'destructive',
      duration: 5000
    })
  }

  const successSb = () => {
    onClose()
    toast({
      description: 'Thank you for providing us more details',
      variant: 'default',
      duration: 5000
    })
  }

  const { register, errors, handleSubmit, onSubmit, isLoading } =
    useCancelSubscriptionSuccessForm(reasonSubscriptionId, successSb, errorCb)

  const handleCancelSubscription = async () => {
    try {
      setIsCancellingSubscription(true)
      const cancelSubscriptionResponse = await cancelSubscription(userId)
      await fetchUserNewPlan(userId)
      if (cancelSubscriptionResponse?.subscription_id) {
        setReasonSubscriptionId(cancelSubscriptionResponse.subscription_id)
      }
      setIsSuccess(true)
      setIsCancellingSubscription(false)
      toast({
        description: 'Your subscription has been cancelled',
        variant: 'default',
        duration: 5000
      })
    } catch (error) {
      // console.log('Error canceling subscription:', error)
      toast({
        description: 'An error occurred while canceling your subscription',
        variant: 'destructive',
        duration: 5000
      })
    }
  }

  const renderCancelContent = () => (
    <>
      <Title
        tag='h3'
        className='font-figtree mb-2 !text-lg !font-semibold'
        text='Manage your Subscription'
      />
      <p className='text-sm text-neutral-700'>
        Whatever you choose, the changes will go into effect on{' '}
        <span className='font-semibold'>{lastNextChargeDate.current}</span>.
        You&apos;ll still be able to edit and create your landings with Wattz
        until that date.
      </p>
      <div className='my-6 rounded-md bg-[#EAF0FF] px-8 py-3 text-ui-plainBlue'>
        Subscription ends: {lastNextChargeDate.current}
      </div>
      <p className='text-sm text-neutral-700'>
        Unsubscribing means you&apos;ll loose access to your personalized
        recommendations. We&apos;ll miss you, and you can always come back and
        renew your subscription
      </p>
      <Button
        variant='plainBlue'
        onClick={handleCancelSubscription}
        size='plain'
        className='mt-10'
        disabled={isCancellingSubscription}
      >
        {isCancellingSubscription ? 'Cancelling...' : 'Cancel Subscription'}
      </Button>
    </>
  )

  const renderSuccessContent = () => (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Title
        tag='h3'
        className='font-figtree mb-2 !text-lg !font-semibold'
        text='We have cancelled your subscription'
      />
      <p className='text-sm text-neutral-700'>
        We will send a confirmation to{' '}
        <span className='font-semibold'>{userEmail}</span>. You can use Waltz
        platform until{' '}
        <span className='font-semibold'>{lastNextChargeDate.current}</span>.
      </p>
      <p className='mt-6 text-sm text-neutral-700'>
        We are constantly improving our servise, so we really appreciate your
        comments. Why did you yo cancel your subscription to our service?
      </p>
      <FormTextArea
        placeholder='Describe the reason here'
        label='Reason of Cancelation'
        {...register('reasonOfCancelation')}
        id='settings-zip-input'
        variant='plain'
        className='h-[90px] resize-none'
        labelClassName='font-normal text-grey-900 mb-1 text-left'
        wrapperClassName='w-full mt-10'
        error={errors.reasonOfCancelation?.message}
        disabled={isLoading}
      />
      <Button
        className='mt-[52px]'
        variant='plainBlue'
        size='plain'
        type='submit'
        disabled={isLoading}
      >
        {isLoading ? 'Submitting...' : 'Submit'}
      </Button>
    </form>
  )

  return (
    <Modal headerClassName='mb-0' onClose={onClose}>
      <div className='flex max-w-[600px] flex-col items-center justify-center p-2 text-center'>
        {!isSuccess ? renderCancelContent() : renderSuccessContent()}
      </div>
    </Modal>
  )
}

export default ModalCancelSubscription
