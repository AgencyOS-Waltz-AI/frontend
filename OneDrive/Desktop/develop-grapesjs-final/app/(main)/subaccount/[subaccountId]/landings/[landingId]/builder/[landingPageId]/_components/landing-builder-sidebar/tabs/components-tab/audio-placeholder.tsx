import { BuilderBtns } from '@/types/projectTypes'
import { FileMusic } from 'lucide-react'
import React from 'react'

// type Props = {}

// const AudioPlaceholder = (props: Props) => {
const AudioPlaceholder = () => {
  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }
  return (
    <div
      data-testid='audio-placeholder'
      draggable
      onDragStart={e => handleDragStart(e, 'audio')}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      <FileMusic size={40} className='text-muted-foreground' />
    </div>
  )
}

export default AudioPlaceholder
