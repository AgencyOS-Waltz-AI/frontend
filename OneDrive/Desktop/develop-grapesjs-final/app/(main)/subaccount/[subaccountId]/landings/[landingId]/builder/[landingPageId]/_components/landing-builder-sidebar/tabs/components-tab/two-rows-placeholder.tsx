import { BuilderBtns } from '@/types/projectTypes'
import React from 'react'

// type Props = {}

// const TwoRowsPlaceholder = (props: Props) => {
const TwoRowsPlaceholder = () => {
  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }
  return (
    <div
      data-testid='tworows-placeholder'
      draggable
      onDragStart={e => handleDragStart(e, '2Row')}
      className='flex h-14 w-14 gap-[4px] rounded-lg bg-muted/70 p-2'
    >
      <div className='h-full w-full rounded-sm border-[1px] border-dashed border-muted-foreground/50 bg-muted'></div>
      <div className='h-full w-full rounded-sm border-[1px] border-dashed border-muted-foreground/50 bg-muted'></div>
    </div>
  )
}

export default TwoRowsPlaceholder
