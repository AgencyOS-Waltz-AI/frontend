'use client'
import React, { useState } from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import Image from 'next/image'
import { ToolTip } from './TootlTip'
import { handleDeleteHelper, handleDuplicateHelper } from '../helpers'
export const ActionNode: React.FC<NodeProps> = ({ data, id }) => {
  const { setSelectedNode, nodes, setNodes, edges, setEdges, saveToHistory } =
    useJourney()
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
    handleDeleteHelper(
      id,
      nodes,
      edges,
      setNodes,
      setEdges,
      setShowTooltip,
      saveToHistory,
      setSelectedNode
    )
  }
  return (
    <div
      className='w-[400px] cursor-pointer overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md'
      onClick={handleClick}
    >
      <div className='flex'>
        <div className='flex w-[70px] items-center justify-center bg-[#E5F1FF] py-6'>
          <Image src={data?.icon} alt={data?.label} width={25} height={25} />
        </div>
        <div className='flex-1'>
          <div className='flex items-center justify-between p-2'>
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
              <ToolTip onDuplicate={handleDuplicate} onDelete={handleDelete} />
            )}
          </div>
          {/* <div className='p-2 text-sm text-gray-500'>
            {data?.details || 'Filter details here'}
          </div> */}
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
