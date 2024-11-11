'use client'

import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { useSigninForm } from '@/hooks/forms/useSigninForm'
import { EyeOff, Mail } from 'lucide-react'
import Link from 'next/link'
import OTPForm from '../OTPForm'
import { FieldValues } from 'react-hook-form'

interface ISigninFormProps {
  isOTPScreen: boolean
  handleGoToOTP: () => void
}

const SigninForm = ({ isOTPScreen, handleGoToOTP }: ISigninFormProps) => {
  const { register, onSubmit, handleSubmit, watch, errors, isLoading } =
    useSigninForm()

  const email = watch('email')

  if (isOTPScreen) return <OTPForm firstStepData={{ email }} type={'signup'} />

  return (
    <form
      onSubmit={handleSubmit((data: FieldValues) =>
        onSubmit(data, handleGoToOTP)
      )}
      className='mt-12'
    >
      <FormInput
        type='email'
        variant='black'
        placeholder='Email'
        label='EMAIL ADDRESS'
        id='signin-form-email'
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
        id='signin-form-password'
        labelClassName='text-ui-black'
        icon={EyeOff}
        {...register('password')}
        error={errors.password?.message}
        disabled={isLoading}
      />
      <Link
        href='/password-recovery'
        className='float-end mt-2 text-sm font-medium text-ui-black hover:text-ui-gray'
        type='button'
      >
        Forgot Password?
      </Link>
      <Button
        variant='black'
        size='black'
        className='mt-7 w-full'
        type='submit'
        disabled={isLoading}
      >
        Sign in
      </Button>
    </form>
  )
}

export default SigninForm
