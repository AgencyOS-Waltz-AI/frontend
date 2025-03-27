import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import FormError from '@/components/ui/Forms/FormError'
import FormInput from '@/components/ui/Forms/FormInput'
import FormSelect from '@/components/ui/Forms/FormSelect'
import FormTextArea from '@/components/ui/Forms/FormTextArea'
import Label from '@/components/ui/Label'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useContactUsForm } from '@/hooks/forms/useContactUsForm'
import { useToast } from '@/hooks/use-toast'
import { countriesList, employeesOptions } from '@/utils/constants'
import { Mail } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Control, Controller, FieldValues } from 'react-hook-form'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

interface IModalContactUs {
  planName: string
  onClose: () => void
}

const ModalContactUs = ({ planName, onClose }: IModalContactUs) => { //NEXT_PUBLIC_MATOMO_API_URL./settings/contact-us-form - is an API, no change to switch to ez.tc neede on the FE
  const { toast } = useToast()

  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const { settingsState } = useSettings()
  const { userId } = settingsState.user.data

  const onSuccess = () => {
    toast({
      variant: 'default',
      description: 'Thank you! We will get back to you soon.',
      duration: 5000
    })
    onClose()
  }

  const onError = (error: string) => {
    toast({
      variant: 'destructive',
      description: error || 'Something went wrong',
      duration: 5000
    })
  }

  const { register, handleSubmit, onSubmit, control, errors, isLoading } =
    useContactUsForm(userId, onSuccess, onError)

  const countryOptions = Object.entries(countriesList).map(([code, name]) => ({
    value: code,
    text: name
  }))

  useEffect(() => {
    const container = scrollContainerRef.current
    if (container) {
      if (container.scrollHeight > container.clientHeight) {
        container.style.paddingRight = '16px'
      } else {
        container.style.paddingRight = '0'
      }
    }
  }, [errors])

  return (
    <Modal onClose={onClose} title={`Contact us about Waltz AI ${planName}`}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div
          ref={scrollContainerRef}
          className='modal-scrollbar flex max-h-[70vh] flex-col gap-6 overflow-y-auto'
        >
          <FormInput
            // placeholder={'johndoe@waltz-ai.com'} ///Change to  wz.tc
            placeholder={'johndoe@wz.tc'}
            label={'Email'}
            icon={Mail}
            type={'email'}
            iconClassName='absolute top-[35px] right-4 text-neutral-500'
            {...register('email')}
            id={'modal-contactUs-email-input'}
            variant='plain'
            className='w-full'
            labelClassName='font-normal text-grey-900 mb-1'
            error={errors['email']?.message}
            disabled={isLoading}
          />
          <div className='flex items-start justify-between gap-4'>
            <FormInput
              placeholder={'Enter your name'}
              label={'First Name'}
              type={'text'}
              iconClassName='absolute top-[35px] right-4 text-neutral-500'
              {...register('firstName')}
              id={'modal-contactUs-firstName-input'}
              variant='plain'
              className='w-full'
              wrapperClassName='w-full'
              labelClassName='font-normal text-grey-900 mb-1'
              error={errors['firstName']?.message}
              disabled={isLoading}
            />
            <FormInput
              placeholder={'Enter your last name'}
              label={'Last Name'}
              type={'text'}
              iconClassName='absolute top-[35px] right-4 text-neutral-500'
              {...register('lastName')}
              id={'modal-contactUs-lastName-input'}
              variant='plain'
              className='w-full'
              wrapperClassName='w-full'
              labelClassName='font-normal text-grey-900 mb-1'
              error={errors['lastName']?.message}
              disabled={isLoading}
            />
          </div>
          <div>
            <Label
              text={'Phone Number'}
              className='text-grey-900 rounded-t-l mb-1 font-normal'
            />
            <Controller
              name='phoneNumber'
              control={control}
              render={({ field }) => (
                <PhoneInput
                  country={'us'}
                  value={field.value}
                  inputClass='!w-full !border-none !py-[22px]  !rounded-lg'
                  placeholder='000-00-00'
                  buttonClass='
                    !bg-transparent 
                    [&>div]:hover:bg-transparent
                    [&>div]:!bg-transparent 
                    !border-r !border-gray-200 !border-l-0 !border-t-0 !border-b-0
                  '
                  containerClass='w-full border border-gray-200 focus-within:border-black rounded-lg'
                  onChange={value => {
                    field.onChange(value)
                  }}
                />
              )}
            />

            {errors.phoneNumber?.message && (
              <FormError
                text={errors.phoneNumber.message}
                wrapperClassName='mt-2'
              />
            )}
          </div>
          <FormInput
            placeholder={'Company Name'}
            label={'Company Name'}
            type={'text'}
            iconClassName='absolute top-[35px] right-4 text-neutral-500'
            {...register('companyName')}
            id={'modal-contactUs-companyName-input'}
            variant='plain'
            className='w-full'
            labelClassName='font-normal text-grey-900 mb-1'
            error={errors['companyName']?.message}
            disabled={isLoading}
          />
          <FormSelect
            id='modal-contactUs-employees-select'
            options={employeesOptions}
            label='Number of employees'
            control={control as unknown as Control<FieldValues>}
            name='employees'
            error={errors['employees']?.message}
            labelClassName='text-ui-grey-900 font-normal'
            className='border-gray-200 focus:border-ui-black [&>span]:text-sm'
            placeholder='Select from list below'
            isMulti={false}
            selectionStyle='radio'
            dropdownClassName='max-h-[300px] overflow-y-auto'
            disabled={isLoading}
          />
          <FormSelect
            id='modal-contactUs-country-select'
            options={countryOptions}
            label='Contry or region'
            control={control as unknown as Control<FieldValues>}
            name='country'
            error={errors['country']?.message}
            labelClassName='text-ui-grey-900 font-normal'
            className='border-gray-200 focus:border-ui-black [&>span]:text-sm'
            placeholder='Select from list below'
            isMulti={false}
            selectionStyle='radio'
            dropdownClassName='h-[200px] overflow-y-auto'
            disabled={isLoading}
          />
          <FormInput
            placeholder={'Enter your role'}
            label={'Your Role in company'}
            type={'text'}
            iconClassName='absolute top-[35px] right-4 text-neutral-500'
            {...register('roleInCompany')}
            id={'modal-contactUs-roleInCompany-input'}
            variant='plain'
            className='w-full'
            labelClassName='font-normal text-grey-900 mb-1'
            error={errors['roleInCompany']?.message}
            disabled={isLoading}
          />
          <FormTextArea
            placeholder='Message'
            label='Your message'
            {...register('message')}
            id='modal-contactUs-message-textarea'
            variant='plain'
            className='h-[100px] resize-none'
            labelClassName='font-normal text-grey-900 mb-1 text-left'
            wrapperClassName='w-full'
            error={errors.message?.message}
            disabled={isLoading}
          />
        </div>

        <div className='mt-10 flex justify-end'>
          <Button
            type='submit'
            variant='plainBlue'
            className='w-full max-w-[155px]'
            size='plain'
            disabled={Object.keys(errors).length > 0 || isLoading}
          >
            {isLoading ? 'Sending...' : 'Contact Sales'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default ModalContactUs
