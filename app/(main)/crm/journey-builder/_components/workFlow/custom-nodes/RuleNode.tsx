'use client'
import React, { useState } from 'react'
import { Handle, Position, NodeProps, Node, Edge } from 'reactflow'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import Image from 'next/image'
import { ToolTip } from './TootlTip'
import { handleDeleteHelper, handleDuplicateHelper } from '../helpers'
export const RuleNode: React.FC<NodeProps> = ({ data, id }) => {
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

    // Check if this is a branching node (if/ab split)
    const isBranchingNode =
      currentNode.data?.label?.toLowerCase().includes('if') ||
      currentNode.data?.label?.toLowerCase().includes('ab split') ||
      currentNode.data?.label?.toLowerCase().includes('a/b split')

    if (!isBranchingNode) {
      handleDuplicateHelper(
        id,
        nodes,
        edges,
        setNodes,
        setEdges,
        setShowTooltip
      )
      setShowTooltip(false)
      return
    }

    // Find all outgoing edges from this rule node
    const outgoingEdges = edges.filter(edge => edge.source === id)

    // Find the yes and no paths
    const yesEdge = outgoingEdges.find(
      edge => edge.data?.branchType === 'yes' || edge.data?.branchType === 'a'
    )
    const noEdge = outgoingEdges.find(
      edge => edge.data?.branchType === 'no' || edge.data?.branchType === 'b'
    )

    const newNode: Node = {
      ...currentNode,
      id: `${currentNode.id}-copy-${Date.now()}`,
      position: {
        x: currentNode.position.x,
        y: currentNode.position.y + 200
      }
    }

    // Create a new exit node for the no path
    const newExitNode: Node = {
      id: `exit-${Date.now()}`,
      type: 'exitNode',
      position: {
        x: currentNode.position.x + 200,
        y: currentNode.position.y + 200
      },
      data: {
        label: 'Exit',
        icon: '/icons/exit.svg'
      }
    }

    const newEdges: Edge[] = []

    // If we have a yes path, connect original yes to new node's yes
    if (yesEdge) {
      // Update original yes edge to point to new node
      setEdges(prevEdges =>
        prevEdges.map(edge =>
          edge.id === yesEdge.id ? { ...edge, target: newNode.id } : edge
        )
      )

      // Create new yes edge from new node to original target
      newEdges.push({
        id: `edge-${newNode.id}-${yesEdge.target}`,
        source: newNode.id,
        target: yesEdge.target,
        type: 'customEdge',
        data: {
          ...yesEdge.data,
          branchType: yesEdge.data?.branchType
        }
      })
    }

    // If we have a no path, create new no edge from new node to new exit node
    if (noEdge) {
      newEdges.push({
        id: `edge-${newNode.id}-${newExitNode.id}`,
        source: newNode.id,
        target: newExitNode.id,
        type: 'customEdge',
        data: {
          ...noEdge.data,
          branchType: noEdge.data?.branchType
        }
      })
    }

    setNodes(prevNodes => [...prevNodes, newNode, newExitNode])
    setEdges(prevEdges => [...prevEdges, ...newEdges])
    setShowTooltip(false)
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
      saveToHistory
    )
  }

  return (
    <div
      className='w-[400px] cursor-pointer overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md'
      onClick={handleClick}
    >
      <div className='flex'>
        <div className='flex w-[60px] items-center justify-center bg-[#FFF0B3] py-4'>
          <Image src={data?.icon} alt={data?.label} width={25} height={25} />
        </div>
        <div className='flex-1'>
          <div className='flex items-center justify-between p-4'>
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
          <div className='p-4 text-sm text-gray-500'>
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
