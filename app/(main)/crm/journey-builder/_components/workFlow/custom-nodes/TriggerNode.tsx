'use client'
import React, { useState } from 'react'
import { Handle, Position, NodeProps, Node, Edge } from 'reactflow'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import Image from 'next/image'
import { ToolTip } from './TootlTip'
import { handleDeleteHelper } from '../helpers'
// import { handleDuplicateHelper } from '../helpers'
// import { edgeServerPages } from 'next/dist/build/webpack/plugins/pages-manifest-plugin'

export const TriggerNode = ({ data, id }: NodeProps) => {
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
    const currentNode = nodes.find(node => node.id === id)
    if (!currentNode) return

    // Find existing trigger nodes
    const existingTriggers = nodes.filter(n => n.type === 'triggerNode')
    const lastTrigger = existingTriggers[existingTriggers.length - 1]

    if (lastTrigger) {
      // Find the target node of the last trigger
      const lastTriggerEdge = edges.find(e => e.source === lastTrigger.id)
      if (!lastTriggerEdge) return

      // Create new trigger node to the right of the last trigger
      const triggerNode: Node = {
        ...currentNode,
        id: `${currentNode.id}-copy-${Date.now()}`,
        position: {
          x: lastTrigger.position.x + 450, // 400px width + 50px gap
          y: lastTrigger.position.y
        }
      }

      // Create edge connecting to the target node
      const edge: Edge = {
        id: `edge-${triggerNode.id}-${lastTriggerEdge.target}`,
        source: triggerNode.id,
        target: lastTriggerEdge.target,
        type: 'customEdge'
      }

      setNodes(nds => [...nds, triggerNode])
      setEdges(eds => [...eds, edge])
      setSelectedNode(triggerNode)
      setShowTooltip(false)
      return
    }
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

  if (data?.isPlaceholder) {
    return (
      <div
        style={{
          width: '400px',
          height: '100px',
          borderRadius: '12px',
          backgroundColor: '#FDE9E4',
          border: '2px solid #F9B6A3',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        onClick={handleClick}
      >
        <div
          style={{
            color: '#FE6434',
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
      className='relative w-[400px] cursor-pointer overflow-visible rounded-lg border border-gray-200 bg-white shadow-md'
    >
      <div className='flex'>
        <div className='flex w-[70px] items-center justify-center bg-[#E5FCFF] py-6'>
          <Image src={data?.icon} alt={data?.label} width={25} height={25} />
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
