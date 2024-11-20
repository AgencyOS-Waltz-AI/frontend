'use client'

import OTPForm from '@/components/pages/auth/OTPForm'
import PasswordRecoveryEmailForm from '@/components/pages/auth/password-recovery/PasswordRecoveryEmailForm'
import PasswordRecoveryPasswordForm from '@/components/pages/auth/password-recovery/PasswordRecoveryPasswordForm'
import Title from '@/components/ui/Title'
import { useState } from 'react'

interface IStep {
  title: string
  description: string
  form: JSX.Element
}

interface Steps {
  [key: number]: IStep
}

export default function PasswordRecovery() {
  const [step, setStep] = useState<number>(1)

  const handleGoToOTP = () => setStep(2)
  // const handleGoToNewPassword = () => setStep(3)

  const steps: Steps = {
    1: {
      title: 'Forgot password',
      description: 'Enter your credentials to recover password',
      form: <PasswordRecoveryEmailForm handleGoToOTP={handleGoToOTP} />
    },
    2: {
      title: 'OTP Verification',
      description: 'Enter code sent to your email address to reset password.',
      form: <OTPForm firstStepData={{}} type={'passwordRecovery'} />
    },
    3: {
      title: 'Reset password',
      description: 'Reset your password by entering a new one.',
      form: <PasswordRecoveryPasswordForm />
    }
  }

  const currentStep: Steps[number] = steps[step]

  return (
    <div className='w-full max-w-[410px]'>
      <Title
        tag='h3'
        text={currentStep.title}
        className='mb-3 text-center !text-[28px] font-semibold !leading-[34px]'
      />
      <div className='flex items-center justify-center gap-2 text-center'>
        <p className='text-gray-500'>{currentStep.description}</p>
      </div>
      {currentStep.form}
    </div>
  )
}
