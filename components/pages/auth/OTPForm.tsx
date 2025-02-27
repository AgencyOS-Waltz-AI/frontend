'use client'

// import { useState } from 'react'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
// import { formatTime } from '@/utils/formatDate'
// import IncorrectOTP from './password-recovery/IncorrectOTP'
import { useOTPForm } from '@/hooks/forms/useOTPForm'
import { FieldValues } from 'react-hook-form'
// import Title from '@/components/ui/Title'

// const timeForNewCode: number = 120 // 2 mins
interface InvitationData {
  agencyId: string;
  roleName: string;
  companyName: string,
  industry: string,
  employees: string
}
interface IOTPFormProps {
  firstStepData: FieldValues
  type: 'passwordRecovery' | 'signup'
  isInvitedUser?: boolean;
  invitationData?: InvitationData;
}

const OTPForm = ({ firstStepData, type }: IOTPFormProps) => {
  const {
    isLoading,
    errors,
    register,
    // reset,
    handleSubmit,
    onSubmitVerifySignUpOTP,
    resendSignupOTP,
    successMessage
  } = useOTPForm()

  // const [timeLeft, setTimeLeft] = useState(timeForNewCode)
  // const [isCodeExpired, setIsCodeExpired] = useState(false)

  // useEffect(() => {
  //   if (timeLeft <= 0) {
  //     setIsCodeExpired(true)
  //     return
  //   }

  //   const intervalId = setInterval(() => {
  //     setTimeLeft(prev => prev - 1)
  //   }, 1000)

  //   return () => clearInterval(intervalId)
  // }, [timeLeft])

  const handleSendNewCode = () => {
    // setIsCodeExpired(false)
    // setTimeLeft(timeForNewCode)
    resendSignupOTP(firstStepData.email)
    // setTimeout(() => reset(), 0)
  }

  const submitOTP = (data: FieldValues) => {
    if (type === 'signup') {
      onSubmitVerifySignUpOTP(firstStepData.email, data.otp, firstStepData)
      // window.history.replaceState({}, '', '/agency/signup')
    }
  }

  return (
    <>
      {/* {!!errors.otp?.message &&
        errors.otp?.message.toString().includes('expired') && (
          <IncorrectOTP className='mt-5' />
        )} */}
      <form onSubmit={handleSubmit(submitOTP)} className='mt-5'>
        <FormInput
          type='text'
          variant='primary'
          label="OTP Code"
          placeholder='XXX XXX'
          id='-form-otp'
          labelClassName='text-ui-black'
          {...register('otp')}
          // error={
          //   !errors.otp?.message?.toString().includes('expired')
          //     ? errors.otp?.message
          //     : ''
          // }
          error={errors.otp?.message}
          disabled={isLoading}
        />
        {/* <div className='mt-5 flex items-center text-sm'>
          <div className='text-ui-gray'>
            {isCodeExpired ? 'Code has expired' : 'Code expires in'}
          </div>
          &nbsp;
          <div>{!isCodeExpired && formatTime(timeLeft)}</div>
        </div> */}
        <Button
          // type={!isCodeExpired ? 'submit' : 'button'}
          type='submit'
          variant='primary'
          size='primary'
          className='mt-5 w-full'
          disabled={isLoading}
          // onClick={isCodeExpired ? handleSendNewCode : undefined}
        >
          {/* {isCodeExpired ? 'Send code again' : 'Submit'} */}
          Submit
        </Button>

        {successMessage && (
          <p className='mt-4 text-center text-green-600'>
            {successMessage}
          </p>
        )}

        
      <div className='mt-4 flex items-center justify-center gap-1 text-sm'>
        <span className='text-[#6B7280]'>Didn&apos;t get the code?</span>
        <button
          type='button'
          onClick={handleSendNewCode}
          className='text-[#2E6CFF] font-medium underline decoration-solid decoration-skip-ink-none underline-offset-auto'
        >
          Resend
        </button>
      </div>
      </form>
    {/* </div> */}
    </>
  )
}

export default OTPForm
