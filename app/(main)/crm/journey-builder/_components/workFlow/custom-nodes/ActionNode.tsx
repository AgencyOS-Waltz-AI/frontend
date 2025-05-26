'use client'
import React from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
export const ActionNode: React.FC<NodeProps> = ({ data, id }) => {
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
        <div className='flex w-[70px] items-center justify-center bg-[#F0F4FF] py-6'>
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
              d='M2.5 6C2.5 4.34315 3.84315 3 5.5 3H19.5C21.1569 3 22.5 4.34315 22.5 6V18C22.5 19.6569 21.1569 21 19.5 21H5.5C3.84315 21 2.5 19.6569 2.5 18V6ZM5.5 5C4.94772 5 4.5 5.44772 4.5 6V6.33105L12.5 11.4916L20.5 6.33105V6C20.5 5.44772 20.0523 5 19.5 5H5.5ZM20.5 8.99481L13.3994 13.6079C12.8819 13.9372 12.1181 13.9372 11.6006 13.6079L4.5 8.9948V18C4.5 18.5523 4.94772 19 5.5 19H19.5C20.0523 19 20.5 18.5523 20.5 18V8.99481Z'
              fill='#2240B4'
            />
          </svg>
        </div>
        <div className='flex-1'>
          <div className='flex items-center justify-between p-2'>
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
          <div className='p-2 text-sm text-gray-500'>
            {data.details || 'Filter details here'}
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
