import { Eye, Mail } from 'lucide-react'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { FieldValues } from 'react-hook-form'
// import FormCheckbox from '@/components/ui/Forms/FormCheckbox'
import { useSignupFormFirstStep } from '@/hooks/forms/useSignupForm'
import AuthButtonsList from '@/components/shared/AuthButtons/AuthButtonsList'
import Link from 'next/link'
import { PasswordValidation } from '@/components/shared/PasswordValidation/PasswordValidation'
import React, { useEffect } from 'react'
import { convertToFormData } from '@/utils/formDataConverter'
import { decryptEmailParams } from '@/utils/encryption'
import { useSearchParams } from 'next/navigation'
import { checkEmailStatus, initialSignup } from '@/lib/auth-service'

interface ISignupFormFirstProps {
  moveToSecondStep: (data: FieldValues) => void
}

export default function SignupFormFirst({
  moveToSecondStep
}: ISignupFormFirstProps) {
  const searchParams = useSearchParams()
  const encryptedEmailParam = searchParams.get('user')
  const [_email, _setEmail] = React.useState<string>('')

  const {
    isLoading,
    register,
    errors,
    watch,
    setError,
    setValue,
    handleSubmit
  } = useSignupFormFirstStep()

  const password = watch('password')
  const confirmPassword = watch('confirmPassword')
  const email = watch('email')
  
  // Form validation: check all criteria explicitly
  const isFormValid = email && 
                     password && 
                     confirmPassword &&
                     password === confirmPassword && // Passwords must match
                     !errors.email?.message &&
                     !errors.password?.message &&
                     !errors.confirmPassword?.message

  const decryptEmail = async (encryptedString: string) => {
    const decryptedString = await decryptEmailParams(encryptedString)
    _setEmail(decryptedString)
  }

  useEffect(() => {
    if (encryptedEmailParam) {
      try {
        // Set the email field and disable it
        decryptEmail(encryptedEmailParam)
        setValue('email', _email, {
          shouldValidate: true,
          shouldDirty: true
        })
      } catch (error) {
        console.error('Error decrypting email:', error)
      }
    }
  }, [encryptedEmailParam, _email, setValue])

  const handleCheckEmail = async (data: FieldValues) => {
    try {
      
      // Single API call to check email status (combines invitation + existence check)
      const emailStatus = await checkEmailStatus(data.email)
      
      if (!emailStatus) {
        setError('root', {
          type: 'manual',
          message: 'Failed to check email status. Please try again.'
        })
        return
      }

      if (!emailStatus.success) {
        if (emailStatus.type === 'exists') {
          setError('email', {
            type: 'custom',
            message: emailStatus.message
          })
          return
        }
        setError('root', {
          type: 'manual',
          message: emailStatus.message || 'Something went wrong'
        })
        return
      }
      if (emailStatus.type === 'invited' && emailStatus.data) {
        const signupData = {
          ...data,
          isInvitedUser: true,
          agencyId: emailStatus.data.agencyId,
          roleName: 'SUBACCOUNT_USER',
          companyName: emailStatus.data.companyName,
          industry: emailStatus.data.industry,
          employees: emailStatus.data.employees
        }

        const response = await initialSignup({
          email: data.email,
          password: data.password,
          agencyId: emailStatus.data.agencyId
        })
        
        if (response?.success) {
          moveToSecondStep(signupData)
        } else {
          setError('root', {
            type: 'manual',
            message:
              typeof response?.error === 'string'
                ? response.error
                : 'Something went wrong'
          })
        }
        return
      }
      if (emailStatus.type === 'available') {
        const response = await initialSignup({
          email: data.email,
          password: data.password
        })
        
        if (response?.success) {
          moveToSecondStep(data)
        } else {
          setError('root', {
            type: 'manual',
            message: response?.message || 'Failed to create account. Please try again.'
          })
        }
      }
    } catch (error: unknown) {
      console.error('Error during signup:', error)
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred'
      setError('root', {
        type: 'manual',
        message: errorMessage
      })
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(handleCheckEmail)}
      >
        <FormInput
          type='email'
          variant='primary'
          placeholder='Email'
          label='Emai Address'
          id='signup-form-email'
          labelClassName='text-ui-black'
          icon={Mail}
          {...register('email')}
          error={errors.email?.message}
          // disabled={isLoading}
          disabled={isLoading || !!encryptedEmailParam}
        />
        <FormInput
          type='password'
          variant='primary'
          placeholder='Password'
          label='Enter Password'
          wrapperClassName='mt-6'
          id='signup-form-password'
          labelClassName='text-ui-black'
          icon={Eye}
          {...register('password')}
          error={errors.password?.message}
          disabled={isLoading}
        />
        <FormInput
          type='password'
          variant='primary'
          placeholder='Confirm your password'
          label='Confirm Password'
          id='signup-form-confirm-password'
          labelClassName='text-ui-black'
          wrapperClassName='mt-5'
          icon={Eye}
          {...register('confirmPassword')}
          error={errors.confirmPassword?.message}
          disabled={isLoading}
        />

        <div className='mt-2'>
          {password && <PasswordValidation password={password} />}
        </div>
        
        {/* Display root errors */}
        {errors.root?.message && (
          <div className='mt-3 text-sm text-red-600'>
            {errors.root.message}
          </div>
        )}
        
        {/* <p className='mb-5 mt-3 text-sm'>
        Password must contain at least 8 characters, including a number and a
        special character
      </p> */}
        {/* <FormCheckbox
          id={'signup-form-terms'}
          text={'I agree to Waltz-AI Terms and conditions and Privacy Notice'}
          {...register('agreeToTerms')}
          error={errors.agreeToTerms?.message}
          labelClassName='text-sm tracking-tighter ml-3'
          disabled={isLoading}
        /> */}
        <Button
          variant='orange'
          size='primary'
          className='mt-7 w-full'
          type='submit'
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : 'Continue'}
        </Button>

        <AuthButtonsList />
      </form>
      {/* <div className='flex items-center justify-center gap-2 text-center'>
        <p className='text-gray-500'>Already have an account?</p>

        <Link
          href='/agency/signin'
          className='text-sm font-medium text-ui-black underline'
        >
          Log in
        </Link>
      </div> */}
      <div className='mt-6 flex flex-col items-start gap-3'>
        <p className='text-sm text-gray-500'>
          By continuing, you agree with{' '}
          <Link href='#' className='text-[#FE6434] underline'>
            Terms of Use
          </Link>{' '}
          &{' '}
          <Link href='#' className='text-[#FE6434] underline'>
            Privacy Policy
          </Link>
        </p>

        <div className='flex items-center gap-2'>
          <p className='text-sm text-gray-500'>Already have an account?</p>
          <Link
            href='/agency/signin'
            className='text-sm font-medium text-[#FE6434] underline'
          >
            Sign in
          </Link>
        </div>
      </div>
    </>
  )
}
