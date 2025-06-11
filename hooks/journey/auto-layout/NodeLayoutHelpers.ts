import { Node, Edge } from 'reactflow'
import { ElkNode, ElkEdge, SpacingConfig } from './types'

export const createElkNode = (node: Node, spacing: SpacingConfig): ElkNode => {
  const isIfElse =
    node.type === 'ruleNode' && node.data?.label?.toLowerCase().includes('if')
  const isABSplit =
    node.type === 'ruleNode' &&
    (node.data?.label?.toLowerCase().includes('ab split') ||
      node.data?.label?.toLowerCase().includes('a/b split'))

  const ports = isIfElse
    ? [
        {
          id: `${node.id}-yes`,
          properties: {
            'port.side': 'EAST',
            'port.constraints': 'FIXED_SIDE'
          }
        },
        {
          id: `${node.id}-no`,
          properties: {
            'port.side': 'WEST',
            'port.constraints': 'FIXED_SIDE'
          }
        }
      ]
    : isABSplit
      ? [
          {
            id: `${node.id}-a`,
            properties: {
              'port.side': 'EAST',
              'port.constraints': 'FIXED_SIDE'
            }
          },
          {
            id: `${node.id}-b`,
            properties: {
              'port.side': 'WEST',
              'port.constraints': 'FIXED_SIDE'
            }
          }
        ]
      : []

  return {
    id: node.id,
    width: node.type === 'exitNode' ? spacing.exitWidth : spacing.nodeWidth,
    height: 60,
    ports,
    properties: {
      portConstraints: 'FIXED_SIDE'
    }
  }
}

export const createElkEdge = (edge: Edge, nodes: Node[]): ElkEdge => {
  const sourceNode = nodes.find(n => n.id === edge.source)
  const isIfElse =
    sourceNode?.type === 'ruleNode' &&
    sourceNode.data?.label?.toLowerCase().includes('if')
  const isABSplit =
    sourceNode?.type === 'ruleNode' &&
    (sourceNode.data?.label?.toLowerCase().includes('ab split') ||
      sourceNode.data?.label?.toLowerCase().includes('a/b split'))

  const sourcePort = isIfElse
    ? `${edge.source}-${edge.data?.labelType}`
    : isABSplit
      ? `${edge.source}-${edge.data?.labelType}`
      : undefined

  return {
    id: edge.id,
    sources: [sourcePort || edge.source],
    targets: [edge.target],
    properties: {
      'elk.layered.priority':
        edge.data?.labelType === 'yes' || edge.data?.labelType === 'a' ? 1 : 0
    }
  }
}

export const positionTriggerPlaceholder = (
  triggerPlaceholder: Node | undefined,
  layoutedNodes: Node[],
  spacing: SpacingConfig
): Node | undefined => {
  if (triggerPlaceholder && layoutedNodes.length > 0) {
    const firstNode = layoutedNodes[0]
    if (triggerPlaceholder.data?._skipAutoLayout) {
      return triggerPlaceholder;
    }

    return {
      ...triggerPlaceholder,
      position: {
        x: firstNode.position.x,
        y: firstNode.position.y - spacing.ranksep
      }
    }
  }
  return undefined
}
