import { Node, Edge } from 'reactflow'

export const formatNodes = (journeyNodes: Node[]) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return journeyNodes.map((node: any) => {
    const baseData = {
      label: node.label,
      settings: node.settings,
      icon: node.icon,
      nodeType: node.nodeType
    }

    // If this is a placeholder node, add isPlaceholder to data
    if (node.type === 'triggerNode' && node.id === 'trigger-placeholder') {
      return {
        ...node,
        data: {
          ...baseData,
          isPlaceholder: true,
          label: node.label,
          details: node.details || 'Add trigger here'
        }
      }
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
    return `When tag is ${settings.action}`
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
        edge.id === outgoingEdge.id ? { ...edge, target: newNode.id } : edge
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
  setShowTooltip?: (value: boolean) => void,
  saveToHistory?: (nodes: Node[], edges: Edge[]) => void,
  setSelectedNode?: (node: Node | null) => void
) => {
  const currentNode = nodes.find(node => node.id === id)
  if (!currentNode) return

  // Set selected node to null when deleting
  if (setSelectedNode) {
    setSelectedNode(null)
  }

  const incomingEdges = edges.filter(edge => edge.target === id)
  const outgoingEdges = edges.filter(edge => edge.source === id)

  if (edges.length === 1) {
    setEdges([])
    setNodes([])
    if (saveToHistory) {
      //saving empty state to history in case of delete
      saveToHistory([], [])
    }
    if (setShowTooltip) setShowTooltip(false)
    return
  }

  // Check if this is a branching node
  const isBranchingNode =
    currentNode.data?.label?.toLowerCase().includes('if') ||
    currentNode.data?.label?.toLowerCase().includes('ab split') ||
    currentNode.data?.label?.toLowerCase().includes('a/b split')

  if (isBranchingNode) {
    // For branching nodes, we need to handle both yes and no paths
    const yesEdge = outgoingEdges.find(
      edge => edge.data?.branchType === 'yes' || edge.data?.branchType === 'a'
    )
    const noEdge = outgoingEdges.find(
      edge => edge.data?.branchType === 'no' || edge.data?.branchType === 'b'
    )
    const exitNode = noEdge
      ? nodes.find(node => node.id === noEdge.target)
      : null
    const noPathNodes = new Set<string>()

    if (exitNode) {
      noPathNodes.add(exitNode.id)
      const connectedEdges = edges.filter(
        edge => edge.source === exitNode.id || edge.target === exitNode.id
      )
      connectedEdges.forEach(edge => {
        if (edge.source === exitNode.id) noPathNodes.add(edge.target)
        if (edge.target === exitNode.id) noPathNodes.add(edge.source)
      })
    }

    // Calculate new nodes and edges first
    const newNodes = nodes.filter(
      node => node.id !== id && !noPathNodes.has(node.id)
    )

    const filteredEdges = edges.filter(
      edge =>
        edge.source !== id &&
        edge.target !== id &&
        !noPathNodes.has(edge.source) &&
        !noPathNodes.has(edge.target)
    )

    const newEdges =
      incomingEdges.length > 0 && yesEdge
        ? incomingEdges.map(incomingEdge => ({
            id: `edge-${incomingEdge.source}-${yesEdge.target}`,
            source: incomingEdge.source,
            target: yesEdge.target,
            type: 'customEdge',
            data: {
              ...incomingEdge.data,
              source: incomingEdge.source,
              target: yesEdge.target
            }
          }))
        : []

    const finalEdges = [...filteredEdges, ...newEdges]

    // Update state and save to history in one go
    setNodes(newNodes)
    setEdges(finalEdges)
    if (saveToHistory) {
      // console.log('Saving branching node deletion to history')
      saveToHistory(newNodes, finalEdges)
    }
  } else {
    // For non-branching nodes
    const updatedNodes = nodes.filter(node => node.id !== id)

    // Check if we need to add a placeholder trigger
    if (currentNode.type === 'triggerNode') {
      const sortedNodes = [...updatedNodes].sort(
        (a, b) => a.position.y - b.position.y
      )
      const firstRealNode = sortedNodes.find(node => node.type !== 'exitNode')
      if (
        firstRealNode &&
        (firstRealNode.type === 'actionNode' ||
          firstRealNode.type === 'ruleNode')
      ) {
        const placeholderTrigger: Node = {
          id: 'trigger-placeholder',
          type: 'triggerNode',
          position: {
            x: firstRealNode.position.x,
            y: firstRealNode.position.y - 400
          },
          data: {
            isPlaceholder: true,
            label: 'Add trigger here',
            _skipAutoLayout: true
          },
          style: {
            width: 400,
            height: 100,
            borderRadius: 12,
            backgroundColor: 'rgba(224, 231, 255, 0.7)',
            border: '2px dashed #3b82f6',
            color: '#3b82f6',
            fontSize: '32px',
            fontWeight: 'normal',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'none'
          }
        }
        updatedNodes.push(placeholderTrigger)
      }
    }

    const filteredEdges = edges.filter(
      edge => edge.source !== id && edge.target !== id
    )

    const newEdges =
      incomingEdges.length > 0 && outgoingEdges[0]
        ? incomingEdges.map(incomingEdge => ({
            id: `edge-${incomingEdge.source}-${outgoingEdges[0].target}`,
            source: incomingEdge.source,
            target: outgoingEdges[0].target,
            type: 'customEdge',
            data: {
              ...incomingEdge.data,
              source: incomingEdge.source,
              target: outgoingEdges[0].target
            }
          }))
        : []

    const finalEdges = [...filteredEdges, ...newEdges]

    // Update state and save to history in one go
    setNodes(updatedNodes)
    setEdges(finalEdges)
    if (saveToHistory) {
      saveToHistory(updatedNodes, finalEdges)
    }
  }

  if (setShowTooltip) setShowTooltip(false)
}
