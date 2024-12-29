'use client'

import OTPForm from '@/components/pages/auth/OTPForm'
import SignupFormFirst from '@/components/pages/auth/signup/SignupFormFirst'
import SignupFormSecond from '@/components/pages/auth/signup/SignupFormSecond'
// import AuthButtonsList from '@/components/shared/AuthButtons/AuthButtonsList'
import Title from '@/components/ui/Title'
import { cn } from '@/lib/classMerge'
import Link from 'next/link'
import { useState } from 'react'
import { FieldValues } from 'react-hook-form'

export default function Signup() {
  const [step, setStep] = useState<number>(1)
  const [firstStepData, setFirstStepData] = useState<FieldValues>({})

  const handleFirstStepSubmit = async (data: FieldValues) => {
    setFirstStepData(data)
    setStep(2)
  }

  const handleSecondStepSubmit = () => {
    setStep(3)
  }

  return (
    <div className='w-full max-w-[410px]'>
      <Title
        tag='h3'
        text={step < 3 ? 'Sign up' : 'Verify Email'}
        className='mb-3 text-center !text-[28px] font-semibold !leading-[34px]'
      />
      <div className='flex items-center justify-center gap-2 text-center'>
        <p className='text-gray-500'>
          {step < 3
            ? 'Already have an account?'
            : 'Enter code sent to your email address to verify email.'}
        </p>
        {step < 3 && (
          <Link
            href='/agency/signin'
            className='text-sm font-medium text-ui-black underline'
          >
            Log in
          </Link>
        )}
      </div>
      {step < 3 && (
        <>
          <div className='relative mb-4 mt-6 h-2 w-full rounded bg-ui-semiGray'>
            <div
              className={cn(
                'absolute left-0 top-0 h-full rounded bg-ui-black',
                step === 1 ? 'w-1/2' : 'w-full'
              )}
            ></div>
          </div>
          <p className='mb-6 text-sm font-medium'>
            Step {step}/2 fill in your information correctly
          </p>
        </>
      )}
      {step === 1 ? (
        <SignupFormFirst moveToSecondStep={handleFirstStepSubmit} />
      ) : step === 2 ? (
        <SignupFormSecond
          firstStepData={firstStepData}
          moveToThirdStep={handleSecondStepSubmit}
        />
      ) : (
        <OTPForm firstStepData={firstStepData} type={'signup'} />
      )}
      {/* {step === 1 && <AuthButtonsList />} */}
    </div>
  )
}
