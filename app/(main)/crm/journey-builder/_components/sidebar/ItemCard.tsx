import React from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import Image from 'next/image'

interface ItemCardProps {
  item: {
    id: string
    label: string
    icon: string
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
        <Image src={item.icon} alt={item.label} width={25} height={25} />
        <span className='text-base font-semibold'>{item.label}</span>
      </div>

      <div className='text-[#5C6167]'>
        <Image src='/images/dragIcon.svg' width={8} height={8} alt='Icon' />
      </div>
    </li>
  )
}
