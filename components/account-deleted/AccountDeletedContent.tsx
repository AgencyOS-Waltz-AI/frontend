'use client'

import { useRouter } from 'next/navigation'
import Button from '../ui/Button'
import Title from '../ui/Title'
import Image from 'next/image'
import Link from 'next/link'

const AccountDeletedContent = () => {
  const router = useRouter()

  const goToSignUp = () => {
    router.push('/agency/signin')
  }

  return (
    <div className='flex h-screen flex-col items-center justify-center'>
      <Link
        href={'/agency/signup'}
        className='fixed left-4 top-6 flex items-center justify-start gap-2 sm:left-16'
      >
        <Image
          src='/images/header-logo.png'
          alt='Waltz AI'
          width={40}
          height={40}
          className='flex-shrink-0'
        />
        <span className='text-2xl font-bold uppercase tracking-normal'>WALTZ AI</span>
      </Link>
      <div className='max-w-[440px] px-5 text-center'>
        <Title
          tag={'h1'}
          className='!text-[32px] font-semibold !leading-[40px]'
          text={'Your account has been successfully deleted'}
        />
        <p className='mt-4 text-neutral-900'>
          You can create a new account just in seconds
        </p>
        <Button
          onClick={goToSignUp}
          className='mt-6 w-full'
          variant={'plainBlue'}
          size='plain'
        >
          Create New Account!
        </Button>
      </div>
    </div>
  )
}

export default AccountDeletedContent
