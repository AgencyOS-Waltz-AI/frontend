'use client'

import React from 'react'
import Image from 'next/image'
// import placeholderImage from '@/public/images/landingCardPlaceholder.png'
// import placeholderImage from '@/public/images/authloginsignup.png'
import signupImage from '@/public/images/SignUp.png'
import signinImage from '@/public/images/SignIn.png'
import { usePathname, useSearchParams } from 'next/navigation'
import InviteRightSide from '@/components/pages/auth/InviteRightSide'

// import Title from '@/components/ui/Title'
// import Header from '@/components/shared/Header/Header'

export default function AuthLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const isSignup = pathname.includes('/signup')
  const isPasswordRecovery = pathname.includes('/password-recovery')
  const isInviteMembers = pathname.includes('/invite-members')
  const isPricing = pathname.includes('/pricing')
  const isPaymentCheckout = pathname.includes('/payment-checkout')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const hasOtpParam = searchParams.get('step') === 'otp'

  const overlayText = {
    title: 'Experience the Future of marketing with Waltz-AI',
    subtitle:
      'Unlock the power of AI-driven marketing with Waltz-AI. Create and optimize landing pages that boost conversions and personalize content based on real-time user insights. Say goodbye to guesswork and take your marketing to the next level—faster, smarter, and more effective'
  }

  const showRightPanel =
    !isPasswordRecovery && !isInviteMembers && !isPricing && !isPaymentCheckout

  return (
    <div className='flex min-h-screen flex-col'>
      <div className='flex min-h-screen w-full'>
        <div className={`fixed mb-6  mt-6 flex items-center justify-start gap-2 ${
            isPaymentCheckout ? 'sm:ml-[100px] ml-[31px]' : 'sm:ml-16 ml-[31px]'}`}>
          <Image
            src='/images/waltzlogo.svg'
            alt='Waltz AI'
            width={108}
            height={40}
            // className='md:w-[150px] md:h-[40px] h-[30px] w-[108px] flex-shrink-0'
            className='h-[40px] w-[150px] flex-shrink-0'
            style={{ objectFit: 'contain' }}
            priority
          />
          {/* <span className='text-2xl font-bold uppercase tracking-normal'>WALTZ AI</span> */}
        </div>
        <div
          className={`hide-scrollbar flex h-screen flex-1 items-start justify-center overflow-x-auto ${
            isPaymentCheckout ? '' : 'pb-[60px] pt-[120px]'
          }`}
        >
          {children}
        </div>
        {showRightPanel && (
          <div className='relative hidden h-screen w-[40%] sm:block'>
            {isInviteMembers ? (
              <InviteRightSide />
            ) : (
              <>
                <Image
                  src={isSignup ? signupImage.src : signinImage.src}
                  alt='Experience the Future of marketing with Waltz-AI'
                  className='!static'
                  fill
                  sizes='(max-width: 624px) 100vw'
                  priority
                />
                <div className='absolute inset-0 flex flex-col justify-end bg-black/30 px-12 pb-20 text-white'>
                  <h2 className='font-figtree mb-4 text-[40px] font-semibold leading-[48px]'>
                    {overlayText.title}
                  </h2>
                  <p className='font-inter text-base font-normal leading-6'>
                    {overlayText.subtitle}
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
