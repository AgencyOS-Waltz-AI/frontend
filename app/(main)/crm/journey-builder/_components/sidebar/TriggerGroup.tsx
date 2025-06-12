import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { ItemCard } from './ItemCard'

interface TriggerGroupProps {
  title: string
  items: Array<{
    id: string
    label: string
    type: 'triggerNode' | 'ruleNode' | 'actionNode' | 'exitNode'
    icon: string
  }>
  initialExpanded?: boolean
}

export const TriggerGroup = ({
  title,
  items,
  initialExpanded = true
}: TriggerGroupProps) => {
  const [expanded, setExpanded] = useState(initialExpanded)

  return (
    <div className={`${title !== 'CONTACT' ? 'mt-4' : 'mb-4'}`}>
      <div
        className='mb-2 flex cursor-pointer items-center justify-between font-medium text-gray-700'
        onClick={() => setExpanded(!expanded)}
      >
        <span className='text-[12px] font-medium text-[#646363]'>{title}</span>
        {expanded ? (
          <ChevronUp className='h-5 w-5' />
        ) : (
          <ChevronDown className='h-5 w-5' />
        )}
      </div>
      {expanded && (
        <ul className='space-y-3'>
          {items.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </ul>
      )}
    </div>
  )
}
