import { BuilderBtns } from '@/types/projectTypes'
import { Link2Icon } from 'lucide-react'
import React from 'react'

// type Props = {}

// const LinkPlaceholder = (props: Props) => {
const LinkPlaceholder = () => {
  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }
  return (
    <div
      data-testid='link-placeholder'
      draggable
      onDragStart={e => handleDragStart(e, 'link')}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      <Link2Icon size={40} className='text-muted-foreground' />
    </div>
  )
}

export default LinkPlaceholder
