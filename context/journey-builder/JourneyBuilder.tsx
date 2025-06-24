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
import isEqual from 'lodash.isequal'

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
    undo: () => void
    redo: () => void
    canUndo: boolean
    canRedo: boolean
    saveToHistory: (nodes: Node[], edges: Edge[]) => void
    updateJourneyName: (newName: string) => void
    updateJourneyStatus: (newStatus: string) => void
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

  const [history, setHistory] = useState<{ nodes: Node[]; edges: Edge[] }[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(
    null
  )
  const [isPerformingUndoRedo, setIsPerformingUndoRedo] = useState(false)

  const saveToHistory = useCallback(
    (newNodes: Node[], newEdges: Edge[]) => {
      if (isPerformingUndoRedo) {
        return
      }

      // Compare with current state at historyIndex
      const currentState = history[historyIndex]
      if (
        currentState &&
        isEqual(currentState.nodes, newNodes) &&
        isEqual(currentState.edges, newEdges)
      ) {
        return // Don't push duplicate state
      }

      if (
        newNodes.length === 0 &&
        newEdges.length === 0 &&
        history.length > 0 &&
        historyIndex === history.length - 1
      ) {
        return
      }

      if (debounceTimer) {
        clearTimeout(debounceTimer)
      }

      const timer = setTimeout(() => {
        const clonedNodes = JSON.parse(JSON.stringify(newNodes))
        const clonedEdges = JSON.parse(JSON.stringify(newEdges))

        setHistory(prev => {
          const newHistory =
            historyIndex < prev.length - 1
              ? [
                  ...prev.slice(0, historyIndex + 1),
                  { nodes: clonedNodes, edges: clonedEdges }
                ]
              : [...prev, { nodes: clonedNodes, edges: clonedEdges }]
          return newHistory
        })
        setHistoryIndex(prev => {
          const newIndex = prev + 1
          return newIndex
        })
      }, 300)

      setDebounceTimer(timer)
    },
    [historyIndex, history, debounceTimer, isPerformingUndoRedo]
  )

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer)
      }
    }
  }, [debounceTimer])

  // useEffect(() => {
  //   console.log('Histroy index is as', history)
  //   console.log('History index is as', historyIndex)
  // }, [history, historyIndex])

  // // Function to get all edges associated with a node
  // const getAssociatedEdges = useCallback(
  //   (nodeId: string, currentEdges: Edge[]) => {
  //     return currentEdges.filter(
  //       edge => edge.source === nodeId || edge.target === nodeId
  //     )
  //   },
  //   []
  // )

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      setIsPerformingUndoRedo(true)
      const prevState = history[historyIndex - 1]
      setNodes(prevState.nodes)
      setEdges(prevState.edges)
      setHistoryIndex(prev => prev - 1)
    } else if (historyIndex === 0 && history.length > 0) {
      // If we're at the first entry, clear everything to empty state
      setIsPerformingUndoRedo(true)
      setNodes([])
      setEdges([])
      setHistoryIndex(-1)
    }
  }, [history, historyIndex])

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setIsPerformingUndoRedo(true)
      const nextState = history[historyIndex + 1]
      setNodes(nextState.nodes)
      setEdges(nextState.edges)
      setHistoryIndex(prev => prev + 1)
    }
  }, [history, historyIndex])

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      const isOnlySettingsOrSelectUpdate = changes.every(
        change =>
          (change.type === 'dimensions' &&
            'data' in change &&
            change.data &&
            'settings' in (change.data as { settings?: unknown })) ||
          change.type === 'select'
      )

      if (isOnlySettingsOrSelectUpdate) {
        setNodes(nds => applyNodeChanges(changes, nds))
        return
      }

      // Handle edge updates when nodes are deleted
      const deletedNodeIds = changes
        .filter(change => change.type === 'remove')
        .map(change => change.id)

      if (deletedNodeIds.length > 0) {
        setEdges(currentEdges => {
          const newEdges = currentEdges.filter(
            edge =>
              !deletedNodeIds.includes(edge.source) &&
              !deletedNodeIds.includes(edge.target)
          )
          return newEdges
        })
      }

      // Then update nodes
      setNodes(nds => {
        const newNodes = applyNodeChanges(changes, nds)
        saveToHistory(newNodes, edges)
        return newNodes
      })
    },
    [edges, saveToHistory, historyIndex, history]
  )

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      setEdges(eds => {
        const newEdges = applyEdgeChanges(changes, eds)
        saveToHistory(nodes, newEdges)
        return newEdges
      })
    },
    [nodes, saveToHistory]
  )

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges(eds => {
        const newEdges = addEdge({ ...params, type: 'customEdge' }, eds)
        saveToHistory(nodes, newEdges)
        return newEdges
      })
    },
    [nodes, saveToHistory]
  )

  const handleSetSelectedNode = (node: Node | null) => {
    setSelectedNode(node)
  }
  //commenting it because we may need it in future so commenting this
  // const onNodesChange = useCallback((changes: NodeChange[]) => {
  //   setNodes(nds => applyNodeChanges(changes, nds))
  // }, [])

  // const onEdgesChange = useCallback((changes: EdgeChange[]) => {
  //   setEdges(eds => applyEdgeChanges(changes, eds))
  // }, [])

  // const onConnect = useCallback((params: Connection) => {
  //   setEdges(eds => addEdge({ ...params, type: 'customEdge' }, eds))
  // }, [])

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
    // Filter out the placeholder trigger node and its edges
    const filteredNodes = nodes.filter(
      node =>
        !(node.type === 'triggerNode' && node.id === 'trigger-placeholder')
    )
    const filteredEdges = edges.filter(
      edge =>
        edge.source !== 'trigger-placeholder' &&
        edge.target !== 'trigger-placeholder'
    )

    const formattedNodes = filteredNodes.map(node => {
      return {
        id: node.id,
        type: node.type || 'default',
        label: node.data?.label || '',
        nodeType: node.data?.nodeType || 'EXIT',
        icon: node.data?.icon || '',
        position: node.position,
        settings: {
          nodeId: node.id,
          ...(node.data?.settings || {})
        },
        next: {}
      }
    }) as JourneyNode[]

    // Build the "next" connections for each node
    filteredEdges.forEach(edge => {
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
        edges: filteredEdges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          type: edge.type || 'default',
          data: edge.data || {}
        }))
      },
      initialTriggers
    }
  }

  const updateJourneyName = useCallback(
    (newName: string) => {
      setJourneyName(newName)
      if (journeyData) {
        setJourneyData({
          ...journeyData,
          name: newName
        })
      }
    },
    [journeyData]
  )

  const updateJourneyStatus = useCallback(
    (newStatus: string) => {
      if (journeyData) {
        setJourneyData({
          ...journeyData,
          status: newStatus
        })
      }
    },
    [journeyData]
  )

  // Reset isPerformingUndoRedo after nodes or edges change (for undo/redo correctness)
  useEffect(() => {
    if (isPerformingUndoRedo) {
      setIsPerformingUndoRedo(false)
    }
  }, [nodes, edges])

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
    prepareJourneyPayload,
    undo,
    redo,
    saveToHistory,
    canUndo: historyIndex > 0 || history.length > 0,
    canRedo: historyIndex < history.length - 1,
    updateJourneyName,
    updateJourneyStatus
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
