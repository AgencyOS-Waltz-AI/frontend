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
import { getOneItem, deleteItem } from '@/lib/dexie'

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

    // Check if this is an OAuth user coming to company step
    const userData = localStorage.getItem('user')
    if (userData) {
      try {
        const user = JSON.parse(userData)
        const urlStep = urlParams.get('step')

        // If we have OAuth user data and we're on company step, set up for OAuth flow
        if (urlStep === 'company' && user.userInfo?.user?.email) {
          setStep(4)
          setIsActiveFlow(true)
          // Set some minimal first step data for OAuth users
          setFirstStepData({
            email: user.userInfo.user.email,
            firstName: user.userInfo.user.firstName,
            lastName: user.userInfo.user.lastName,
            isOAuthUser: true
          })
          return
        }
      } catch (error) {
        deleteItem('auth_data').catch(err => console.error('Failed to clear auth_data:', err))
        deleteItem('grapesEditor_content').catch(err => console.error('Failed to clear grapesEditor_content:', err))
      }
    }

    // If this is a fresh signup (not from pricing), clear any stale data
    // Only clear if we're starting at step 1 (fresh start)
    const currentStep = sessionStorage.getItem('signupStep')
    if (!currentStep || currentStep === '1') {
      // console.log('Fresh signup detected, clearing any stale data')
      sessionStorage.removeItem('companyData')
      // Don't clear signupStep and signupData here as they might be needed for resuming
    }

    onGetSignUpData()
  }, [])

  useEffect(() => {
    onGetSignUpData()
  }, [isHydrated])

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

    const fromPricingURL =
      new URLSearchParams(window.location.search).get('from') === 'pricing'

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
      const stepParam =
        newStep === 2
          ? 'otp'
          : newStep === 3
            ? 'name'
            : newStep === 4
              ? 'company'
              : ''
      if (stepParam) {
        window.history.replaceState(
          null,
          '',
          `/agency/signup?step=${stepParam}`
        )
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
      const fromPricingURL =
        new URLSearchParams(window.location.search).get('from') === 'pricing'

      // Save company data to sessionStorage for future reference
      const companyData = {
        companyName: data.companyName,
        industry: data.industry,
        employees: data.employees,
        aiUsageIntent: data.aiUsageIntent,
        businessRole: data.businessRole
      }
      sessionStorage.setItem('companyData', JSON.stringify(companyData))
      // console.log('Saved company data during navigation:', companyData)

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
          // console.log('Handling return to pricing flow...')
          // console.log('User data:', user)
          // console.log('Form data:', data)

          let agencyId = null
          // Try multiple sources for agencyId, including query parameter
          agencyId =
            urlParams.get('agencyId') || // From query parameter (new)
            data.agencyId ||
            user.userInfo?.user?.agencyId ||
            user.agencyUser?.agencyId ||
            user.agencyId

          // console.log('Found agencyId:', agencyId)

          if (agencyId) {
            // console.log(`Navigating back to pricing: /agency/${agencyId}/pricing`)
            router.push(`/agency/${agencyId}/pricing`)
          } else {
            // console.error('No agencyId found when redirecting back to pricing')
            // console.error('Available user data:', JSON.stringify(user, null, 2))
            // Try to extract from current URL as fallback
            const currentPath = window.location.pathname
            const agencyMatch = currentPath.match(/\/agency\/([^\/]+)/)
            if (agencyMatch) {
              const fallbackAgencyId = agencyMatch[1]
              // console.log('Using fallback agencyId from URL:', fallbackAgencyId)
              router.push(`/agency/${fallbackAgencyId}/pricing`)
            } else {
              // Last resort - show error message and reset button state
              // console.error('Could not determine agencyId for pricing redirect')
              alert('Error: Could not redirect to pricing. Please try again.')
              // We need to somehow communicate back to the form to reset the button state
              window.location.reload()
            }
          }
        } else {
          let agencyId =
            data.agencyId ||
            user.userInfo?.user?.agencyId ||
            user.agencyUser?.agencyId ||
            user.agencyId

          // Check if this is an OAuth user completing company info
          if (firstStepData?.isOAuthUser && user.agencyUser?.agencyId) {
            // OAuth user completing company info - redirect to pricing step (same as regular users)
            agencyId = user.agencyUser.agencyId

            // Save company data
            sessionStorage.setItem('companyData', JSON.stringify(companyData))

            // Store signup session data for consistency with regular flow
            sessionStorage.setItem('signupStep', '4')
            sessionStorage.setItem(
              'signupData',
              JSON.stringify({
                firstStepData,
                secondStepData,
                companyData: companyData
              })
            )

            // Redirect to pricing step (same as regular users)
            router.push(`/agency/${agencyId}/pricing`)
            return
          }

          if (agencyId) {
            // console.log('🎯 Signup: Navigating to pricing with agencyId:', agencyId)
            // console.log('🎯 Signup: User data from localStorage:', userData)
            // console.log('🎯 Signup: Response data:', data)

            sessionStorage.setItem('signupStep', '4')
            sessionStorage.setItem(
              'signupData',
              JSON.stringify({
                firstStepData,
                secondStepData,
                companyData: companyData // Add company data to the saved session data
              })
            )
            router.push(`/agency/${agencyId}/pricing`)
          } else {
            // console.error('🎯 Signup: No agencyId found in any location')
            // console.error('🎯 Signup: Available data:', {
            //   userData,
            //   formData: data,
            //   firstStepData,
            //   secondStepData
            // })
          }
        }
      } else {
        // console.error('No user data found in localStorage')
        setTimeout(() => {
          const delayedUserData = localStorage.getItem('user')
          if (delayedUserData) {
            handleThirdStepSubmit(data)
          } else {
            // console.error('Still no user data found - redirecting to step 1')
            setStep(1)
          }
        }, 1000)
      }
    } catch (error) {
      // console.error('Error in company form submission:', error)
      deleteItem('auth_data').catch(err => console.error('Failed to clear auth_data:', err))
      deleteItem('grapesEditor_content').catch(err => console.error('Failed to clear grapesEditor_content:', err))
      setStep(1)
    }
  }

  return (
    <div
      className={`w-full px-4 md:max-w-[480px] md:px-0 lg:max-w-[47%] ${
        step === 2 ? 'flex h-full flex-col sm:justify-center' : ''
      }`}
    >
      {!isHydrated ? (
        <div className='flex h-32 items-center justify-center'>
          <div className='text-gray-500'>Loading...</div>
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
                step === 2 ? 'mb-3 text-left' : 'text-left'
              }`}
            />
          )}

          {step === 2 && (
            <p className='mb-4 text-left text-[#212121]'>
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
