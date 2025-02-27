'use client'

import React from 'react'
import Image from 'next/image'
// import placeholderImage from '@/public/images/landingCardPlaceholder.png'
// import placeholderImage from '@/public/images/authloginsignup.png'
import signupImage from '@/public/images/SignUp.png'
import signinImage from '@/public/images/SignIn.png'
import { usePathname, useSearchParams } from 'next/navigation'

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
  const hasOtpParam = searchParams.get('step') === 'otp'


  const overlayText = {
    title: 'Experience the Future of marketing with Waltz-AI',
    subtitle:
      'Unlock the power of AI-driven marketing with Waltz-AI. Create and optimize landing pages that boost conversions and personalize content based on real-time user insights. Say goodbye to guesswork and take your marketing to the next level—faster, smarter, and more effective'
  }

  const showRightPanel = !isPasswordRecovery && !hasOtpParam && !isInviteMembers && !isPricing


  return (
    <div className='flex min-h-screen flex-col'>
      <div className='flex min-h-screen w-full'>
        {/* <div> */}
        {/* <div className='mb-6 flex items-center justify-start gap-2 fixed mt-6 ml-16'> */}
        <div className='fixed mb-6 ml-[31px] mt-6 flex items-center justify-start gap-2 sm:ml-16'>
          <Image
            src='/images/header-logo.png'
            alt='Waltz AI'
            width={40}
            height={40}
            className='flex-shrink-0'
          />
          <span className='text-xl font-medium'>Waltz AI</span>
        </div>
        <div className={`flex flex-1 items-start justify-center overflow-x-auto h-screen hide-scrollbar ${
          !isInviteMembers ? 'pt-[120px] pb-[60px]' : ''
        }`}>
          {children}
        </div>
        {/* </div> */}
        {showRightPanel &&(
          <div className='relative h-screen w-[40%]'>
            <Image
              src={isSignup ? signupImage.src : signinImage.src}
              alt='Experience the Future of marketing with Waltz-AI'
              className='!static'
              fill
              sizes='(max-width: 624px) 100vw'
              priority
            />
            <div className='absolute inset-0 flex flex-col justify-end px-12 pb-20 text-white bg-black/30'>
              <h2 className='font-figtree text-[40px] font-semibold leading-[48px] mb-4'>
                {overlayText.title}
              </h2>
              <p className='font-inter text-base font-normal leading-6'>
                {overlayText.subtitle}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
