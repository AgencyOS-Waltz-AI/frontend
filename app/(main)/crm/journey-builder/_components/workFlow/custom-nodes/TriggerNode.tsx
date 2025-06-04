'use client'
import React, { useState, useRef, useEffect } from 'react'
import { Handle, Position, NodeProps,Node,Edge } from 'reactflow'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import Image from 'next/image'
import { ToolTip } from './TootlTip'
import { handleDeleteHelper, handleDuplicateHelper } from '../helpers'
import { edgeServerPages } from 'next/dist/build/webpack/plugins/pages-manifest-plugin'

export const TriggerNode = ({ data, id }: NodeProps) => {
  const { setSelectedNode,nodes,setNodes,edges,setEdges } = useJourney()
  const [showTooltip, setShowTooltip] = useState(false)

  const handleClick = () => {
    setSelectedNode({
      id,
      type: 'triggerNode',
      data,
      position: { x: 0, y: 0 }
    })
  }

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation()
    handleDuplicateHelper(id, nodes, edges, setNodes, setEdges, setShowTooltip)
  }
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    handleDeleteHelper(id, nodes, edges, setNodes, setEdges, setShowTooltip)
  }
 


  if (data?.isPlaceholder) {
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
          {data?.label}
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
      className='relative w-[400px] cursor-pointer overflow-visible rounded-lg border border-gray-200 bg-white shadow-sm'
    >
      <div className='flex'>
        <div className='flex w-[70px] items-center justify-center bg-[#FEF1F5] py-6'>
          <Image 
            src={data?.icon}
            alt={data?.label}
            width={25}
            height={25}
          />
        </div>
        <div className='flex-1'>
          <div className='relative flex items-center justify-between p-2'>
            <h3 className='text-lg font-medium text-gray-800'>{data?.label}</h3>
            <button
              className='text-gray-400 hover:text-gray-600'
              onClick={e => {
                e.stopPropagation()
                setShowTooltip(prev => !prev)
              }}
            >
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

            {showTooltip && (
             <ToolTip onDuplicate={handleDuplicate} onDelete={handleDelete}/>
            )}
          </div>
          <div className='p-2 text-sm text-gray-500'>
            {data?.details || 'Filter details here'}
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
