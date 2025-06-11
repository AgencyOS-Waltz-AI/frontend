import { Edge, Node } from 'reactflow'

export const isExitNode = (nodes: Node[], nodeId: string) => {
  const node = nodes.find(n => n.id === nodeId)
  return node?.type === 'exitNode'
}

export const isBranchEdge = (nodes: Node[], edge: Edge) => {
  const sourceNode = nodes.find(n => n.id === edge.source)
  return (
    sourceNode?.type === 'ruleNode' &&
    (sourceNode.data?.label?.toLowerCase().includes('if') ||
      sourceNode.data?.label?.toLowerCase().includes('ab split') ||
      sourceNode.data?.label?.toLowerCase().includes('a/b split')) &&
    (edge.data?.branchType === 'yes' ||
      edge.data?.branchType === 'no' ||
      edge.data?.branchType === 'a' ||
      edge.data?.branchType === 'b')
  )
}

export const canAddNodeToEdge = (nodes: Node[], edges: Edge[], edge: Edge) => {
  const { source, target, data } = edge
  const sourceNode = nodes.find(n => n.id === source)

 // For trigger nodes
if (sourceNode?.type === 'triggerNode') {
 return true
}

  if (
    sourceNode?.type === 'ruleNode' &&
    (sourceNode.data?.label?.toLowerCase().includes('if') ||
      sourceNode.data?.label?.toLowerCase().includes('ab split') ||
      sourceNode.data?.label?.toLowerCase().includes('a/b split')) &&
    !data?.branchType
  ) {
    return false
  }

  if (isBranchEdge(nodes, edge)) {
    return isExitNode(nodes, target)
  }

  const hasConnectedNode = edges.some(
    e =>
      (e.source === source && e.target !== target) ||
      (e.target === target && e.source !== source)
  )

  return !hasConnectedNode
}

export const isDirectlyConnectedToBranch = (
  nodes: Node[],
  sourceId: string
) => {
  const sourceNode = nodes.find(n => n.id === sourceId)
  return (
    sourceNode?.type === 'ruleNode' &&
    (sourceNode.data?.label?.toLowerCase().includes('if') ||
      sourceNode.data?.label?.toLowerCase().includes('ab split') ||
      sourceNode.data?.label?.toLowerCase().includes('a/b split'))
  )
}
