import { Node, Edge } from 'reactflow'
import { NodeConnection } from './types'

export const createNodeMap = (nodes: Node[]): Map<string, NodeConnection> => {
  const nodeMap = new Map<string, NodeConnection>()
  nodes.forEach(node => {
    nodeMap.set(node.id, {
      nodeId: node.id,
      nodeType: node.type || '',
      label: node.data?.label || '',
      connections: {},
      children: []
    })
  })
  return nodeMap
}

export const buildConnections = (
  edges: Edge[],
  nodeMap: Map<string, NodeConnection>
): void => {
  edges.forEach(edge => {
    const sourceNode = nodeMap.get(edge.source)
    const targetNodeId = edge.target

    if (sourceNode) {
      if (
        sourceNode.nodeType === 'ruleNode' &&
        sourceNode.label?.toLowerCase().includes('if')
      ) {
        if (edge.data?.labelType === 'yes') {
          sourceNode.connections.yes = targetNodeId
        } else if (edge.data?.labelType === 'no') {
          sourceNode.connections.no = targetNodeId
        }
      } else {
        sourceNode.connections.next = targetNodeId
      }
    }
  })
}

export const buildHierarchy = (
  nodeId: string,
  nodeMap: Map<string, NodeConnection>
): NodeConnection => {
  const node = nodeMap.get(nodeId)!
  const children: NodeConnection[] = []

  if (node.connections.yes) {
    children.push(buildHierarchy(node.connections.yes, nodeMap))
  }
  if (node.connections.no) {
    children.push(buildHierarchy(node.connections.no, nodeMap))
  }
  if (node.connections.next) {
    children.push(buildHierarchy(node.connections.next, nodeMap))
  }

  return {
    ...node,
    children: children.length > 0 ? children : undefined
  }
}

export const findRootNodes = (
  nodeMap: Map<string, NodeConnection>,
  edges: Edge[]
): NodeConnection[] => {
  const hasIncomingEdge = new Set(edges.map(e => e.target))
  return Array.from(nodeMap.values()).filter(
    node => !hasIncomingEdge.has(node.nodeId)
  )
}