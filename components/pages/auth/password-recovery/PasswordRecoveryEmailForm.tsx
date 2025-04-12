'use client'

import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { usePasswordRecoveryEmailForm } from '@/hooks/forms/usePasswordRecoveryForm'
import { Mail } from 'lucide-react'
// import { toast } from '@/hooks/use-toast'
import { FieldValues } from 'react-hook-form'
import { SubmitHandler } from 'react-hook-form'


interface IPasswordRecoveryEmailFormProps {
  handleGoToOTP: () => void
}

// interface FormValues {
//   email: string;
// }


const PasswordRecoveryEmailForm = ({
  handleGoToOTP
}: IPasswordRecoveryEmailFormProps) => {
  const {
    register,
    errors,
     onSubmit,
    handleSubmit,
    isLoading,
    successMessage
  } = usePasswordRecoveryEmailForm()

  const handleFormSubmit = async (data:  { email: string }) => {
   const response =  await onSubmit(data); // Call the onSubmit logic
   // console.log( response)
    // toast({
    //   description: 'Email has been sent for password reset.',
    //   duration: 3000,
    // });
    handleGoToOTP(); // Move to OTP input step
  };
  

  return (
    <form onSubmit={handleSubmit(handleFormSubmit  as SubmitHandler<FieldValues> )} className='mt-12'>
      <FormInput
        type='email'
        variant='primary'
        placeholder='Enter your email'
        label='Emai Address'
        id='passwordRecovery-form-email'
        labelClassName='text-ui-black'
        icon={Mail}
        {...register('email')}
        error={errors.email?.message}
        disabled={isLoading}
      />
      {successMessage && (
        <p className="mt-1 text-sm text-green-500">
          {successMessage}
        </p>
      )}
      <Button
        type='submit'
        variant='primary'
        size='primary'
        className='mt-7 w-full'
        disabled={isLoading}
      >
        Submit
      </Button>
    </form>
  )
}

export default PasswordRecoveryEmailForm
