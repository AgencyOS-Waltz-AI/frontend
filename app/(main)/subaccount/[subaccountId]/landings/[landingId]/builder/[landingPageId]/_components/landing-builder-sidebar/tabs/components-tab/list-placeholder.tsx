import { BuilderBtns } from '@/types/projectTypes'
import { ListIcon } from 'lucide-react'
import React from 'react'

// type Props = {}

// const ListPlaceholder = (props: Props) => {
const ListPlaceholder = () => {
  const handleDragState = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  return (
    <div
      data-testid='list-placeholder'
      draggable
      onDragStart={e => handleDragState(e, 'list')}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      <ListIcon size={40} className='text-muted-foreground' />
    </div>
  )
}

export default ListPlaceholder
