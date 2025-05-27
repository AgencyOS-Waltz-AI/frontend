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
import { NodeSettings } from '@/types/nodeSettings'

type JourneyContextType = FlowState &
  FlowActions & {
    selectedNode: Node | null
    setSelectedNode: (node: Node | null) => void
    updateNodeSettings: (nodeId: string, settings: NodeSettings) => void
    isDragging: boolean
    setIsDragging: (isDragging: boolean) => void
    selectedItem: { id: string; type: string; label: string } | null
    setSelectedItem: (
      item: { id: string; type: string; label: string } | null
    ) => void
  }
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
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [selectedItem, setSelectedItem] = useState<{
    id: string
    type: string
    label: string
  } | null>(null)

  console.log('Context selectedNode: ', selectedNode)

  const handleSetSelectedNode = (node: Node | null) => {
    console.log('Setting node: ', node)
    setSelectedNode(node)
  }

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

  const updateNodeSettings = useCallback(
    (nodeId: string, settings: NodeSettings) => {
      setNodes(nodes =>
        nodes.map(node =>
          node.id === nodeId
            ? { ...node, data: { ...node.data, settings } }
            : node
        )
      )
    },
    []
  )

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
    setEdgeMidpoints,
    selectedNode,
    setSelectedNode: handleSetSelectedNode,
    updateNodeSettings,
    isDragging,
    setIsDragging,
    selectedItem,
    setSelectedItem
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
