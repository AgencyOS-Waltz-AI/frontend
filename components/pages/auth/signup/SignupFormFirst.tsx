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
import { checkInvitation, signUp } from '@/lib/auth-service'

interface ISignupFormFirstProps {
  moveToSecondStep: (data: FieldValues) => void
}

export default function SignupFormFirst({
  moveToSecondStep
}: ISignupFormFirstProps) {
  const searchParams = useSearchParams()
  const encryptedEmailParam = searchParams.get('user')
  const [_email, _setEmail] = React.useState<string>("")
  const { isLoading, register, errors, checkEmailExistence, watch, setError, setValue } =
    useSignupFormFirstStep()

  const password = watch('password')
  const confirmPassword = watch('confirmPassword')
  const email = watch('email')
  const isFormValid = email && password && confirmPassword && !errors.confirmPassword?.message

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

      const response = await signUp(formData)
      if (response.success) {
        moveToSecondStep(signupData)
      } else {
        setError('root', {
          type: 'manual',
          message: typeof response?.error === 'string' ? response.error : 'Something went wrong'
        })
      }
      return
    }
  
    // Regular signup flow
    const response = await checkEmailExistence(data.email)
    if (response?.success) {
      moveToSecondStep(data)
    }
  }

  return (
    <>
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

        <div className="mt-2">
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

        <AuthButtonsList/> 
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
          <Link href="#" className='text-[#2E6CFF] underline'>Terms of Use</Link>
          {' '}&{' '}
          <Link href="#" className='text-[#2E6CFF] underline'>Privacy Policy</Link>
        </p>

        <div className='flex items-center gap-2'>
          <p className='text-sm text-gray-500'>Already have an account?</p>
          <Link
            href='/agency/signin'
            className='text-sm font-medium text-[#2E6CFF]  underline'
          >
            Sign in
          </Link>
        </div>
      </div>
    </>
  )
}
