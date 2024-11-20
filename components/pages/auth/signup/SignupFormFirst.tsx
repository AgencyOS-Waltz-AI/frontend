import { EyeOff, Mail } from 'lucide-react'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { FieldValues } from 'react-hook-form'
import FormCheckbox from '@/components/ui/Forms/FormCheckbox'
import { useSignupFormFirstStep } from '@/hooks/forms/useSignupForm'

interface ISignupFormFirstProps {
  moveToSecondStep: (data: FieldValues) => void
}

export default function SignupFormFirst({
  moveToSecondStep
}: ISignupFormFirstProps) {
  const { isLoading, register, errors, checkEmailExistence, onSubmit } =
    useSignupFormFirstStep()

  const handleCheckEmail = async (data: FieldValues) => {
    const { success } = await checkEmailExistence(data.email)

    if (success) {
      moveToSecondStep(data)
    }
  }

  return (
    <form onSubmit={onSubmit(handleCheckEmail)}>
      <FormInput
        type='email'
        variant='black'
        placeholder='Email'
        label='EMAIL ADDRESS'
        id='signup-form-email'
        labelClassName='text-ui-black'
        icon={Mail}
        {...register('email')}
        error={errors.email?.message}
        disabled={isLoading}
      />
      <FormInput
        type='password'
        variant='black'
        placeholder='Password'
        label='PASSWORD'
        wrapperClassName='mt-6'
        id='signup-form-password'
        labelClassName='text-ui-black'
        icon={EyeOff}
        {...register('password')}
        error={errors.password?.message}
        disabled={isLoading}
      />
      <p className='mb-5 mt-3 text-sm'>
        Password must contain at least 8 characters, including a number and a
        special character
      </p>
      <FormCheckbox
        id={'signup-form-terms'}
        text={'I agree to Waltz-AI Terms and conditions and Privacy Notice'}
        {...register('agreeToTerms')}
        error={errors.agreeToTerms?.message}
        labelClassName='text-sm tracking-tighter ml-3'
        disabled={isLoading}
      />
      <Button
        variant='black'
        size='black'
        className='mt-7 w-full'
        type='submit'
        disabled={isLoading}
      >
        Continue
      </Button>
    </form>
  )
}
