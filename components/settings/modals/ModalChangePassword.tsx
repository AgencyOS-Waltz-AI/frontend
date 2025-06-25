import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { useChangePasswordForm } from '@/hooks/forms/useChangePasswordForm'
import { useToast } from '@/hooks/use-toast'
import { updatePassword } from '@/lib/auth-service'
import { Eye, SquareCheck } from 'lucide-react'
import { useState } from 'react'

interface IModalChangePassword {
  onClose: () => void
}

const CHECK_MESSAGES = [
  {
    key: 'isMinMaxLength',
    message: 'Must contain at least 8 characters'
  },
  {
    key: 'hasUppercase',
    message: 'One uppercase letter and lowercase letter'
  },
  {
    key: 'hasSpecialChar',
    message: 'Including a number and a special character'
  }
]

const inputFields = [
  {
    placeholder: 'Enter your password',
    label: 'Old password',
    id: 'settings-passwordModal-old-password-input',
    name: 'oldPassword'
  },
  {
    placeholder: 'Create your password',
    label: 'New password',
    id: 'settings-passwordModal-new-password1-input',
    name: 'newPassword1'
  },
  {
    placeholder: 'Confirm your password',
    label: 'Confirm new password',
    id: 'settings-passwordModal-new-password2-input',
    name: 'newPassword2'
  }
]

const ModalChangePassword = ({ onClose }: IModalChangePassword) => {
  const { register, onSubmit, passwordChecks, errors } = useChangePasswordForm()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = onSubmit(async data => {
    setIsLoading(true)
    try {
      const response = await updatePassword(data.oldPassword, data.newPassword2)

      toast({
        variant: 'success',
        description: 'Password has been changed successfully',
        duration: 5000
      })
      onClose()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setIsLoading(false)
      // onClose();

      toast({
        variant: 'destructive',
        description: error.message || 'Something went wrong',
        duration: 5000
      })
    } finally {
      setIsLoading(false)
    }
  })

  const allChecksPass =
    Object.values(passwordChecks.newPassword1).every(Boolean) &&
    !errors.oldPassword &&
    passwordChecks.arePasswordsMatching &&
    Object.keys(errors).length === 0

  const PasswordCheckItem = ({
    condition,
    message
  }: {
    condition: boolean
    message: string
  }) => (
    <div
      className={`flex items-center gap-1 ${condition ? 'text-green-500' : ''}`}
    >
      <SquareCheck width={16} height={16} />
      <p>{message}</p>
    </div>
  )

  return (
    <Modal onClose={onClose} title='Change Password'>
      <form onSubmit={handleSubmit}>
        <div className='flex flex-col gap-6'>
          {inputFields.map(({ placeholder, label, id, name }) => (
            <FormInput
              key={id}
              placeholder={placeholder}
              label={label}
              type='password'
              icon={Eye}
              iconClassName='absolute top-[35px] right-4 text-neutral-500 hover:text-neutral-700'
              {...register(name)}
              id={id}
              variant='plain'
              className='w-full'
              labelClassName='font-normal text-grey-900 mb-1'
              error={
                name === 'oldPassword'
                  ? errors.oldPassword?.message
                  : name === 'newPassword2'
                    ? errors.newPassword2?.message
                    : ''
              }
              disabled={isLoading}
            />
          ))}
        </div>

        <div className='mt-4 flex flex-col gap-1.5 text-xs'>
          {CHECK_MESSAGES.map(({ key, message }) => (
            <PasswordCheckItem
              key={key}
              condition={
                passwordChecks.newPassword1[
                  key as keyof typeof passwordChecks.newPassword1
                ]
              }
              message={message}
            />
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
            onClick={handleSubmit}
            variant='plainOrange'
            className='w-full max-w-[110px]'
            size='plain'
            disabled={!allChecksPass || isLoading}
          >
            Confirm
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default ModalChangePassword
