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
import { NodeSettings } from '@/types/journeyNodeConfigs'

interface JourneyData {
  id: string
  name: string
  status: string
  startedAt: string | null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  steps: any | null
  initialTriggers: string[]
  createdAt: string
  updatedAt: string
}

interface JourneyNode {
  id: string
  type: string
  label: string
  nodeType?: string
  position: {
    x: number
    y: number
  }
  settings: NodeSettings
  next: {
    [key: string]: string
  }
}

interface JourneyEdge {
  id: string
  source: string
  target: string
  type: string
}

interface JourneyPayload {
  id: string
  name: string
  description: string
  status: string
  steps: {
    nodes: JourneyNode[]
    edges: JourneyEdge[]
  }
  initialTriggers: string[]
}

type PrepareJourneyPayload = (
  nodes: Node[],
  edges: Edge[],
  journeyId: string,
  journeyName: string
) => JourneyPayload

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
    journeyData: JourneyData | null
    setJourneyData: (data: JourneyData | null) => void
    prepareJourneyPayload: PrepareJourneyPayload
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
  const [journeyName, setJourneyName] = useState<string>('')
  const [journeyData, setJourneyData] = useState<JourneyData | null>(null)

  const handleSetSelectedNode = (node: Node | null) => {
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

  const prepareJourneyPayload = (
    nodes: Node[],
    edges: Edge[],
    journeyId: string,
    journeyName: string
  ): JourneyPayload => {
    const formattedNodes = nodes.map(node => {
      return {
        id: node.id,
        type: node.type || 'default',
        label: node.data?.label || '',
        nodeType: node.data?.nodeType || 'EXIT',
        icon: node.data?.icon || "",
        position: node.position,
        settings: {
          nodeId: node.id,
          ...(node.data?.settings || {})
        },
        next: {}
      }
    }) as JourneyNode[]

    // Build the "next" connections for each node
    edges.forEach(edge => {
      const sourceNode = formattedNodes.find(n => n.id === edge.source)
      if (sourceNode) {
        // For A/B Split nodes, use A/B keys
        if (
          sourceNode.label === 'A/B Split' ||
          sourceNode.nodeType === 'AB_SPLIT' ||
          (sourceNode.settings && sourceNode.settings.ruleType === 'ab_split')
        ) {
          const branchType = edge.data?.branchType
          if (branchType === 'a' || branchType === 'b') {
            const branchKey = branchType === 'a' ? 'A' : 'B'
            sourceNode.next = {
              ...sourceNode.next,
              [branchKey]: edge.target
            }
          }
          // For If/Else nodes, use Yes/No keys
        } else if (
          sourceNode.label === 'If/Else' ||
          sourceNode.nodeType === 'IF/ELSE' ||
          (sourceNode.settings && sourceNode.settings.ruleType === 'if_else')
        ) {
          const branchType = edge.data?.branchType
          if (branchType === 'yes' || branchType === 'no') {
            const branchKey = branchType === 'yes' ? 'Yes' : 'No'
            sourceNode.next = {
              ...sourceNode.next,
              [branchKey]: edge.target
            }
          }
        } else {
          // Default for other nodes
          sourceNode.next = {
            ...sourceNode.next,
            default: edge.target
          }
        }
      }
    })

    // Get initial triggers
    const initialTriggers = formattedNodes
      .filter(node => node.type === 'triggerNode')
      .map(node => node.nodeType)
      .filter((trigger): trigger is string => !!trigger)

    return {
      id: journeyId,
      name: journeyName,
      description: 'Journey created in CRM Plus',
      status: 'ACTIVE', // Set to ACTIVE when activating
      steps: {
        nodes: formattedNodes,
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          type: edge.type || 'default'
        }))
      },
      initialTriggers
    }
  }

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
    setSelectedItem,
    journeyName,
    setJourneyName,
    journeyData,
    setJourneyData,
    prepareJourneyPayload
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
