import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { Eye, Mail } from 'lucide-react'
import { FieldValues } from 'react-hook-form'
// import FormCheckbox from '@/components/ui/Forms/FormCheckbox'
import { IconWarning } from '@/components/icons'
import AuthButtonsList from '@/components/shared/AuthButtons/AuthButtonsList'
import { PasswordValidation } from '@/components/shared/PasswordValidation/PasswordValidation'
import { useSignupFormFirstStep } from '@/hooks/forms/useSignupForm'
import {
  checkEmailStatus,
  initialSignup,
  setUserRegionOnLocalStorage
} from '@/lib/auth-service'
import { decryptEmailParams } from '@/utils/encryption'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { dataStorageLocationOptions } from '@/utils/constants'

interface ISignupFormFirstProps {
  moveToSecondStep: (data: FieldValues) => void
}

export default function SignupFormFirst({
  moveToSecondStep
}: ISignupFormFirstProps) {
  const searchParams = useSearchParams()
  const encryptedEmailParam = searchParams.get('user')
  const [_email, _setEmail] = React.useState<string>('')
  const [emailValidationStatus, setEmailValidationStatus] = useState<{
    isValid: boolean
    isChecking: boolean
    message?: string
  }>({
    isValid: false,
    isChecking: false
  })

  // Cache for email validation results to avoid duplicate API calls
  const [emailValidationCache, setEmailValidationCache] = useState<
    Map<string, { success: boolean; type: string; message?: string }>
  >(new Map())

  const {
    isLoading,
    register,
    errors,
    watch,
    setError,
    setValue,
    handleSubmit,
    clearErrors,
    control
  } = useSignupFormFirstStep()

  const password = watch('password')
  const confirmPassword = watch('confirmPassword')
  const email = watch('email')
  const dataStorageLocation = watch('dataStorageLocation')

  // Password validation criteria
  const passwordValidations = {
    minLength: (password?.length || 0) >= 8,
    hasUppercase: /[A-Z]/.test(password || ''),
    hasLowercase: /[a-z]/.test(password || ''),
    hasNumber: /[0-9]/.test(password || ''),
    hasSpecialChar: /[^a-zA-Z0-9]/.test(password || '')
  }

  const isPasswordValid =
    password &&
    passwordValidations.minLength &&
    passwordValidations.hasUppercase &&
    passwordValidations.hasLowercase &&
    passwordValidations.hasNumber &&
    passwordValidations.hasSpecialChar

  const isPasswordsMatch =
    password && confirmPassword && password === confirmPassword

  // Optimized form validation: allow submission if email format is valid and passwords are good
  // Don't block on email availability check
  const isBasicFormValid =
    email &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    isPasswordValid &&
    isPasswordsMatch &&
    !errors.password?.message &&
    !errors.confirmPassword?.message

  // Full form validation (including email availability)
  const isFormValid =
    isBasicFormValid && emailValidationStatus.isValid && !errors.email?.message

  // Optimized email validation with caching and longer debounce
  useEffect(() => {
    if (!email || !email.includes('@') || email.length < 5) {
      setEmailValidationStatus({
        isValid: false,
        isChecking: false
      })
      return
    }

    // Simple email format validation first
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setEmailValidationStatus({
        isValid: false,
        isChecking: false
      })
      return
    }

    // Check cache first
    if (emailValidationCache.has(email)) {
      const cachedResult = emailValidationCache.get(email)
      if (cachedResult) {
        setEmailValidationStatus({
          isValid:
            cachedResult.success &&
            (cachedResult.type === 'available' ||
              cachedResult.type === 'invited'),
          isChecking: false,
          message: cachedResult.message
        })
        return
      }
    }

    setEmailValidationStatus({
      isValid: false,
      isChecking: true
    })

    const timeoutId = setTimeout(async () => {
      try {
        const emailStatus = await checkEmailStatus(email)

        // Cache the result
        if (emailStatus) {
          setEmailValidationCache(
            prev => new Map([...prev, [email, emailStatus]])
          )
        }

        if (!emailStatus) {
          setEmailValidationStatus({
            isValid: false,
            isChecking: false,
            message: 'No response from server'
          })
          return
        }

        if (
          emailStatus.success &&
          (emailStatus.type === 'available' || emailStatus.type === 'invited')
        ) {
          setEmailValidationStatus({
            isValid: true,
            isChecking: false
          })
          clearErrors('email')
        } else if (emailStatus.type === 'exists') {
          setEmailValidationStatus({
            isValid: false,
            isChecking: false,
            message: emailStatus.message || 'Email is already registered'
          })
          setError('email', {
            type: 'custom',
            message: emailStatus.message || 'Email is already registered'
          })
        } else if (emailStatus.type === 'error') {
          setEmailValidationStatus({
            isValid: false,
            isChecking: false,
            message: emailStatus.message || 'Error checking email'
          })
        } else {
          setEmailValidationStatus({
            isValid: false,
            isChecking: false,
            message: emailStatus.message || 'Email is not available'
          })
        }
      } catch (error) {
        console.error('Email validation error:', error)
        setEmailValidationStatus({
          isValid: false,
          isChecking: false,
          message: 'Failed to validate email. Please try again.'
        })
        setError('email', {
          type: 'custom',
          message: 'Failed to validate email. Please try again.'
        })
      }
    }, 2000)

    return () => clearTimeout(timeoutId)
  }, [email, setError, clearErrors, emailValidationCache])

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
      // If email validation is still in progress or failed, check it now
      if (emailValidationStatus.isChecking || !emailValidationStatus.isValid) {
        // Check cache first
        let emailStatus = emailValidationCache.get(data.email)

        if (!emailStatus) {
          // Make fresh API call
          emailStatus = await checkEmailStatus(data.email)
          if (emailStatus) {
            setEmailValidationCache(
              prev => new Map(prev.set(data.email, emailStatus!))
            )
          }
        }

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

        // Update email validation status
        setEmailValidationStatus({
          isValid:
            emailStatus.success &&
            (emailStatus.type === 'available' ||
              emailStatus.type === 'invited'),
          isChecking: false,
          message: emailStatus.message
        })
      }

      // Get the current email status (either from validation or fresh check)
      const emailStatus =
        emailValidationCache.get(data.email) ||
        (await checkEmailStatus(data.email))

      if (!emailStatus) {
        setError('root', {
          type: 'manual',
          message: 'Failed to check email status. Please try again.'
        })
        return
      }

      setUserRegionOnLocalStorage(dataStorageLocation)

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
          agencyId: emailStatus.data.agencyId,
          dataStorageLocation: dataStorageLocation || 'us-west-1'
        })

        if (response?.success) {
          // Clear any previous user data before proceeding with new user
          sessionStorage.removeItem('companyData')
          sessionStorage.removeItem('signupStep')
          sessionStorage.removeItem('signupData')

          setUserRegionOnLocalStorage(dataStorageLocation || 'us-west-1')

          // Also clear localStorage if it belongs to a different user
          const userData = localStorage.getItem('user')
          if (userData) {
            try {
              const user = JSON.parse(userData)
              const storedEmail = user.userInfo?.user?.email
              if (storedEmail && storedEmail !== data.email) {
                localStorage.removeItem('user')
              }
            } catch (error) {
              console.error('Error checking localStorage user data:', error)
              // Clear corrupted data
              localStorage.removeItem('user')
            }
          }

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
          password: data.password,
          dataStorageLocation: dataStorageLocation || 'us-west-1'
        })

        if (response?.success) {
          // Clear any previous user data before proceeding with new user
          sessionStorage.removeItem('companyData')
          sessionStorage.removeItem('signupStep')
          sessionStorage.removeItem('signupData')

          // Also clear localStorage if it belongs to a different user
          const userData = localStorage.getItem('user')
          if (userData) {
            try {
              const user = JSON.parse(userData)
              const storedEmail = user.userInfo?.user?.email
              if (storedEmail && storedEmail !== data.email) {
                localStorage.removeItem('user')
              }
            } catch (error) {
              console.error('Error checking localStorage user data:', error)
              // Clear corrupted data
              localStorage.removeItem('user')
            }
          }

          moveToSecondStep(data)
        } else {
          setError('root', {
            type: 'manual',
            message:
              response?.message || 'Failed to create account. Please try again.'
          })
        }
      }
    } catch (error: unknown) {
      console.error('Error during signup:', error)
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred'
      setError('root', {
        type: 'manual',
        message: errorMessage
      })
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit(handleCheckEmail)}>
        <FormInput
          type='email'
          variant='primary'
          placeholder='youremail@domain.com'
          label='Email Address'
          id='signup-form-email'
          labelClassName='text-ui-black'
          icon={Mail}
          {...register('email')}
          error={errors.email?.message}
          // disabled={isLoading}
          disabled={isLoading || !!encryptedEmailParam}
        />
        {/* Email validation status */}
        {email && !errors.email?.message && (
          <div className='mt-1 text-sm'>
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
            ) : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? (
              <span className='text-gray-600'>📧 Valid email format</span>
            ) : null}
          </div>
        )}

        <FormInput
          type='password'
          variant='primary'
          placeholder='**********'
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
          placeholder='**********'
          label='Confirm Password'
          id='signup-form-confirm-password'
          labelClassName='text-ui-black'
          wrapperClassName='mt-5'
          icon={Eye}
          {...register('confirmPassword')}
          error={errors.confirmPassword?.message}
          disabled={isLoading}
        />

        <FormSelect
          id='signup-form-data-storage'
          options={dataStorageLocationOptions}
          label='Data storage Location'
          control={control}
          {...register('dataStorageLocation')}
          wrapperClassName='mt-6'
          labelClassName='text-ui-black'
          disabled={isLoading}
          placeholder='Select a Location'
          isMulti={false}
          selectionStyle='radio'
        />
        <div className='mt-1'>
          <p className='text-error-caption text-gray-500'>
            Choose where to store your company&apos;s data. Please note, you
            won&apos;t be able to change locations once your company has been
            created.
          </p>
        </div>

        {errors.dataStorageLocation?.message && (
          <div className='mt-3 text-sm text-red-600'>
            {errors.dataStorageLocation?.message as string}
          </div>
        )}

        <div className='mt-2'>
          {password && (
            <PasswordValidation
              password={password}
              showPasswordsMatch={!!confirmPassword}
              confirmPassword={confirmPassword}
            />
          )}
        </div>

        {/* Display root errors */}
        {errors.root?.message && (
          <div className='mt-3 text-sm text-red-600'>{errors.root.message}</div>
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
          disabled={isLoading || !isBasicFormValid}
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
          <Link href='#' className='font-medium text-[#FE6434] underline'>
            Terms of Use
          </Link>{' '}
          &{' '}
          <Link href='#' className='font-medium text-[#FE6434] underline'>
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
