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
  const { source, target, data } = edge
  const sourceNode = nodes.find(n => n.id === source)

  if (
    sourceNode?.type === 'ruleNode' &&
    sourceNode.data?.label?.toLowerCase().includes('if') &&
    !data?.branchType
  ) {
    return false
  }

  if (isIfElseBranchEdge(nodes, edge)) {
    return isExitNode(nodes, target)
  }

  const hasConnectedNode = edges.some(
    e =>
      (e.source === source && e.target !== target) ||
      (e.target === target && e.source !== source)
  )

  return !hasConnectedNode
}

export const isDirectlyConnectedToIfElse = (
  nodes: Node[],
  sourceId: string
) => {
  const sourceNode = nodes.find(n => n.id === sourceId)
  return (
    sourceNode?.type === 'ruleNode' &&
    sourceNode.data?.label?.toLowerCase().includes('if')
  )
}
