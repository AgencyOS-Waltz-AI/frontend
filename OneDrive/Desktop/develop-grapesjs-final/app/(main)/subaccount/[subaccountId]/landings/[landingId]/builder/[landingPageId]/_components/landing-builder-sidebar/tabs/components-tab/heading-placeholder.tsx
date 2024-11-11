import { BuilderBtns } from '@/types/projectTypes'
import { HeadingIcon } from 'lucide-react'
import React from 'react'

// type Props = {}

// const HeadingPlaceholder = (props: Props) => {
const HeadingPlaceholder = () => {
  const handleDragState = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  return (
    <div
      data-testid='heading-placeholder'
      draggable
      onDragStart={e => {
        handleDragState(e, 'heading')
      }}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      <HeadingIcon size={40} className='text-muted-foreground' />
    </div>
  )
}

export default HeadingPlaceholder
