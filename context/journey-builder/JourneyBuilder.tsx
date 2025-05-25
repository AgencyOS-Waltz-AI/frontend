'use client'

import React, {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useState
} from 'react'
import {
  Node,
  Edge,
  Connection,
  ReactFlowInstance,
  NodeChange,
  EdgeChange,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge
} from 'reactflow'
import { FlowState, FlowActions } from '@/hooks/journey/useFlowState'

type JourneyContextType = FlowState & FlowActions
const JourneyContext = createContext<JourneyContextType | null>(null)

export function JourneyProvider({ children }: { children: React.ReactNode }) {
  const [nodes, setNodes] = useState<Node[]>([])
  const [edges, setEdges] = useState<Edge[]>([])
  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance | null>(null)
  const [dropTargetEdge, setDropTargetEdge] = useState<Edge | null>(null)
  const [edgeMidpoints, setEdgeMidpoints] = useState<
    Record<string, { x: number; y: number }>
  >({})

  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes(nds => applyNodeChanges(changes, nds))
  }, [])

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setEdges(eds => applyEdgeChanges(changes, eds))
  }, [])

  const onConnect = useCallback((params: Connection) => {
    setEdges(eds => addEdge({ ...params, type: 'customEdge' }, eds))
  }, [])

  // Update edge midpoints when nodes or edges change
  const updateEdgeMidpoints = useCallback(() => {
    if (!nodes.length) return

    const midpoints: Record<string, { x: number; y: number }> = {}

    edges.forEach(edge => {
      const sourceNode = nodes.find(node => node.id === edge.source)
      const targetNode = nodes.find(node => node.id === edge.target)

      if (sourceNode && targetNode) {
        // Calculate center point of the edge
        const sourceX = sourceNode.position.x + 200
        const sourceY = sourceNode.position.y + 60
        const targetX = targetNode.position.x + 60
        const targetY = targetNode.position.y

        midpoints[edge.id] = {
          x: (sourceX + targetX) / 2,
          y: (sourceY + targetY) / 2
        }
      }
    })

    setEdgeMidpoints(midpoints)
  }, [nodes, edges])

  const resetEdgeStyles = useCallback(() => {
    setDropTargetEdge(null)
    setEdges(eds => eds.map(e => ({ ...e, style: undefined })))
  }, [])

  // Update midpoints when nodes or edges change
  useEffect(() => {
    updateEdgeMidpoints()
  }, [nodes, edges, updateEdgeMidpoints])

  const value = {
    nodes,
    edges,
    reactFlowInstance,
    dropTargetEdge,
    edgeMidpoints,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    setReactFlowInstance,
    setDropTargetEdge,
    updateEdgeMidpoints,
    onConnect,
    resetEdgeStyles,
    setEdgeMidpoints
  }

  return (
    <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>
  )
}

export function useJourney() {
  const context = useContext(JourneyContext)
  if (!context) {
    throw new Error('useJourney must be used within JourneyProvider')
  }
  return context
}
