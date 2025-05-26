'use client'
import React from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
export const TriggerNode = ({ data, id }: NodeProps) => {
  const { setSelectedNode } = useJourney()
  const handleClick = () => {
    setSelectedNode({
      id,
      type: 'triggerNode',
      data,
      position: { x: 0, y: 0 }
    })
  }

  if (data.isPlaceholder) {
    return (
      <div
        style={{
          width: '400px',
          height: '100px',
          borderRadius: '12px',
          backgroundColor: 'rgba(224, 231, 255, 0.7)',
          border: '2px dashed #3b82f6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        onClick={handleClick}
      >
        <div
          style={{
            color: '#3b82f6',
            fontSize: '32px',
            fontWeight: 'normal',
            textAlign: 'center'
          }}
        >
          {data.label}
        </div>
        <Handle
          type='target'
          position={Position.Top}
          style={{ visibility: 'hidden' }}
        />
        <Handle
          type='source'
          position={Position.Bottom}
          style={{ visibility: 'hidden' }}
        />
      </div>
    )
  }
  return (
    <div
      onClick={handleClick}
      className='w-[400px] cursor-pointer overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm'
    >
      <div className='flex'>
        <div className='flex w-[70px] items-center justify-center bg-[#FEF1F5] py-6'>
          <svg
            width='28'
            height='28'
            viewBox='0 0 28 28'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M16.5 7C16.5 9.76142 14.2614 12 11.5 12C8.73858 12 6.5 9.76142 6.5 7C6.5 4.23858 8.73858 2 11.5 2C14.2614 2 16.5 4.23858 16.5 7Z'
              fill='#9E1D4C'
            />
            <path
              d='M19.5 8.25C19.9142 8.25 20.25 8.58579 20.25 9V10.25H21.5C21.9142 10.25 22.25 10.5858 22.25 11C22.25 11.4142 21.9142 11.75 21.5 11.75H20.25V13C20.25 13.4142 19.9142 13.75 19.5 13.75C19.0858 13.75 18.75 13.4142 18.75 13V11.75H17.5C17.0858 11.75 16.75 11.4142 16.75 11C16.75 10.5858 17.0858 10.25 17.5 10.25H18.75V9C18.75 8.58579 19.0858 8.25 19.5 8.25Z'
              fill='#9E1D4C'
            />
            <path
              d='M11.5 22C15.9183 22 19.5 19.9853 19.5 17.5C19.5 15.0147 15.9183 13 11.5 13C7.08172 13 3.5 15.0147 3.5 17.5C3.5 19.9853 7.08172 22 11.5 22Z'
              fill='#9E1D4C'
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
