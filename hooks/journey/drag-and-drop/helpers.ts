import { Edge, Node } from 'reactflow'

export const isExitNode = (nodes: Node[], nodeId: string) => {
  const node = nodes.find(n => n.id === nodeId)
  return node?.type === 'exitNode'
}

export const isIfElseBranchEdge = (nodes: Node[], edge: Edge) => {
  const sourceNode = nodes.find(n => n.id === edge.source)
  return (
    sourceNode?.type === 'ruleNode' &&
    sourceNode.data?.label?.toLowerCase().includes('if') &&
    (edge.data?.branchType === 'yes' || edge.data?.branchType === 'no')
  )
}

export const canAddNodeToEdge = (nodes: Node[], edges: Edge[], edge: Edge) => {
  const sourceNode = nodes.find(n => n.id === edge.source)

  if (
    sourceNode?.type === 'ruleNode' &&
    sourceNode.data?.label?.toLowerCase().includes('if') &&
    !edge.data?.branchType
  ) {
    return false
  }

  if (isIfElseBranchEdge(nodes, edge)) {
    return isExitNode(nodes, edge.target)
  }

  const hasConnectedNode = edges.some(
    e =>
      (e.source === edge.source && e.target !== edge.target) ||
      (e.target === edge.target && e.source !== edge.source)
  )

  return !hasConnectedNode
}

export const getRootIfElse = (nodes: Node[], edges: Edge[], currentEdge: Edge): Node | null => {
  const currentSource = nodes.find(n => n.id === currentEdge.source)
  if (!currentSource) return null

  if (currentSource.type === 'ruleNode') return currentSource

  const parentEdge = edges.find(e => e.target === currentSource.id)
  if (!parentEdge) return null

  return getRootIfElse(nodes, edges, parentEdge)
}