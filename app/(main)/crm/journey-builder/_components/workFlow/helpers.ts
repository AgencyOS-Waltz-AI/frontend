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
  const currentNode = nodes.find(node => node.id === id)
  if (!currentNode) return

  const incomingEdges = edges.filter(edge => edge.target === id)
  const outgoingEdges = edges.filter(edge => edge.source === id)

  if (edges.length === 1) {
    setEdges([])
    setNodes([])
    if (setShowTooltip) setShowTooltip(false)
    return
  }

  // Check if this is a branching node
  const isBranchingNode = currentNode.data?.label?.toLowerCase().includes('if') ||
    currentNode.data?.label?.toLowerCase().includes('ab split') ||
    currentNode.data?.label?.toLowerCase().includes('a/b split')

    if (isBranchingNode) {
      // For branching nodes, we need to handle both yes and no paths
      const yesEdge = outgoingEdges.find(edge => edge.data?.branchType === 'yes' || edge.data?.branchType === 'a')
      const noEdge = outgoingEdges.find(edge => edge.data?.branchType === 'no' || edge.data?.branchType === 'b')
  
      // Find the exit node connected to the no path
      const exitNode = noEdge ? nodes.find(node => node.id === noEdge.target) : null
  
      // Get all nodes that are part of the "no" path
      const noPathNodes = new Set<string>()
      if (exitNode) {
        noPathNodes.add(exitNode.id)
        // Find all nodes that are connected to the exit node
        const connectedEdges = edges.filter(edge => 
          edge.source === exitNode.id || edge.target === exitNode.id
        )
        connectedEdges.forEach(edge => {
          if (edge.source === exitNode.id) noPathNodes.add(edge.target)
          if (edge.target === exitNode.id) noPathNodes.add(edge.source)
        })
      }
  
      // Remove the branching node and all nodes in the "no" path
      setNodes(prevNodes => prevNodes.filter(node => 
        node.id !== id && !noPathNodes.has(node.id)
      ))
  
      // Update edges
      setEdges(prevEdges => {
        // Remove all edges connected to the branching node and nodes in the "no" path
        const filteredEdges = prevEdges.filter(edge => 
          edge.source !== id && 
          edge.target !== id && 
          !noPathNodes.has(edge.source) && 
          !noPathNodes.has(edge.target)
        )
  
        // If there are incoming edges and a yes path, reconnect them
        if (incomingEdges.length > 0 && yesEdge) {
          const newEdges = incomingEdges.map(incomingEdge => ({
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
          return [...filteredEdges, ...newEdges]
        }
  
        return filteredEdges
      })
    } else {
    // For non-branching nodes, use the original logic
    const outgoingEdge = outgoingEdges[0]

    // Filter out the node and check if we need to add a placeholder trigger
    setNodes(prevNodes => {
      const updatedNodes = prevNodes.filter(node => node.id !== id)
      
      // Check if we need to add a placeholder trigger node
      if (currentNode.type === 'triggerNode') {
        // Sort nodes by vertical position to find the top-most
        const sortedNodes = [...updatedNodes].sort((a, b) => a.position.y - b.position.y)
        const firstRealNode = sortedNodes.find(node => node.type !== 'exitNode')
        
        // Only add placeholder if the first node is an action or rule node
        if (firstRealNode && (firstRealNode.type === 'actionNode' || firstRealNode.type === 'ruleNode')) {
          const placeholderTrigger: Node = {
            id: 'trigger-placeholder',
            type: 'triggerNode',
            position: {
              x: firstRealNode.position.x,
              y: (firstRealNode.position.y-400)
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
          
          return [...updatedNodes, placeholderTrigger]
        }
      }
      
      return updatedNodes
    })

    // Filter out edges related to the deleted node
    setEdges(prevEdges => {
      const filteredEdges = prevEdges.filter(edge => edge.source !== id && edge.target !== id)

      // Reconnect all incoming edges to the outgoing edge target
      if (incomingEdges.length > 0 && outgoingEdge) {
        const newEdges = incomingEdges.map(incomingEdge => ({
          id: `edge-${incomingEdge.source}-${outgoingEdge.target}`,
          source: incomingEdge.source,
          target: outgoingEdge.target,
          type: 'customEdge',
          data: {
            ...incomingEdge.data,
            source: incomingEdge.source,
            target: outgoingEdge.target
          }
        }))
        return [...filteredEdges, ...newEdges]
      }

      return filteredEdges
    })
  }

  if (setShowTooltip) setShowTooltip(false)
}
