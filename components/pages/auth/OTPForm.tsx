'use client'

import { useState, useEffect } from 'react'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { formatTime } from '@/utils/formatDate'
import IncorrectOTP from './password-recovery/IncorrectOTP'
import { useOTPForm } from '@/hooks/forms/useOTPForm'
import { FieldValues } from 'react-hook-form'

const timeForNewCode: number = 120 // 2 mins

interface IOTPFormProps {
  firstStepData: FieldValues
  type: 'passwordRecovery' | 'signup'
}

const OTPForm = ({ firstStepData, type }: IOTPFormProps) => {
  const {
    isLoading,
    errors,
    register,
    reset,
    handleSubmit,
    onSubmitVerifySignUpOTP,
    resendSignupOTP
  } = useOTPForm()

  const [timeLeft, setTimeLeft] = useState(timeForNewCode)
  const [isCodeExpired, setIsCodeExpired] = useState(false)

  useEffect(() => {
    if (timeLeft <= 0) {
      setIsCodeExpired(true)
      return
    }

    const intervalId = setInterval(() => {
      setTimeLeft(prev => prev - 1)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [timeLeft])

  const handleSendNewCode = () => {
    setIsCodeExpired(false)
    setTimeLeft(timeForNewCode)
    resendSignupOTP(firstStepData.email)
    setTimeout(() => reset(), 0)
  }

  const submitOTP = (data: FieldValues) => {
    if (type === 'signup') {
      onSubmitVerifySignUpOTP(firstStepData.email, data.otp)
    }
  }

  return (
    <>
      {!!errors.otp?.message &&
        errors.otp?.message.toString().includes('expired') && (
          <IncorrectOTP className='mt-5' />
        )}
      <form onSubmit={handleSubmit(submitOTP)} className='mt-5'>
        <FormInput
          type='text'
          variant='black'
          placeholder='XXX XXX'
          id='-form-otp'
          labelClassName='text-ui-black'
          {...register('otp')}
          error={
            !errors.otp?.message?.toString().includes('expired')
              ? errors.otp?.message
              : ''
          }
          disabled={isLoading}
        />
        <div className='mt-5 flex items-center text-sm'>
          <div className='text-ui-gray'>
            {isCodeExpired ? 'Code has expired' : 'Code expires in'}
          </div>
          &nbsp;
          <div>{!isCodeExpired && formatTime(timeLeft)}</div>
        </div>
        <Button
          type={!isCodeExpired ? 'submit' : 'button'}
          variant='black'
          size='black'
          className='mt-5 w-full'
          disabled={isLoading}
          onClick={isCodeExpired ? handleSendNewCode : undefined}
        >
          {isCodeExpired ? 'Send code again' : 'Submit'}
        </Button>
      </form>
    </>
  )
}

export default OTPForm
