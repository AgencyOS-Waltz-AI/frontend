'use client'

import OTPForm from '@/components/pages/auth/OTPForm'
import SignupFormFirst from '@/components/pages/auth/signup/SignupFormFirst'
import SignupFormSecond from '@/components/pages/auth/signup/SignupFormSecond'
// import AuthButtonsList from '@/components/shared/AuthButtons/AuthButtonsList'
import Title from '@/components/ui/Title'
// import { cn } from '@/lib/classMerge'
// import Link from 'next/link'
import { useEffect, useState } from 'react'
import { FieldValues } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { getOneItem } from '@/lib/dexie'

export default function Signup() {
  const [step, setStep] = useState<number>(1)
  const [firstStepData, setFirstStepData] = useState<FieldValues>({})
  const router = useRouter()

  useEffect(() => {
    onGetSignUpData()
  }, [])

  const onGetSignUpData = async () => {
    const res = await getOneItem(1)
    console.log('response html', res?.data.html)

    if (!res) return
    setStep(res?.data.step)
    delete res?.data.step
    delete res?.data.html
    setFirstStepData(res?.data)
  }

  const handleFirstStepSubmit = async (data: FieldValues) => {
    setFirstStepData(data)
    if (data?.isInvitedUser) {
      router.push('/agency/signup?step=otp')
      setStep(3)
    } else {
      setStep(2)
    }
  }

  const handleSecondStepSubmit = (data: FieldValues) => {
    setFirstStepData(prev => ({ ...prev, ...data }))
    if (data.showCompanyForm) {
      return
    }

    router.push('/agency/signup?step=otp')
    setStep(3)
  }

  return (
    <div
      className={`w-full px-[26px] sm:mt-0 sm:px-0 ${
        step === 3
          ? 'flex h-full flex-col sm:max-w-[410px] sm:justify-center'
          : 'sm:max-w-[47%]'
      }`}
    >
      <Title
        tag='h3'
        text={
          firstStepData?.isInvitedUser
            ? 'Verify Email'
            : step === 1
              ? 'Sign Up Today'
              : step === 2 && firstStepData?.showCompanyForm
                ? 'Tell us about your business'
                : step === 2
                  ? 'Tell us about yourself'
                  : 'Verify Email'
        }
        className={`mb-6 !text-[28px] font-semibold !leading-[34px] ${
          step === 3 ? 'mb-3 text-left sm:text-center' : 'text-left'
        }`}
      />

      {(step === 3 || firstStepData?.isInvitedUser) && (
        <p className='mb-4 text-left text-[#212121] sm:text-center'>
          Enter code sent to your email address to verify email.
        </p>
      )}

      {step === 1 ? (
        <SignupFormFirst moveToSecondStep={handleFirstStepSubmit} />
      ) : step === 2 ? (
        <SignupFormSecond
          firstStepData={firstStepData}
          moveToThirdStep={handleSecondStepSubmit}
        />
      ) : (
        <OTPForm
          firstStepData={firstStepData}
          type={'signup'}
          isInvitedUser={firstStepData.isInvitedUser}
          invitationData={firstStepData.invitationData}
        />
      )}
    </div>
  )
}
