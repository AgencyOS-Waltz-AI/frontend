import { BuilderBtns } from '@/types/projectTypes'
import { Youtube } from 'lucide-react'
import React from 'react'

// type Props = {}

// const VideoPlaceholder = (props: Props) => {
const VideoPlaceholder = () => {
  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }
  return (
    <div
      data-testid='video-placeholder'
      draggable
      onDragStart={e => handleDragStart(e, 'video')}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      <Youtube size={40} className='text-muted-foreground' />
    </div>
  )
}

export default VideoPlaceholder
