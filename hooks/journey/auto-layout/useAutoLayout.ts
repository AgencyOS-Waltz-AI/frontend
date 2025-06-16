import { Node, Edge } from 'reactflow'
import ELK from 'elkjs/lib/elk.bundled.js'
import { defaultSpacing } from './elkConfig'
import { createElkConfig } from './elkConfig'
import {
  createElkNode,
  createElkEdge,
  positionTriggerPlaceholder
} from './NodeLayoutHelpers'
import {
  createNodeMap,
  buildConnections,
  buildHierarchy,
  findRootNodes
} from './serializationHelpers'
import { SpacingConfig, NodeConnection } from './types'

const elk = new ELK()

export const useAutoLayout = (spacing: SpacingConfig = defaultSpacing) => {
  const getLayoutedElements = async (
    nodes: Node[],
    edges: Edge[],
    viewport?: { width: number; height: number }
  ) => {
    if (!nodes.length) return { nodes, edges }

    const triggerPlaceholder = nodes.find(n => n.id === 'trigger-placeholder')
    const otherNodes = nodes.filter(n => n.id !== 'trigger-placeholder')

    if (!otherNodes.length) return { nodes, edges }

    const elkNodes = otherNodes.map(node => createElkNode(node, spacing))
    const elkEdges = edges.map(edge => createElkEdge(edge, otherNodes))

    // Add padding based on viewport dimensions if available
    let additionalProps = {}
    if (viewport) {
      const centerX = Math.max(100, viewport.width / 3)
      const centerY = Math.max(50, viewport.height / 4)
      additionalProps = {
        ...additionalProps,
        ['elk.padding']: `[top=${centerY}, left=${centerX}, bottom=0, right=0]`
      }
    }

    const elkGraph = {
      id: 'root',
      children: elkNodes,
      edges: elkEdges,
      properties: createElkConfig(spacing, additionalProps)
    }

    const layoutedGraph = await elk.layout(elkGraph)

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

    const placeholderNode = positionTriggerPlaceholder(
      triggerPlaceholder,
      layoutedNodes,
      spacing
    )

    return {
      nodes: placeholderNode
        ? [placeholderNode, ...layoutedNodes]
        : layoutedNodes,
      edges
    }
  }

  const serializeFlow = (nodes: Node[], edges: Edge[]): NodeConnection[] => {
    const nodeMap = createNodeMap(nodes)
    buildConnections(edges, nodeMap)
    const rootNodes = findRootNodes(nodeMap, edges)
    return rootNodes.map(node => buildHierarchy(node.nodeId, nodeMap))
  }

  return {
    getLayoutedElements,
    serializeFlow
  }
}

export * from './types'
