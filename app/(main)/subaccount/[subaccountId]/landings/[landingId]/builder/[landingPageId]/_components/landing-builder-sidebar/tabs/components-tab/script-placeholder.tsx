import { BuilderBtns } from '@/types/projectTypes'
import { Code } from 'lucide-react'
import React from 'react'

const ScriptPlaceholder = () => {
  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  return (
    <div
      data-testid='script-placeholder'
      draggable
      onDragStart={e => handleDragStart(e, 'script')}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      <Code size={40} className='text-muted-foreground' />
    </div>
  )
}

export default ScriptPlaceholder
