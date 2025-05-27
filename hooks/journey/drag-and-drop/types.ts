import { Edge, Node, ReactFlowInstance } from 'reactflow'

export interface DragAndDropProps {
  reactFlowInstance: ReactFlowInstance | null
  nodes: Node[]
  edges: Edge[]
  setNodes: (updater: (nodes: Node[]) => Node[]) => void
  setEdges: (updater: (edges: Edge[]) => Edge[]) => void
  dropTargetEdge: Edge | null
  edgeMidpoints: Record<string, { x: number; y: number }>
  resetEdgeStyles: () => void
}

export interface DroppedItem {
  id: string
  type: string
  label: string
}