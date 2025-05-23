import React from 'react'
import { Handle, Position, EdgeProps, NodeProps } from 'reactflow'

// Trigger Node
export const TriggerNode = ({ data }: NodeProps) => {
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
    <div className='w-[400px] overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm'>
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

// Rule Node
export const RuleNode: React.FC<NodeProps> = ({ data }) => (
  <div className='w-[400px] overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm'>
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

// Action Node
export const ActionNode: React.FC<NodeProps> = ({ data }) => (
  <div className='w-[400px] overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm'>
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

// Exit Node
export const ExitNode: React.FC<NodeProps> = () => (
  <div className='flex w-[120px] items-center gap-2 rounded-md border border-gray-200 bg-gray-100 px-4 py-3 shadow-sm'>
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
    <span className='font-medium text-gray-700'>Exit</span>
    <Handle
      type='target'
      position={Position.Top}
      style={{ top: -8, background: '#ddd', width: 16, height: 16 }}
    />
  </div>
)

// Edge
export const CustomEdge: React.FC<EdgeProps> = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY
}) => {
  const centerX = (sourceX + targetX) / 2
  const centerY = (sourceY + targetY) / 2

  return (
    <>
      <path
        id={id}
        d={`M${sourceX},${sourceY} L${targetX},${targetY}`}
        stroke='#CBD5E1'
        strokeWidth={2}
        fill='none'
      />
      {/* Larger plus button with a bigger hit area */}
      <svg
        x={centerX - 25}
        y={centerY - 25}
        width='50'
        height='50'
        viewBox='0 0 40 40'
        className='edge-button'
      >
        <circle
          cx='20'
          cy='20'
          r='20'
          fill='#2563EB'
          className='cursor-pointer'
        />
        <path d='M12,20 L28,20 M20,12 L20,28' stroke='white' strokeWidth={4} />
      </svg>
    </>
  )
}
