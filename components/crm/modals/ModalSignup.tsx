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
import { checkInvitation, signup } from '@/app/(main)/agency/(auth)/actions'
import { convertToFormData } from '@/utils/formDataConverter'
import { PasswordValidation } from '@/components/shared/PasswordValidation/PasswordValidation'
import Link from 'next/link'
import AuthButtonsList from '@/components/shared/AuthButtons/AuthButtonsList'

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
    checkEmailExistence,
    watch,
    setError,
    setValue
  } = useSignupFormFirstStep()

  const password = watch('password')
  const confirmPassword = watch('confirmPassword')
  const email = watch('email')
  const isFormValid =
    email && password && confirmPassword && !errors.confirmPassword?.message

  useEffect(() => {
    if (confirmPassword) {
      if (password !== confirmPassword) {
        setError('confirmPassword', {
          type: 'manual',
          message: "Passwords don't match"
        })
      } else {
        // Clear the error when passwords match
        setError('confirmPassword', {
          type: 'manual',
          message: ''
        })
      }
    }
  }, [password, confirmPassword, setError])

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

  const validations = {
    minLength: password?.length >= 8,
    hasUpperAndLowerCase: /(?=.*[A-Z])(?=.*[a-z])/.test(password || ''),
    hasNumberAndSpecialChar:
      /^(?=.*\d)(?=.*[!@#$%^&*()_\-+={}|;:'",<.>/?]).+$/.test(password || ''),
    passwordsMatch:
      password === confirmPassword && password !== undefined && password !== ''
  }

  const handleCheckEmail = async (data: FieldValues) => {
    // First check if user is invited
    const invitation = await checkInvitation(data.email)
    if (invitation?.success && invitation.data) {
      const signupData = {
        ...data,
        isInvitedUser: true,
        agencyId: invitation.data.agencyId,
        roleName: 'SUBACCOUNT_USER',
        companyName: invitation.data?.companyName,
        industry: invitation.data?.industry,
        employees: invitation.data?.employees
      }
      const formData = convertToFormData(signupData)

      const response = await signup(formData)
      if (response.success) {
        handleSubmit(signupData)
      } else {
        setError('root', {
          type: 'manual',
          message:
            typeof response.error === 'string'
              ? response.error
              : 'An error occurred'
        })
      }
      return
    }

    // Regular signup flow
    const { success } = await checkEmailExistence(data.email)
    if (success) {
      handleSubmit(data)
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
    <Modal
      title='Sign Up Today'
      onClose={onClose}
      className='max-h-[90vh] overflow-y-auto'
    >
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
          {password && <PasswordValidation validations={validations} />}
        </div>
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
