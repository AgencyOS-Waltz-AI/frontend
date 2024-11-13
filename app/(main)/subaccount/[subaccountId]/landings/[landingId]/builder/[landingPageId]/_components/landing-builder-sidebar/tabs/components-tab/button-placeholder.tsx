import { BuilderBtns } from '@/types/projectTypes'
import { CircleArrowRight } from 'lucide-react'
import React from 'react'

// type Props = {}

// const ButtonPlaceholder = (props: Props) => {
const ButtonPlaceholder = () => {
  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }
  return (
    <div
      data-testid='button-placeholder'
      draggable
      onDragStart={e => handleDragStart(e, 'button')}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      <CircleArrowRight size={40} className='text-muted-foreground' />
    </div>
  )
}

export default ButtonPlaceholder
