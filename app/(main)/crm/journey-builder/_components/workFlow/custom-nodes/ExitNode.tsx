'use client'
import React from 'react'
import { Handle, Position, NodeProps } from 'reactflow'

export const ExitNode: React.FC<NodeProps> = () => (
  <div className='flex w-[200px] items-center gap-2 rounded-md border border-gray-200 bg-[#ECEDEF] px-4 py-3 shadow-sm'>
    <svg
      width='22'
      height='22'
      viewBox='0 0 22 22'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M14 16V18C14 19.1046 13.1046 20 12 20H6C4.89543 20 4 19.1046 4 18V6C4 4.89543 4.89543 4 6 4H12C13.1046 4 14 4.89543 14 6V8M10 12H21M21 12L18 9M21 12L18 15'
        stroke='#6B7280'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
    <span className='font-medium text-gray-700'>End Journey</span>
    <Handle
      type='target'
      position={Position.Top}
      style={{ top: -8, background: '#ddd', width: 16, height: 16 }}
    />
  </div>
)
