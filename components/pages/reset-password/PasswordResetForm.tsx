'use client'

import { PasswordValidation } from '@/components/shared/PasswordValidation/PasswordValidation'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { usePasswordRecoveryForm } from '@/hooks/forms/usePasswordRecoveryForm'
import { Eye } from 'lucide-react'
import React, { useEffect } from 'react'


export const getQueryParam = (param: string) => {
  const queryParams = new URLSearchParams(window.location.hash.substring(1));
  return queryParams.get(param);
};

const PasswordResetForm = () => {
  const { register, errors, onSubmit, handleSubmit, isLoading, watch, setError, successMessage } = usePasswordRecoveryForm()
  const password = watch('newPassword')
  const confirmPassword = watch('confirmNewPassword')

  const isFormValid = password && confirmPassword && !errors.confirmPassword?.message;

  useEffect(() => {
    if (confirmPassword) {
      if (password !== confirmPassword) {
        setError('confirmNewPassword', {
          type: 'manual',
          message: "Passwords don't match"
        })
      } else {
        setError('confirmNewPassword', {
          type: 'manual',
          message: ''
        })
      }
    }
  }, [password, confirmPassword, setError])
  
      const validations = {
        minLength: password?.length >= 8,
        hasUpperAndLowerCase: /(?=.*[A-Z])(?=.*[a-z])/.test(password || ''),
        hasNumberAndSpecialChar: /^(?=.*\d)(?=.*[!@#$%^&*()_\-+={}|;:'",<.>/?]).+$/.test(password || ''),
        passwordsMatch: password === confirmPassword && password !== undefined && password !== ''
      }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='mt-12'>
      <FormInput
        type='password'
        variant='primary'
        placeholder='Enter your password'
        label='Enter password'
        id='passwordRecovery-form-newPassword'
        labelClassName='text-ui-black'
        icon={Eye}
        {...register('newPassword')}
        error={errors.newPassword?.message}
        disabled={isLoading}
      />
      <FormInput
        type='password'
        variant='primary'
        placeholder='Confirm your password'
        label='Confirm Password'
        id='passwordRecovery-form-confirmNewPassword'
        labelClassName='text-ui-black'
        wrapperClassName='mt-5'
        icon={Eye}
        {...register('confirmNewPassword')}
        error={errors.confirmNewPassword?.message}
        disabled={isLoading}
      />
      
      <PasswordValidation validations={validations} />

      <Button
        type='submit'
        variant='primary'
        size='primary'
        className='mt-10 w-full'
        disabled={isLoading || !isFormValid}
        >
        Reset
      </Button>
      {successMessage && (
        <p className='mt-4 text-center text-green-600'>
          {successMessage}
        </p>
      )}
    </form>
  )
}

export default PasswordResetForm
