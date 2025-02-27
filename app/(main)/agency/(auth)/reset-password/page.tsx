'use client'

import PasswordResetForm from '@/components/pages/reset-password/PasswordResetForm'
import Title from '@/components/ui/Title'

const PasswordResetEmailForm = () => {
  return (
    <div className='w-full px-[26px] -mt-[100px] sm:mt-0 sm:px-0 sm:max-w-[410px]'>
      <Title
        tag='h3'
        text='Reset Password'
        className='mb-3 text-left sm:text-center !text-[28px] font-semibold !leading-[34px]'
      />
      <div className='flex items-center justify-center gap-2 text-center'></div>
      <PasswordResetForm />
    </div>
  )
}

export default PasswordResetEmailForm
