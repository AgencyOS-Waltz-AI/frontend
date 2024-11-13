import { BuilderBtns } from '@/types/projectTypes'
import { TypeIcon } from 'lucide-react'
import React from 'react'

// type Props = {}

// const TextPlaceholder = (props: Props) => {
const TextPlaceholder = () => {
  const handleDragState = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  return (
    <div
      data-testid='text-placeholder'
      draggable
      onDragStart={e => {
        handleDragState(e, 'text')
      }}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      <TypeIcon size={40} className='text-muted-foreground' />
    </div>
  )
}

export default TextPlaceholder
