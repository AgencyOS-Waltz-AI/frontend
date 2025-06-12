'use client'

import React, { useEffect } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { Mail, Eye } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { useSignupFormFirstStep } from '@/hooks/forms/useSignupForm'
import { decryptEmail } from '@/utils/encryption'
import { FieldValues } from 'react-hook-form'
import { PasswordValidation } from '@/components/shared/PasswordValidation/PasswordValidation'
import Link from 'next/link'
import AuthButtonsList from '@/components/shared/AuthButtons/AuthButtonsList'
import { checkEmailStatus, initialSignup } from '@/lib/auth-service'

interface IModalProps {
  onClose: () => void
  handleSubmit: (data: FieldValues) => void | Promise<void>
  openSigninModal: () => void
}

export default function SignupModal({
  onClose,
  openSigninModal,
  handleSubmit
}: IModalProps) {
  const searchParams = useSearchParams()
  const encryptedEmailParam = searchParams.get('user')
  const {
    isLoading,
    register,
    errors,
    watch,
    setError,
    setValue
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

  useEffect(() => {
    if (encryptedEmailParam) {
      try {
        const encryptedData = JSON.parse(
          decodeURIComponent(encryptedEmailParam)
        )
        const decryptedEmail = decryptEmail(encryptedData)
        // Set the email field and disable it
        setValue('email', decryptedEmail, {
          shouldValidate: true,
          shouldDirty: true
        })
      } catch (error) {
        console.error('Error decrypting email:', error)
      }
    }
  }, [encryptedEmailParam, setValue])

  const handleCheckEmail = async (data: FieldValues) => {
    try {
      // Single API call to check email status (combines invitation + existence check)
      const emailStatus = await checkEmailStatus(data.email)
      
      if (!emailStatus.success) {
        // Email already exists
        if (emailStatus.type === 'exists') {
          setError('email', {
            type: 'custom',
            message: emailStatus.message
          })
          return
        }
        
        // Other error
        setError('root', {
          type: 'manual',
          message: emailStatus.message || 'Something went wrong'
        })
        return
      }
      
      // Handle invited user
      if (emailStatus.type === 'invited' && emailStatus.data) {
        const signupData = {
          ...data,
          isInvitedUser: true,
          agencyId: emailStatus.data.agencyId,
          roleName: 'SUBACCOUNT_USER',
          // Don't include companyName here - it will be set properly in the company form
          industry: emailStatus.data.industry,
          employees: emailStatus.data.employees
        }

        const response = await initialSignup({
          email: data.email,
          password: data.password,
          agencyId: emailStatus.data.agencyId
        })
        
        if (response?.success) {
          handleSubmit(signupData)
        } else {
          setError('root', {
            type: 'manual',
            message:
              typeof response?.error === 'string'
                ? response.error
                : 'An error occurred'
          })
        }
        return
      }
      
      // Handle regular user (email available)
      if (emailStatus.type === 'available') {
        const response = await initialSignup({
          email: data.email,
          password: data.password
        })
        
        if (response?.success) {
          handleSubmit(data)
        } else {
          setError('root', {
            type: 'manual',
            message: 'Failed to create account. Please try again.'
          })
        }
      }
    } catch (error) {
      setError('root', {
        type: 'manual',
        message: 'An error occurred. Please try again.'
      })
    }
  }
  // const [email, setEmail] = useState('')
  // const [password, setPassword] = useState('')
  // const [confirmPassword, setConfirmPassword] = useState('')
  // const [isSubmitting, setIsSubmitting] = useState(false)
  // const [error, setError] = useState('')
  // const [showPassword, setShowPassword] = useState(false)
  // const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // const passwordCriteria = [
  //     { label: 'Must contain at least 8 characters', valid: password.length >= 8 },
  //     { label: 'One uppercase letter', valid: /[A-Z]/.test(password) },
  //     { label: 'Including a number', valid: /\d/.test(password) },
  //     { label: 'A special character', valid: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
  // ]

  // const togglePasswordVisibility = () => setShowPassword(!showPassword)
  // const toggleConfirmPasswordVisibility = () => setShowConfirmPassword(!showConfirmPassword)

  // const handleSubmitAction = async () => {
  //     if (password !== confirmPassword) {
  //         setError('Passwords do not match')
  //         return
  //     }
  //     setError('')
  //     setIsSubmitting(true)
  //     await handleSubmit(email, password)
  //     setIsSubmitting(false)
  //     onClose()
  // }

  return (
    <Modal title='Sign Up Today' onClose={onClose}>
      <form
        onSubmit={e => {
          e.preventDefault()
          handleCheckEmail({
            email: watch('email'),
            password: watch('password'),
            confirmPassword: watch('confirmPassword')
          })
        }}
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
        
        {errors.root?.message && (
          <div className='mt-3 text-sm text-red-500'>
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
          variant='primary'
          size='primary'
          className='mt-7 w-full'
          type='submit'
          disabled={isLoading || !isFormValid}
        >
          Continue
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
          <Link href='#' className='text-[#2E6CFF] underline'>
            Terms of Use
          </Link>{' '}
          &{' '}
          <Link href='#' className='text-[#2E6CFF] underline'>
            Privacy Policy
          </Link>
        </p>

        <div className='flex items-center gap-2'>
          <p className='text-sm text-gray-500'>Already have an account?</p>
          <Link
            href='#'
            onClick={openSigninModal}
            className='text-sm font-medium text-[#2E6CFF] underline'
          >
            Sign in
          </Link>
        </div>
      </div>
    </Modal>
  )
}
