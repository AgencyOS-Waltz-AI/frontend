import { BuilderBtns } from '@/types/projectTypes'
import React from 'react'

// type Props = {}

// const FourColumnsPlaceholder = (props: Props) => {
const FourColumnsPlaceholder = () => {
  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  return (
    <div
      data-testid='fourols-placeholder'
      draggable
      onDragStart={e => handleDragStart(e, '4Col')}
      className='flex h-14 w-14 flex-col gap-[4px] rounded-lg bg-muted/70 p-2'
    >
      <div className='h-full w-full rounded-sm border-[1px] border-dashed border-muted-foreground/50 bg-muted'></div>
      <div className='h-full w-full rounded-sm border-[1px] border-dashed border-muted-foreground/50 bg-muted'></div>
      <div className='h-full w-full rounded-sm border-[1px] border-dashed border-muted-foreground/50 bg-muted'></div>
      <div className='h-full w-full rounded-sm border-[1px] border-dashed border-muted-foreground/50 bg-muted'></div>
    </div>
  )
}

export default FourColumnsPlaceholder
