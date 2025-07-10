import React, { useRef, useEffect } from 'react'
import ReactFlow from 'reactflow'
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
import { useJourneyById } from '@/hooks/useJourneys'
import { useParams } from 'next/navigation'
import { formatNodes } from './helpers'

const nodeTypes = {
  triggerNode: TriggerNode,
  ruleNode: RuleNode,
  actionNode: ActionNode,
  exitNode: ExitNode
}

const customSpacing = {
  rankdir: 'TB',
  ranksep: 150,
  nodesep: 400,
  marginx: 150,
  marginy: 100,
  nodeWidth: 400,
  exitWidth: 200,
  branchSeparation: 400
}

const FlowWorkspace = () => {
  const params = useParams()
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const { getLayoutedElements } = useAutoLayout(customSpacing)

  const journeyId = params.journeyId as string
  const { data: journey, isLoading } = useJourneyById(journeyId)

  // console.log(journey)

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
    setIsDragging,
    setSelectedNode,
    setSelectedItem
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
    resetEdgeStyles,
    setSelectedNode,
    setSelectedItem
  })

  useEffect(() => {
    if (journey?.steps) {
      let { nodes: journeyNodes } = journey.steps
      const { edges: journeyEdges } = journey.steps

      // If there is no real trigger node, add the placeholder
      const hasRealTrigger = journeyNodes.some(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (node: any) =>
          node.type === 'triggerNode' && node.id !== 'trigger-placeholder'
      )
      // console.log('has real trigger: ', hasRealTrigger)

      if (!hasRealTrigger) {
        journeyNodes = [
          {
            id: 'trigger-placeholder',
            type: 'triggerNode',
            label: 'Add trigger here',
            nodeType: 'EXIT',
            icon: '',
            position: { x: 12, y: -138 },
            settings: { nodeId: 'trigger-placeholder' },
            next: {},
            data: { isPlaceholder: true, label: 'Add trigger here' }
          },
          ...journeyNodes
        ]
      }

      setNodes(formatNodes(journeyNodes))
      setEdges(journeyEdges)
    } else {
      setNodes([])
      setEdges([])
    }
  }, [journey, setNodes, setEdges])

  useEffect(() => {
    let isLayouting = false

    const applyLayout = async () => {
      if (isLayouting || nodes.length === 0) return

      isLayouting = true
      try {
        // Get viewport dimensions from the wrapper
        const viewportWidth = reactFlowWrapper.current?.clientWidth || 1000
        const viewportHeight = reactFlowWrapper.current?.clientHeight || 600

        const { nodes: layoutedNodes, edges: layoutedEdges } =
          await getLayoutedElements(nodes, edges, {
            width: viewportWidth,
            height: viewportHeight
          })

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
      {isLoading ? (
        <div className='flex h-full items-center justify-center'>
          Loading...
        </div>
      ) : (
        <>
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
            nodesDraggable={false}
            style={{ width: '100%', height: '100%' }}
          ></ReactFlow>

          {nodes.length === 0 && <EmptyCanvas />}
        </>
      )}
    </div>
  )
}

export default FlowWorkspace
