import { Node,Edge } from "reactflow"

export const formatNodes = (journeyNodes: Node[]) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return journeyNodes.map((node: any) => {
    const baseData = {
      label: node.label,
      settings: node.settings,
      icon: node.icon
    }

    if (node.type === 'triggerNode') {
      return {
        ...node,
        data: {
          ...baseData,
          details: getNodeDetails(node.settings)
        }
      }
    } else if (node.type === 'actionNode') {
      return {
        ...node,
        data: {
          ...baseData,
          details: getNodeDetails(node.settings)
        }
      }
    } else if (node.type === 'ruleNode') {
      return {
        ...node,
        data: {
          ...baseData,
          details: getNodeDetails(node.settings)
        }
      }
    } else {
      return {
        ...node,
        data: baseData
      }
    }
  })
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getNodeDetails = (settings: any) => {
  if (settings.triggerType === 'tag_added_removed') {
    return `When tag is ${settings.tagAction}`
  }
  if (settings.actionType === 'send_email') {
    return `Subject: ${settings.subject}`
  }
  return ''
}

// journeyHelpers.ts
export const handleDuplicateHelper = (
  id: string,
  nodes: Node[],
  edges: Edge[],
  setNodes: (nodes: Node[] | ((prev: Node[]) => Node[])) => void,
  setEdges: (edges: Edge[] | ((prev: Edge[]) => Edge[])) => void,
  setShowTooltip?: (value: boolean) => void
) => {
  const currentNode = nodes.find(node => node.id === id)
  if (!currentNode) return

  const outgoingEdge = edges.find(edge => edge.source === id)

  const newNode: Node = {
    ...currentNode,
    id: `${currentNode.id}-copy-${Date.now()}`,
    position: {
      x: currentNode.position.x,
      y: currentNode.position.y + 200
    }
  }

  const newEdges: Edge[] = []

  if (outgoingEdge) {
    const originalTarget = outgoingEdge.target

    // Update the original edge to point to the new node
    setEdges((prevEdges: Edge[]) =>
      prevEdges.map((edge: Edge) =>
        edge.id === outgoingEdge.id
          ? { ...edge, target: newNode.id }
          : edge
      )
    )

    newEdges.push({
      id: `edge-${newNode.id}-${originalTarget}`,
      source: newNode.id,
      target: originalTarget,
      type: 'customEdge'
    })
  }

  setNodes(prevNodes => [...prevNodes, newNode])
  setEdges(prevEdges => [...prevEdges, ...newEdges])
  if (setShowTooltip) setShowTooltip(false)
}

export const handleDeleteHelper = (
  id: string,
  nodes: Node[],
  edges: Edge[],
  setNodes: (nodes: Node[] | ((prev: Node[]) => Node[])) => void,
  setEdges: (edges: Edge[] | ((prev: Edge[]) => Edge[])) => void,
  setShowTooltip?: (value: boolean) => void
) => {
  const incomingEdge = edges.find(edge => edge.target === id)
  const outgoingEdge = edges.find(edge => edge.source === id)

  if (edges.length === 1) {
    setEdges([])
    setNodes([])
    if (setShowTooltip) setShowTooltip(false)
    return
  }

  // Filter out the node
  setNodes(prevNodes => prevNodes.filter(node => node.id !== id))

  // Filter out edges related to the deleted node
  setEdges(prevEdges => {
    const filteredEdges = prevEdges.filter(edge => edge.source !== id && edge.target !== id)

    // Reconnect incoming and outgoing edge
    if (incomingEdge && outgoingEdge) {
      const newEdge: Edge = {
        id: `edge-${incomingEdge.source}-${outgoingEdge.target}`,
        source: incomingEdge.source,
        target: outgoingEdge.target,
        type: 'customEdge',
        data: {
          ...incomingEdge.data,
          source: incomingEdge.source,
          target: outgoingEdge.target
        }
      }
      return [...filteredEdges, newEdge]
    }

    return filteredEdges
  })

  if (setShowTooltip) setShowTooltip(false)
}