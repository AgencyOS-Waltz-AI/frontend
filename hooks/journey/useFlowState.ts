// 1. First, modify useFlowState.ts to expose its internals without React state
// hooks/journey/flowState.ts
import {
  Node,
  Edge,
  Connection,
  ReactFlowInstance,
  NodeChange,
  EdgeChange
  // applyNodeChanges,
  // applyEdgeChanges,
  // addEdge
} from 'reactflow'

// Create types for our state
export interface FlowState {
  nodes: Node[]
  edges: Edge[]
  reactFlowInstance: ReactFlowInstance | null
  dropTargetEdge: Edge | null
  edgeMidpoints: Record<string, { x: number; y: number }>
}

// Create types for our actions
export interface FlowActions {
  setNodes: (updater: React.SetStateAction<Node[]>) => void
  setEdges: (updater: React.SetStateAction<Edge[]>) => void
  onNodesChange: (changes: NodeChange[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  setReactFlowInstance: (instance: ReactFlowInstance | null) => void
  setDropTargetEdge: (edge: Edge | null) => void
  updateEdgeMidpoints: () => void
  onConnect: (params: Connection) => void
  resetEdgeStyles: () => void
}
