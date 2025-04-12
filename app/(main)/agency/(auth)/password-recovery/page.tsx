'use client'

// import OTPForm from '@/components/pages/auth/OTPForm'
import PasswordRecoveryEmailForm from '@/components/pages/auth/password-recovery/PasswordRecoveryEmailForm'
// import PasswordRecoveryPasswordForm from '@/components/pages/auth/password-recovery/PasswordRecoveryPasswordForm'
import Title from '@/components/ui/Title'
import { useState } from 'react'

// interface IStep {
//   title: string
//   description: string
//   form: JSX.Element
// }

// interface Steps {
//   [key: number]: IStep
// }

export default function PasswordRecovery() {
  const [step, setStep] = useState<number>(1)

  const handleGoToOTP = () => {
    setStep(2)
    // console.log(step)
  }
  // const handleGoToNewPassword = () => setStep(3)

  // const steps: Steps = {
  //   1: {
  //     title: 'Forgot password',
  //     description: 'Enter your credentials to recover password',
  //     form: <PasswordRecoveryEmailForm handleGoToOTP={handleGoToOTP} />
  //   },
    // 2: {
    //   title: 'Verify Email',
    //   description: 'Enter code sent to your email address to verify email.',
    //   form: <OTPForm firstStepData={{}} type={'passwordRecovery'} />
    // },
    // 3: {
    //   title: 'Reset password',
    //   description: 'Reset your password by entering a new one.',
    //   form: <PasswordRecoveryPasswordForm />
    // }
  // }

  // const currentStep: Steps[number] = steps[step]

  return (
    <div className='flex h-full w-full items-start sm:items-center px-[26px] sm:mt-0 sm:px-0 sm:max-w-[410px]'>
      <div className='w-full'>
        <Title
          tag='h3'
          text='Forgot Password'
          className='mb-3 text-left sm:text-center !text-[28px] font-semibold !leading-[34px]'
        />
        <div className='flex items-start -mb-6 sm:items-center justify-start sm:justify-center text-left sm:text-center'>
          <p className='text-[#212121]'>Enter your credentials to recover password</p>
        </div>
        <PasswordRecoveryEmailForm handleGoToOTP={handleGoToOTP} />
      </div>
    </div>
  )
}
