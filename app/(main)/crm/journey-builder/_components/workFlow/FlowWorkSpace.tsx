'use client'

import React, { useRef, useEffect } from 'react'
import ReactFlow, { Background, Controls, BackgroundVariant } from 'reactflow'
import 'reactflow/dist/style.css'

// Custom Components
import {
  TriggerNode,
  RuleNode,
  ActionNode,
  ExitNode,
  CustomEdge
} from './CustomNodes'
import EmptyCanvas from './EmptyCanvas'
import { useFlowState } from '@/hooks/journey/useFlowState'
import { useEdgeInteractions } from '@/hooks/journey/useEdgeInterations'
import { useDragAndDrop } from '@/hooks/journey/useDragAndDrop'

// Register custom node types
const nodeTypes = {
  triggerNode: TriggerNode,
  ruleNode: RuleNode,
  actionNode: ActionNode,
  exitNode: ExitNode
}

// Register custom edge types
const edgeTypes = {
  customEdge: CustomEdge
}

const FlowWorkspace = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)

  // Use our custom hooks
  const {
    nodes,
    edges,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    reactFlowInstance,
    setReactFlowInstance,
    dropTargetEdge,
    setDropTargetEdge,
    edgeMidpoints,
    updateEdgeMidpoints,
    onConnect,
    resetEdgeStyles
  } = useFlowState()

  const { onEdgeClick } = useEdgeInteractions({
    setDropTargetEdge,
    setEdges
  })

  const { onDrop, onDragOver, onDragEnd } = useDragAndDrop({
    reactFlowInstance,
    nodes,
    edges,
    setNodes,
    setEdges,
    dropTargetEdge,
    edgeMidpoints,
    resetEdgeStyles
  })

  // Update edge midpoints when nodes or edges change
  useEffect(() => {
    updateEdgeMidpoints()
  }, [nodes, edges, updateEdgeMidpoints])

  return (
    <div
      className='relative h-full flex-1'
      ref={reactFlowWrapper}
      onDragEnd={onDragEnd}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onEdgeClick={onEdgeClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onInit={setReactFlowInstance}
        onDrop={event => onDrop(event, reactFlowWrapper)}
        onDragOver={onDragOver}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        minZoom={0.2}
        maxZoom={4}
        nodesDraggable={false}
        style={{ width: '100%', height: '100%' }}
      >
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        <Controls />
      </ReactFlow>

      {/* Render empty state outside ReactFlow but inside wrapper when no nodes exist */}
      {nodes.length === 0 && <EmptyCanvas />}
    </div>
  )
}

export default FlowWorkspace
