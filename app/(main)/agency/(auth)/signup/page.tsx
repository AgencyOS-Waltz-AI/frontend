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
import { useRouter, useSearchParams } from 'next/navigation'
import { getOneItem } from '@/lib/dexie'

export default function Signup() {
  const [step, setStep] = useState<number>(1) // Always start with 1 for SSR compatibility
  const [firstStepData, setFirstStepData] = useState<FieldValues>({})
  const [secondStepData, setSecondStepData] = useState<FieldValues>({})
  const [isActiveFlow, setIsActiveFlow] = useState<boolean>(false)
  const [isHydrated, setIsHydrated] = useState<boolean>(false) // Track hydration

  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    setIsHydrated(true)
    const fromPricing = sessionStorage.getItem('fromPricing')
    const urlParams = new URLSearchParams(window.location.search)
    const fromPricingURL = urlParams.get('from') === 'pricing'
    if (fromPricing === 'true' || fromPricingURL) {
      setStep(4)
      setIsActiveFlow(true)
      sessionStorage.removeItem('fromPricing')
      return
    }
    onGetSignUpData()
  }, [])

  useEffect(() => {
    if (!isHydrated) return // Wait for hydration
    
    const urlStep = searchParams.get('step')
    const fromPricingURL = searchParams.get('from') === 'pricing'
    if (fromPricingURL) return
    if (urlStep && step === 1 && !isActiveFlow) {
      if (urlStep === 'otp') {
        setStep(2)
      } else if (urlStep === 'name') {
        setStep(3)
      } else if (urlStep === 'company') {
        setStep(4)
      }
    }
  }, [searchParams, step, isHydrated])

  const onGetSignUpData = async () => {
    const res = await getOneItem('auth_data')
    if (!isHydrated) return
    
    const fromPricingURL = new URLSearchParams(window.location.search).get('from') === 'pricing'
    
    if (fromPricingURL || isActiveFlow) {
      if (res?.data) {
        setFirstStepData(res.data)
      }
      return
    }

    if (!res) return
    setStep(res?.data.step)
    setFirstStepData(res?.data)
  }
  const moveToStep = (newStep: number) => {
    if (step === newStep) return 
    setStep(newStep)
    requestAnimationFrame(() => {
      const stepParam = newStep === 2 ? 'otp' : newStep === 3 ? 'name' : newStep === 4 ? 'company' : ''
      if (stepParam) {
        window.history.replaceState(null, '', `/agency/signup?step=${stepParam}`)
      } else if (newStep === 1) {
        window.history.replaceState(null, '', '/agency/signup')
      }
    })
  }
  const handleFirstStepSubmit = async (data: FieldValues) => {
    setFirstStepData(data)
    setIsActiveFlow(true)
    moveToStep(2)
  }
  const handleOTPVerified = () => {
    moveToStep(3)
  }
  const handleSecondStepSubmit = (data: FieldValues) => {
    setSecondStepData(data)
    moveToStep(4)
  }
  const handleThirdStepSubmit = async (data: FieldValues) => {
    try {
      const urlParams = new URLSearchParams(window.location.search)
      const fromPricing = urlParams.get('from') === 'pricing'
      const fromPricingFlow = data.fromPricingFlow === true // Check the flag we set
      const fromPricingURL = new URLSearchParams(window.location.search).get('from') === 'pricing'
      
      const userData = localStorage.getItem('user')
      if (userData) {
        const user = JSON.parse(userData)

        if (firstStepData?.isInvitedUser && firstStepData?.agencyId) {
          const subaccountId =
            user.agencyUser?.Permissions[0]?.subAccountId || 'default'
          const landingId = user.landingId || 'default'
          router.push(
            `/subaccount/${subaccountId}/landings/${landingId}/landings`
          )
        } else if (fromPricingURL) {
          let agencyId = null
          agencyId = user.userInfo.user?.agencyId || data.agencyId
          
          if (agencyId) {
            router.push(`/agency/${agencyId}/pricing`)
          } else {
            console.error('No agencyId found when redirecting back to pricing')
          }
        } else {
          let agencyId = null
          if (data.agencyId) {
            agencyId = data.agencyId || user.userInfo.user?.agencyId
          }
          if (agencyId) {
            sessionStorage.setItem('signupStep', '4')
            sessionStorage.setItem('signupData', JSON.stringify({ firstStepData, secondStepData }))
            router.push(`/agency/${agencyId}/pricing`)
          } else {
            console.error('No agencyId found in any location')
          }
        }
      } else {
        console.error('No user data found in localStorage')
        setTimeout(() => {
          const delayedUserData = localStorage.getItem('user')
          if (delayedUserData) {
            handleThirdStepSubmit(data)
          } else {
            console.error('Still no user data found - redirecting to step 1')
            setStep(1)
          }
        }, 1000)
      }
    } catch (error) {
      console.error('Error in company form submission:', error)
      setStep(1)
    }
  }

  return (
    <div
      className={`w-full px-[26px] sm:mt-0 sm:max-w-[47%] sm:px-0 ${
        step === 2 ? 'flex h-full flex-col sm:justify-center' : ''
      }`}
    >
      {!isHydrated ? (
        <div className="flex items-center justify-center h-32">
          <div className="text-gray-500">Loading...</div>
        </div>
      ) : (
        <>
          {step !== 5 && (
            <Title
              tag='h3'
              text={
                firstStepData?.isInvitedUser
                  ? 'Verify Email'
                  : step === 1
                    ? 'Sign Up Today'
                    : step === 2
                      ? 'Verify Email'
                      : step === 3
                        ? 'Tell us about yourself'
                        : step === 4
                          ? 'Tell us about your business'
                          : 'Verify Email'
              }
              className={`mb-6 !text-[28px] font-semibold !leading-[34px] ${
                step === 2 ? 'mb-3 text-left sm:text-center' : 'text-left'
              }`}
            />
          )}

          {step === 2 && (
            <p className='mb-4 text-left text-[#212121] sm:text-center'>
              Enter code sent to your email address to verify email.
            </p>
          )}

          {step === 1 ? (
            <SignupFormFirst moveToSecondStep={handleFirstStepSubmit} />
          ) : step === 2 ? (
            <OTPForm
              firstStepData={firstStepData}
              type={'signup'}
              isInvitedUser={firstStepData.isInvitedUser}
              invitationData={firstStepData.invitationData}
              onOTPVerified={handleOTPVerified}
            />
          ) : step === 3 ? (
            <SignupFormSecond
              firstStepData={firstStepData}
              moveToThirdStep={handleSecondStepSubmit}
              showNameForm={true}
            />
          ) : step === 4 ? (
            <SignupFormSecond
              firstStepData={firstStepData}
              secondStepData={secondStepData}
              moveToThirdStep={handleThirdStepSubmit}
              showCompanyForm={true}
            />
          ) : null}
        </>
      )}
    </div>
  )
}
