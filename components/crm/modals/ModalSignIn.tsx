'use client'

import SigninForm from '@/components/pages/auth/signin/SigninForm'
import Modal from '@/components/shared/Modal'
import { useState } from 'react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function SigninModal({ onClose, openSignupModal }: any) {
  const [isOTPScreen, setOTPScreen] = useState<boolean>(false)

  const handleGoToOTP = () => {
    setOTPScreen(true)
  }

  return (
    <Modal title='Sign In Today' onClose={onClose}>
      {/* <Title
                    tag='h3'
                    text='Sign In'
                    className='-mb-6 text-left !text-[28px] font-semibold !leading-[34px]'
                /> */}
      {/* <div className='flex items-center justify-center gap-2 text-center'>
        <p className='text-gray-500'>Don&apos;t have an account ?</p>
        <Link
          href={'/agency/signup'}
          className='text-sm font-medium text-ui-black underline'
        >
          Sign up
        </Link>
      </div> */}
      <SigninForm
        isOTPScreen={isOTPScreen}
        handleGoToOTP={handleGoToOTP}
        type={'modal'}
        openSignupModal={openSignupModal}
      />
      {/* {!isOTPScreen && <AuthButtonsList />} */}
    </Modal>
  )
}
