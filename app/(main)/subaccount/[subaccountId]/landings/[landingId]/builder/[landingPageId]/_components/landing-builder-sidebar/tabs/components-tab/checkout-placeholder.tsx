import { BuilderBtns } from '@/types/projectTypes'
import Image from 'next/image'
import React from 'react'

// type Props = {}

// const CheckoutPlaceholder = (props: Props) => {
const CheckoutPlaceholder = () => {
  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }
  return (
    <div
      data-testid='checkout-placeholder'
      draggable
      onDragStart={e => handleDragStart(e, 'paymentForm')}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      <Image
        src='/stripelogo.png'
        height={40}
        width={40}
        alt='stripe logo'
        className='object-cover'
      />
    </div>
  )
}

export default CheckoutPlaceholder
