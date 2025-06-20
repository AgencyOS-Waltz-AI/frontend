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
    <div className='flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-5'>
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
      className='font-inter text-2xl font-bold text-gray-900'
    />
    <h3 className='font-inter mt-1 text-sm font-normal text-gray-500'>
      {description}{' '}
    </h3>
  </div>
)
