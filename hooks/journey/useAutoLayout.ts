'use client'
import { Node, Edge } from 'reactflow'
import ELK from 'elkjs/lib/elk.bundled.js'

const elk = new ELK()

const defaultSpacing = {
  rankdir: 'TB',
  ranksep: 150, // Vertical spacing between levels
  nodesep: 400, // Increased horizontal spacing for better separation
  marginx: 100,
  marginy: 100,
  nodeWidth: 400,
  exitWidth: 120,
  branchSeparation: 600
}

interface NodeConnection {
  nodeId: string
  nodeType: string
  label: string
  connections: {
    yes?: string
    no?: string
    next?: string
  }
  children?: NodeConnection[]
}

export const useAutoLayout = (spacing = defaultSpacing) => {
  const getLayoutedElements = async (nodes: Node[], edges: Edge[]) => {
    if (!nodes.length) return { nodes, edges }

    // Separate trigger placeholder from other nodes
    const triggerPlaceholder = nodes.find(n => n.id === 'trigger-placeholder')
    const otherNodes = nodes.filter(n => n.id !== 'trigger-placeholder')

    // Only proceed with layout if we have nodes other than placeholder
    if (!otherNodes.length) return { nodes, edges }

    const elkNodes = otherNodes.map(node => {
      const isIfElse =
        node.type === 'ruleNode' &&
        node.data?.label?.toLowerCase().includes('if')

      const ports = isIfElse
        ? [
            { id: `${node.id}-yes`, properties: { side: 'EAST' } },
            { id: `${node.id}-no`, properties: { side: 'WEST' } }
          ]
        : []

      return {
        id: node.id,
        width: node.type === 'exitNode' ? spacing.exitWidth : spacing.nodeWidth,
        height: 60,
        ports
      }
    })

    const elkEdges = edges.map(edge => {
      const sourceNode = nodes.find(n => n.id === edge.source)
      const isIfElse =
        sourceNode?.type === 'ruleNode' &&
        sourceNode.data?.label?.toLowerCase().includes('if')

      // Connect to specific ports for if/else nodes
      const sourcePort = isIfElse
        ? `${edge.source}-${edge.data?.labelType}`
        : undefined

      return {
        id: edge.id,
        sources: [sourcePort || edge.source],
        targets: [edge.target],
        properties: {
          'elk.layered.priority': edge.data?.labelType === 'yes' ? 1 : 0
        }
      }
    })

    const elkGraph = {
      id: 'root',
      children: elkNodes,
      edges: elkEdges,
      properties: {
        'elk.algorithm': 'layered',
        'elk.direction': 'DOWN',
        'elk.spacing.nodeNode': spacing.branchSeparation.toString(),
        'elk.layered.spacing.nodeNodeBetweenLayers': spacing.ranksep.toString(),
        'elk.port.side': 'FIXED_SIDE',
        'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP',
        'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX'
      }
    }

    const layoutedGraph = await elk.layout(elkGraph)

    // Get the layouted nodes
    const layoutedNodes = layoutedGraph.children!.map(node => {
      const originalNode = otherNodes.find(n => n.id === node.id)!
      return {
        ...originalNode,
        position: {
          x: node.x!,
          y: node.y!
        }
      }
    })

    // If we have a trigger placeholder, position it above the first node
    if (triggerPlaceholder && layoutedNodes.length > 0) {
      const firstNode = layoutedNodes[0]
      const placeholderNode = {
        ...triggerPlaceholder,
        position: {
          x: firstNode.position.x,
          y: firstNode.position.y - spacing.ranksep
        }
      }
      return { 
        nodes: [placeholderNode, ...layoutedNodes],
        edges 
      }
    }

    return { nodes: layoutedNodes, edges }
  }

  const serializeFlow = (nodes: Node[], edges: Edge[]): NodeConnection[] => {
    const nodeMap = new Map<string, NodeConnection>()

    //Create node entries
    nodes.forEach(node => {
      nodeMap.set(node.id, {
        nodeId: node.id,
        nodeType: node.type || '',
        label: node.data?.label || '',
        connections: {},
        children: []
      })
    })

    //Build connections
    edges.forEach(edge => {
      const sourceNode = nodeMap.get(edge.source)
      const targetNodeId = edge.target

      if (sourceNode) {
        if (
          sourceNode.nodeType === 'ruleNode' &&
          sourceNode.label?.toLowerCase().includes('if')
        ) {
          //if/else connections
          if (edge.data?.labelType === 'yes') {
            sourceNode.connections.yes = targetNodeId
          } else if (edge.data?.labelType === 'no') {
            sourceNode.connections.no = targetNodeId
          }
        } else {
          // Handle regular connections
          sourceNode.connections.next = targetNodeId
        }
      }
    })

    // Finding root node
    const hasIncomingEdge = new Set(edges.map(e => e.target))
    const rootNodes = Array.from(nodeMap.values()).filter(
      node => !hasIncomingEdge.has(node.nodeId)
    )

    // Build hierarchy
    const buildHierarchy = (nodeId: string): NodeConnection => {
      const node = nodeMap.get(nodeId)!
      const children: NodeConnection[] = []

      // Add yes branch to children
      if (node.connections.yes) {
        children.push(buildHierarchy(node.connections.yes))
      }

      // Add no branch to children
      if (node.connections.no) {
        children.push(buildHierarchy(node.connections.no))
      }

      // Add next connection to children
      if (node.connections.next) {
        children.push(buildHierarchy(node.connections.next))
      }

      return {
        ...node,
        children: children.length > 0 ? children : undefined
      }
    }

    return rootNodes.map(node => buildHierarchy(node.nodeId))
  }

  return {
    getLayoutedElements,
    serializeFlow
  }
}
