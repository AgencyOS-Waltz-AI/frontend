import Title from '@/components/ui/Title'
import React from 'react'
import { PropsWithChildren } from 'react'

type Props = {
  title: string
  description: string
}

export const PageHeader = ({
  title,
  description,
  children
}: PropsWithChildren<Props>) => {
  return (
    <div className='flex items-center justify-between border-b border-gray-200 pb-5 flex-wrap gap-4'>
      <HeaderContent title={title} description={description} />
      {children}
    </div>
  )
}

export default PageHeader

const HeaderContent = ({ title, description }: Props) => (
  <div>
    <Title
      tag='h5'
      text={title}
      className='font-inter text-[32px] font-bold leading-[40px] text-[#1D2126]'
    />
    <h3 className='font-inter mt-1 text-[14px] font-normal leading-[22px] text-[#5C6167]'>
      {description}{' '}
    </h3>
  </div>
)
