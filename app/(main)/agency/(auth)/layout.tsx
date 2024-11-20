import React from 'react'
import Image from 'next/image'
import placeholderImage from '@/public/images/landingCardPlaceholder.png'
import Title from '@/components/ui/Title'
// import Header from '@/components/shared/Header/Header'

export default function AuthLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full flex-col'>
      {/* <Header /> */}
      <div className='flex h-full w-full'>
        <div className='w-[48%] bg-[#F5F5F5] p-[60px] py-[120px]'>
          <div className='float-right h-full max-w-[550px]'>
            <Title
              className='text-ui-darkGray'
              tag='h1'
              text='Experience the Future of Landing Pages with AI'
            />
            <div className='relative h-[250px] w-[500px]'>
              <Image
                src={placeholderImage.src}
                alt='Experience the Future of Landing Pages with AI'
                className='mt-[30px] object-cover'
                fill
                sizes='(max-width: 500px) 100vw'
              />
            </div>
          </div>
        </div>
        <div className='flex-1 p-[60px] py-[120px]'>{children}</div>
      </div>
    </div>
  )
}
