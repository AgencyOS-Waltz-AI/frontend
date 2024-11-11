'use client'

import { IconFacebook, IconGoogle, IconLinkedin } from '@/components/icons'
import ExternalAuthButton from './ExternalAuthButton'
import { signInWithPlatform } from '@/app/(main)/agency/(auth)/actions'
import { LoginProviders } from '@/types/projectTypes'

const AuthButtonsList = () => {
  return (
    <>
      <div className='mt-4 flex items-center'>
        <div className='w-full border-t border-[#F0F2F5]' />
        <div className='px-2 text-sm text-[#667185]'>Or</div>
        <div className='w-full border-t border-[#F0F2F5]' />
      </div>
      <div className='mt-5 flex w-full flex-col gap-3'>
        <ExternalAuthButton
          platformName={'Google'}
          onClick={() => signInWithPlatform(LoginProviders.GOOGLE)}
          icon={IconGoogle}
        />
        <ExternalAuthButton
          platformName={'Facebook'}
          onClick={() => signInWithPlatform(LoginProviders.FACEBOOK)}
          icon={IconFacebook}
        />
        <ExternalAuthButton
          platformName={'Linkedin'}
          onClick={() => signInWithPlatform(LoginProviders.LINKEDIN)}
          icon={IconLinkedin}
        />
      </div>
    </>
  )
}

export default AuthButtonsList
