'use client'
import React from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
export const RuleNode: React.FC<NodeProps> = ({ data, id }) => {
  const { setSelectedNode } = useJourney()
  const handleClick = () => {
    setSelectedNode({
      id,
      type: 'triggerNode',
      data,
      position: { x: 0, y: 0 }
    })
  }
  return (
    <div
      className='w-[400px] cursor-pointer overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm'
      onClick={handleClick}
    >
      <div className='flex'>
        <div className='flex w-[70px] items-center justify-center bg-[#FFF7EF] py-4'>
          <svg
            width='28'
            height='28'
            viewBox='0 0 28 28'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              fillRule='evenodd'
              clipRule='evenodd'
              d='M12.5 22C18.0228 22 22.5 17.5228 22.5 12C22.5 6.47715 18.0228 2 12.5 2C6.97715 2 2.5 6.47715 2.5 12C2.5 17.5228 6.97715 22 12.5 22ZM13.25 7C13.25 6.58579 12.9142 6.25 12.5 6.25C12.0858 6.25 11.75 6.58579 11.75 7V13C11.75 13.4142 12.0858 13.75 12.5 13.75H16.5C16.9142 13.75 17.25 13.4142 17.25 13C17.25 12.5858 16.9142 12.25 16.5 12.25H13.25V7Z'
              fill='#AF5F01'
            />
          </svg>
        </div>
        <div className='flex-1'>
          <div className='flex items-center justify-between p-4'>
            <h3 className='text-lg font-medium text-gray-800'>{data.label}</h3>
            <button className='text-gray-400 hover:text-gray-600'>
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
            </button>
          </div>
        </div>
      </div>
      <Handle
        type='target'
        position={Position.Top}
        style={{ top: -8, background: '#ddd', width: 16, height: 16 }}
      />
      <Handle
        type='source'
        position={Position.Bottom}
        style={{ bottom: -8, background: '#ddd', width: 16, height: 16 }}
      />
    </div>
  )
}
