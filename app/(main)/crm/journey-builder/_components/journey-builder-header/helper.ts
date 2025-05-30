import { Node } from 'reactflow'

interface JourneyNode extends Node {
  data: {
    isPlaceholder?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any
  }
  type?: string
}

export const canActivateJourney = (nodes: JourneyNode[]): boolean => {
  if (nodes.length === 0) return false

  // Check for placeholder, if it exists, journey isn't ready
  const hasPlaceholder = nodes.some(
    node => node.data?.isPlaceholder || node.id === 'trigger-placeholder'
  )

  // If there's no placeholder, then check if the first real node is a trigger
  if (!hasPlaceholder) {
    // Sort nodes by vertical position to find the top-most
    const sortedNodes = [...nodes].sort((a, b) => a.position.y - b.position.y)
    // Find the first non-exit node (should be the top-most node)
    const firstRealNode = sortedNodes.find(node => node.type !== 'exitNode')

    return firstRealNode?.type === 'triggerNode'
  }

  return false
}