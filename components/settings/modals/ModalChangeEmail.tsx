import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { useChangeEmailForm } from '@/hooks/forms/useChangeEmailForm'
import { useToast } from '@/hooks/use-toast'
// import { useToast } from '@/hooks/use-toast'
import { Eye, Mail } from 'lucide-react'

interface IModalChangeEmail {
  onClose: () => void
}

const inputFields = [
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
      variant: 'default',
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

  const { register, handleSubmit, onSubmit, errors, isLoading } =
    useChangeEmailForm(onSuccess, onError)

  return (
    <Modal onClose={onClose} title='Change Email'>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='flex flex-col gap-6'>
          {inputFields.map(({ placeholder, label, id, name, type, icon }) => (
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
            disabled={Object.keys(errors).length > 0 || isLoading}
          >
            Confirm
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default ModalChangeEmail
