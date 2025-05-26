import { Edge, Node } from 'reactflow'
// import { BRANCH_OFFSET, VERTICAL_NODE_SPACING } from './constants'
// import { DroppedItem } from './types'
// import { canAddNodeToEdge, getRootIfElse } from './helpers'

export const createIfElseEdges = (
  sourceNode: Node,
  newNode: Node,
  yesNode: Node,
  noNode: Node,
  edge: Edge
) => [
  {
    id: `edge-${sourceNode.id}-${newNode.id}`,
    source: sourceNode.id,
    target: newNode.id,
    type: 'customEdge',
    data: {
      ...edge.data,
      source: sourceNode.id,
      target: newNode.id
    }
  },
  {
    id: `edge-${newNode.id}-${yesNode.id}`,
    source: newNode.id,
    target: yesNode.id,
    type: 'customEdge',
    data: {
      labelType: 'yes',
      branchType: 'yes',
      source: newNode.id,
      target: yesNode.id,
      style: {
        label: {
          fill: '#10B981',
          fontSize: '14px',
          fontWeight: '500',
          padding: '4px 8px',
          backgroundColor: '#ECFDF5',
          borderRadius: '12px'
        }
      }
    }
  },
  {
    id: `edge-${newNode.id}-${noNode.id}`,
    source: newNode.id,
    target: noNode.id,
    type: 'customEdge',
    data: {
      labelType: 'no',
      branchType: 'no',
      source: newNode.id,
      target: noNode.id,
      style: {
        label: {
          fill: '#EF4444',
          fontSize: '14px',
          fontWeight: '500',
          padding: '4px 8px',
          backgroundColor: '#FEF2F2',
          borderRadius: '12px'
        }
      }
    }
  }
]

export const createRegularEdges = (
  sourceNode: Node,
  newNode: Node,
  updatedTargetNode: Node,
  edge: Edge
) => [
  {
    id: `edge-${sourceNode.id}-${newNode.id}`,
    source: sourceNode.id,
    target: newNode.id,
    type: 'customEdge',
    data: {
      ...edge.data,
      source: sourceNode.id,
      target: newNode.id
    }
  },
  {
    id: `edge-${newNode.id}-${updatedTargetNode.id}`,
    source: newNode.id,
    target: updatedTargetNode.id,
    type: 'customEdge',
    data: {
      ...edge.data,
      source: newNode.id,
      target: updatedTargetNode.id
    }
  }
]