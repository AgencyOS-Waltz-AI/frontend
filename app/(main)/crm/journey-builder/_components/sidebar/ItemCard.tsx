import React from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'

interface ItemCardProps {
  item: {
    id: string
    label: string
    icon: JSX.Element
    type: 'triggerNode' | 'actionNode' | 'ruleNode' | 'exitNode' // Add type property
  }
}

export const ItemCard = ({ item }: ItemCardProps) => {
  const { setIsDragging, selectedItem, setSelectedItem } = useJourney()

  // Handle drag start
  const onDragStart = (event: React.DragEvent) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify(item))
    event.dataTransfer.effectAllowed = 'move'
    setIsDragging(true)
  }

  // Handle drag end
  const onDragEnd = () => {
    setIsDragging(false)
  }

  // Handle click
  const onClick = () => {
    if (selectedItem?.id === item.id) {
      setSelectedItem(null)
    } else {
      setSelectedItem(item)
    }
  }

  const isSelected = selectedItem?.id === item.id

  return (
    <li
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onClick}
      className={`flex cursor-pointer items-center justify-between rounded-lg border ${
        isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
      } px-4 py-3 shadow-sm hover:bg-gray-50`}
    >
      <div className='flex items-center gap-3'>
        {item.icon}
        <span className='font-medium'>{item.label}</span>
      </div>
      <div className='text-gray-400'>
        <svg
          width='20'
          height='20'
          viewBox='0 0 24 24'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <circle cx='5' cy='12' r='2' fill='currentColor' />
          <circle cx='12' cy='12' r='2' fill='currentColor' />
          <circle cx='19' cy='12' r='2' fill='currentColor' />
        </svg>
      </div>
    </li>
  )
}
