import React, { useRef, useEffect } from 'react'
import ReactFlow, { Background, Controls, BackgroundVariant } from 'reactflow'
import 'reactflow/dist/style.css'
import { useAutoLayout } from '@/hooks/journey/auto-layout/useAutoLayout'

import { TriggerNode } from './custom-nodes/TriggerNode'
import { ActionNode } from './custom-nodes/ActionNode'
import { RuleNode } from './custom-nodes/RuleNode'
import { ExitNode } from './custom-nodes/ExitNode'
import { CustomEdge } from './custom-edge/CustomEdge'
import EmptyCanvas from './EmptyCanvas'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { useEdgeInteractions } from '@/hooks/journey/useEdgeInterations'
import { useDragAndDrop } from '@/hooks/journey/useDragAndDrop'

const nodeTypes = {
  triggerNode: TriggerNode,
  ruleNode: RuleNode,
  actionNode: ActionNode,
  exitNode: ExitNode
}

// const edgeTypes = {
//   customEdge: CustomEdge
// }

const customSpacing = {
  rankdir: 'TB',
  ranksep: 150,
  nodesep: 400,
  marginx: 150,
  marginy: 100,
  nodeWidth: 400,
  exitWidth: 120,
  branchSeparation: 400
}

const FlowWorkspace = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const { getLayoutedElements } = useAutoLayout(customSpacing)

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
    onConnect,
    resetEdgeStyles,
    setIsDragging
  } = useJourney()

  const { onEdgeClick } = useEdgeInteractions({
    setDropTargetEdge,
    setEdges
  })

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    setIsDragging(true)
  }

  const handleDragEnd = () => {
    setIsDragging(false)
    if (dropTargetEdge) {
      resetEdgeStyles()
    }
  }

  const {
    onDrop,
    onDragOver: originalDragOver,
    handleDropOnEdge
  } = useDragAndDrop({
    reactFlowInstance,
    nodes,
    edges,
    setNodes,
    setEdges,
    dropTargetEdge,
    edgeMidpoints,
    resetEdgeStyles
  })

  useEffect(() => {
    let isLayouting = false

    const applyLayout = async () => {
      if (isLayouting || nodes.length === 0) return

      isLayouting = true
      try {
        const { nodes: layoutedNodes, edges: layoutedEdges } =
          await getLayoutedElements(nodes, edges)

        setNodes([...layoutedNodes])
        setEdges([...layoutedEdges])
      } finally {
        isLayouting = false
      }
    }

    applyLayout()
  }, [nodes.length, edges.length])

  return (
    <div
      className='relative h-full flex-1'
      ref={reactFlowWrapper}
      onDragEnd={handleDragEnd}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onEdgeClick={onEdgeClick}
        nodeTypes={nodeTypes}
        edgeTypes={{
          customEdge: props => (
            <CustomEdge {...props} handleDropOnEdge={handleDropOnEdge} />
          )
        }}
        onInit={setReactFlowInstance}
        onDrop={event => {
          onDrop(event, reactFlowWrapper)
          setIsDragging(false)
        }}
        onDragOver={event => {
          handleDragOver(event)
          originalDragOver(event)
        }}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        minZoom={0.2}
        maxZoom={4}
        nodesDraggable={true}
        style={{ width: '100%', height: '100%' }}
      >
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        <Controls />
      </ReactFlow>

      {nodes.length === 0 && <EmptyCanvas />}
    </div>
  )
}

export default FlowWorkspace
