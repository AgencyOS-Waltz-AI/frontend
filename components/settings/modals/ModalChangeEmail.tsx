import { IconWarning } from '@/components/icons'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { ChangeEmailFormData, useChangeEmailForm } from '@/hooks/forms/useChangeEmailForm'
import { useToast } from '@/hooks/use-toast'
import useDebounce from '@/hooks/useDebounce'
import { checkEmailStatus } from '@/lib/auth-service'
// import { useToast } from '@/hooks/use-toast'
import { Eye, LucideIcon, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'

interface IModalChangeEmail {
  onClose: () => void
}

const inputFields: {
  placeholder: string
  label: string
  id: string
  name: keyof ChangeEmailFormData
  type: string
  icon: LucideIcon
}[]= [
  {
    placeholder: 'Enter your new email',
    label: 'New Email',
    id: 'settings-emailModal-new-email-input',
    name: 'newEmail',
    type: 'email',
    icon: Mail
  },
  {
    placeholder: 'Confirm your password',
    label: 'Confirm Password',
    id: 'settings-emailModal-current-passwort-input',
    name: 'currentPassword',
    type: 'password',
    icon: Eye
  }
]

const ModalChangeEmail = ({ onClose }: IModalChangeEmail) => {
  const { toast } = useToast()

  const onSuccess = () => {
    toast({
      variant: 'success',
      description: 'Confirmation email sent to your email address.',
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

  const { register, handleSubmit, onSubmit, watch, reset, errors, isLoading } =
    useChangeEmailForm(onSuccess, onError)

  const newEmail = watch('newEmail')
  const debouncedNewEmail = useDebounce(newEmail, 500)
  const [emailValidationStatus, setEmailValidationStatus] = useState<{
    isValid: boolean
    isChecking: boolean
    message?: string
  }>({
    isValid: false,
    isChecking: false
  })

  useEffect(() => {
    if (debouncedNewEmail) {
      checkEmailStatusHandler()
    }
  }, [debouncedNewEmail])

  const checkEmailStatusHandler = async () => {
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(debouncedNewEmail)){
      setEmailValidationStatus(prev => ({
        ...prev,
        isChecking: false,
        isValid: false,
        message: "Please enter a valid email"
      }))
      return
    }
    setEmailValidationStatus(prev => ({
      ...prev,
      isChecking: true
    }))
    const emailStatus = await checkEmailStatus(debouncedNewEmail)
    setEmailValidationStatus(prev => ({
      ...prev,
      isChecking: false,
      ...(emailStatus.success && {isValid: true}),
      ...(!emailStatus.success && {isValid: false}),
      ...(!emailStatus.success && {message: emailStatus?.message || "Something went wrong"})
    }))
  }

  return (
    <Modal onClose={onClose} title='Change Email'>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='flex flex-col gap-6'>
          {inputFields.map(({ placeholder, label, id, name, type, icon }) => (
            <>
              <FormInput
                key={id}
                placeholder={placeholder}
                label={label}
                icon={icon}
                type={type}
                iconClassName={`absolute top-[35px] right-4 text-neutral-500 ${type === 'password' ? 'hover:text-neutral-700' : ''}`}
                {...register(name)}
                id={id}
                variant='plain'
                className='w-full'
                labelClassName='font-normal text-grey-900 mb-1'
                error={errors[name]?.message}
                disabled={isLoading}
              />
              {debouncedNewEmail && type === "email" && (
                <div className='text-sm'>
                  {emailValidationStatus.isChecking ? (
                    <span className='text-blue-600'>
                      ⏳ Checking email availability...
                    </span>
                  ) : emailValidationStatus.isValid ? (
                    <span className='text-green-600'>✓ Email is available</span>
                  ) : emailValidationStatus.message ? (
                    <span className='flex items-center gap-1.5 text-xs font-semibold text-red-500'>
                      <IconWarning /> {emailValidationStatus.message}
                    </span>
                  ) : null}
                </div>
              )}
            </>
          ))}
        </div>

        <div className='mt-10 flex justify-end gap-4'>
          <Button
            onClick={onClose}
            variant='plainOrangeOutlined'
            className='w-full max-w-[110px]'
            size='plain'
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type='submit'
            variant='plainBlue'
            className='w-full max-w-[110px]'
            size='plain'
            disabled={Object.keys(errors).length > 0 || isLoading || !emailValidationStatus.isValid}
          >
            Confirm
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default ModalChangeEmail
