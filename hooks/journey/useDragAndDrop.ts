import { useCallback } from 'react'
import { Edge, Node, ReactFlowInstance } from 'reactflow'
import { useToast } from '@/hooks/use-toast'

interface DragAndDropProps {
  reactFlowInstance: ReactFlowInstance | null
  nodes: Node[]
  edges: Edge[]
  setNodes: (updater: (nodes: Node[]) => Node[]) => void
  setEdges: (updater: (edges: Edge[]) => Edge[]) => void
  dropTargetEdge: Edge | null
  edgeMidpoints: Record<string, { x: number; y: number }>
  resetEdgeStyles: () => void
  setSelectedNode: (node: Node | null) => void
  setSelectedItem: (item: DroppedItem | null) => void
}

interface DroppedItem {
  id: string
  type: string
  label: string
  icon: string
  nodeType: string
}

export function useDragAndDrop({
  reactFlowInstance,
  nodes,
  edges,
  setNodes,
  setEdges,
  dropTargetEdge,
  edgeMidpoints,
  resetEdgeStyles,
  setSelectedNode,
  setSelectedItem
}: DragAndDropProps) {
  const { toast } = useToast()
  const VERTICAL_GAP = 300
  const BRANCH_OFFSET = 400
  const VERTICAL_NODE_SPACING = 120
  const TRIGGER_PLACEHOLDER_ID = 'trigger-placeholder'

  // Helper function to check if node is an exit node
  const isExitNode = (nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId)
    return node?.type === 'exitNode'
  }

  // Helper function to check if edge is part of an if/else or A/B split branch
  const isBranchEdge = (edge: Edge) => {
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

  // Helper function to check if we can add node to this edge
  const canAddNodeToEdge = (edge: Edge) => {
    const sourceNode = nodes.find(n => n.id === edge.source)
    // const targetNode = nodes.find(n => n.id === edge.target)

    if (sourceNode?.type === 'triggerNode') {
      return true
    }

    // If the source is a rule node and the edge is not a branch edge
    if (
      sourceNode?.type === 'ruleNode' &&
      (sourceNode.data?.label?.toLowerCase().includes('if') ||
        sourceNode.data?.label?.toLowerCase().includes('ab split') ||
        sourceNode.data?.label?.toLowerCase().includes('a/b split')) &&
      !edge.data?.branchType
    ) {
      // Don't allow adding nodes to the edge immediately after rule node
      return false
    }

    if (isBranchEdge(edge)) {
      // For branch edges, only allow adding if target is an exit node
      return isExitNode(edge.target)
    }

    // Check if there's already a node connected to this edge
    const hasConnectedNode = edges.some(
      e =>
        (e.source === edge.source && e.target !== edge.target) ||
        (e.target === edge.target && e.source !== edge.source)
    )

    return !hasConnectedNode
  }

  const handleDropOnEdge = useCallback(
    (edge: Edge, position: { x: number; y: number }, item: DroppedItem) => {
      // Check if we can add node to this edge
      if (!canAddNodeToEdge(edge)) {
        toast({
          variant: 'destructive',
          title: 'Invalid Action',
          description: 'Cannot add nodes between branch and its action.'
        })
        return
      }

      const sourceNode = nodes.find(n => n.id === edge.source)
      const targetNode = nodes.find(n => n.id === edge.target)

      if (!sourceNode || !targetNode) return

      // Check if source is a trigger node
      const isTriggerSource = sourceNode.type === 'triggerNode'
      const allTriggerNodes = isTriggerSource
        ? nodes.filter(n => n.type === 'triggerNode')
        : []

      // Calculate position for new node
      let newX = sourceNode.position.x
      if (isTriggerSource && allTriggerNodes.length > 1) {
        // If there are multiple triggers, position the new node in the middle
        const minX = Math.min(...allTriggerNodes.map(t => t.position.x))
        const maxX = Math.max(...allTriggerNodes.map(t => t.position.x))
        newX = (minX + maxX) / 2
      }

      const isIfElseNode =
        item.type === 'ruleNode' &&
        (item.id.toLowerCase().includes('if') ||
          item.label.toLowerCase().includes('if'))

      const isABSplitNode =
        item.type === 'ruleNode' &&
        (item.id.toLowerCase().includes('ab-split') ||
          item.label.toLowerCase().includes('A/B Split'))

      if (isIfElseNode || isABSplitNode) {
        // Create the rule node
        const ruleNode: Node = {
          id: `${item.id}-${Date.now()}`,
          type: item.type,
          position: {
            x: newX,
            y: sourceNode.position.y + VERTICAL_NODE_SPACING
          },
          data: {
            label: item.label,
            icon: item.icon,
            nodeType: item.nodeType,
            style: {
              backgroundColor: '#FDF4ED',
              border: '1px solid #F8B88B',
              borderRadius: '8px',
              padding: '12px'
            }
          }
        }

        // Create yes/A branch node
        const yesNode = {
          ...targetNode,
          position: {
            x: newX - BRANCH_OFFSET,
            y: ruleNode.position.y + VERTICAL_NODE_SPACING
          }
        }

        // Create no/B branch node
        const noNode = {
          id: `exit-${Date.now()}`,
          type: 'exitNode',
          position: {
            x: newX + BRANCH_OFFSET,
            y: ruleNode.position.y + VERTICAL_NODE_SPACING
          },
          data: { label: 'Exit' }
        }

        // Create edges array
        let newEdges = []

        // If source is a trigger, create edges from all triggers to the rule node
        if (isTriggerSource) {
          newEdges = allTriggerNodes.map(trigger => ({
            id: `edge-${trigger.id}-${ruleNode.id}`,
            source: trigger.id,
            target: ruleNode.id,
            type: 'customEdge',
            data: { source: trigger.id, target: ruleNode.id }
          }))
        } else {
          newEdges.push({
            id: `edge-${sourceNode.id}-${ruleNode.id}`,
            source: sourceNode.id,
            target: ruleNode.id,
            type: 'customEdge',
            data: { ...edge.data, source: sourceNode.id, target: ruleNode.id }
          })
        }

        // Add yes/A branch edge
        newEdges.push({
          id: `edge-${ruleNode.id}-${yesNode.id}`,
          source: ruleNode.id,
          target: yesNode.id,
          type: 'customEdge',
          data: {
            labelType: isIfElseNode ? 'yes' : 'a',
            branchType: isIfElseNode ? 'yes' : 'a',
            source: ruleNode.id,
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
        })

        // Add no/B branch edge
        newEdges.push({
          id: `edge-${ruleNode.id}-${noNode.id}`,
          source: ruleNode.id,
          target: noNode.id,
          type: 'customEdge',
          data: {
            labelType: isIfElseNode ? 'no' : 'b',
            branchType: isIfElseNode ? 'no' : 'b',
            source: ruleNode.id,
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
        })

        // Remove old edges
        const edgesToRemove = isTriggerSource
          ? edges.filter(e => allTriggerNodes.some(t => e.source === t.id))
          : [edge]

        setEdges(eds =>
          eds.filter(e => !edgesToRemove.includes(e)).concat(newEdges)
        )
        setNodes(nds => {
          const otherNodes = nds.filter(n => n.id !== targetNode.id)
          const updatedNodes = [...otherNodes, ruleNode, yesNode, noNode]
          setSelectedNode(ruleNode)
          return updatedNodes
        })
      } else {
        // For regular nodes
        const newNode: Node = {
          id: `${item.id}-${Date.now()}`,
          type: item.type,
          position: {
            x: newX,
            y: sourceNode.position.y + VERTICAL_NODE_SPACING
          },
          data: { label: item.label, icon: item.icon, nodeType: item.nodeType }
        }

        // Create edges array
        let newEdges = []

        // If source is a trigger, create edges from all triggers to the new node
        if (isTriggerSource) {
          newEdges = allTriggerNodes.map(trigger => ({
            id: `edge-${trigger.id}-${newNode.id}`,
            source: trigger.id,
            target: newNode.id,
            type: 'customEdge',
            data: { source: trigger.id, target: newNode.id }
          }))
        } else {
          newEdges.push({
            id: `edge-${sourceNode.id}-${newNode.id}`,
            source: sourceNode.id,
            target: newNode.id,
            type: 'customEdge',
            data: { ...edge.data, source: sourceNode.id, target: newNode.id }
          })
        }

        // Add edge from new node to target
        newEdges.push({
          id: `edge-${newNode.id}-${targetNode.id}`,
          source: newNode.id,
          target: targetNode.id,
          type: 'customEdge',
          data: { ...edge.data, source: newNode.id, target: targetNode.id }
        })

        // Remove old edges
        const edgesToRemove = isTriggerSource
          ? edges.filter(e => allTriggerNodes.some(t => e.source === t.id))
          : [edge]

        setEdges(eds =>
          eds.filter(e => !edgesToRemove.includes(e)).concat(newEdges)
        )
        setNodes(nds => {
          const finalNodes = [...nds, newNode]
          setSelectedNode(newNode)
          return finalNodes
        })
      }

      resetEdgeStyles()
    },
    [nodes, edges, setNodes, setEdges, resetEdgeStyles, toast, setSelectedNode]
  )
  // const handleDropOnEdge = useCallback(
  //   (edge: Edge, position: { x: number; y: number }, item: DroppedItem) => {
  //     // Check if we can add node to this edge
  //     console.log("Coming in here",canAddNodeToEdge(edge))
  //     if (!canAddNodeToEdge(edge)) {
  //       toast({
  //         variant: 'destructive',
  //         title: 'Invalid Action',
  //         description: 'Cannot add nodes between branch and its action sjkjdsjksjdjn.'
  //       })
  //       return
  //     }

  //     const sourceNode = nodes.find(n => n.id === edge.source)
  //     const targetNode = nodes.find(n => n.id === edge.target)

  //     if (!sourceNode || !targetNode) return

  //     const isIfElseNode =
  //       item.type === 'ruleNode' &&
  //       (item.id.toLowerCase().includes('if') ||
  //         item.label.toLowerCase().includes('if'))

  //     const isABSplitNode =
  //       item.type === 'ruleNode' &&
  //       (item.id.toLowerCase().includes('ab-split') ||
  //         item.label.toLowerCase().includes('A/B Split'))

  //     if (isIfElseNode) {
  //       // Handle If/Else node creation
  //       const newNode: Node = {
  //         id: `${item.id}-${Date.now()}`,
  //         type: item.type,
  //         position: {
  //           x: sourceNode.position.x,
  //           y: sourceNode.position.y + VERTICAL_NODE_SPACING
  //         },
  //         data: {
  //           label: item.label,
  //           icon: item.icon,
  //           nodeType: item.nodeType,
  //           // Add specific styling for if/else node
  //           style: {
  //             backgroundColor: '#FDF4ED', // Light orange background
  //             border: '1px solid #F8B88B', // Orange border
  //             borderRadius: '8px',
  //             padding: '12px'
  //           }
  //         }
  //       }

  //       // Position yes branch (left side)
  //       const yesNode = {
  //         ...targetNode,
  //         position: {
  //           x: sourceNode.position.x - BRANCH_OFFSET,
  //           y: newNode.position.y + VERTICAL_NODE_SPACING
  //         }
  //       }

  //       // Position no branch (right side)
  //       const noNode = {
  //         id: `exit-${Date.now()}`,
  //         type: 'exitNode',
  //         position: {
  //           x: sourceNode.position.x + BRANCH_OFFSET,
  //           y: newNode.position.y + VERTICAL_NODE_SPACING
  //         },
  //         data: { label: 'Exit' }
  //       }

  //       // Create edges with proper styling
  //       const newEdges = [
  //         {
  //           id: `edge-${sourceNode.id}-${newNode.id}`,
  //           source: sourceNode.id,
  //           target: newNode.id,
  //           type: 'customEdge',
  //           data: {
  //             ...edge.data,
  //             source: sourceNode.id,
  //             target: newNode.id
  //           }
  //         },
  //         // Yes branch edge with green label
  //         {
  //           id: `edge-${newNode.id}-${yesNode.id}`,
  //           source: newNode.id,
  //           target: yesNode.id,
  //           type: 'customEdge',
  //           data: {
  //             labelType: 'yes',
  //             branchType: 'yes',
  //             source: newNode.id,
  //             target: yesNode.id,
  //             style: {
  //               label: {
  //                 fill: '#10B981', // Green color
  //                 fontSize: '14px',
  //                 fontWeight: '500',
  //                 padding: '4px 8px',
  //                 backgroundColor: '#ECFDF5',
  //                 borderRadius: '12px'
  //               }
  //             }
  //           }
  //         },
  //         // No branch edge with red label
  //         {
  //           id: `edge-${newNode.id}-${noNode.id}`,
  //           source: newNode.id,
  //           target: noNode.id,
  //           type: 'customEdge',
  //           data: {
  //             labelType: 'no',
  //             branchType: 'no',
  //             source: newNode.id,
  //             target: noNode.id,
  //             style: {
  //               label: {
  //                 fill: '#EF4444', // Red color
  //                 fontSize: '14px',
  //                 fontWeight: '500',
  //                 padding: '4px 8px',
  //                 backgroundColor: '#FEF2F2',
  //                 borderRadius: '12px'
  //               }
  //             }
  //           }
  //         }
  //       ]

  //       // Preserve existing edges from target node
  //       const targetOutgoingEdges = edges.filter(
  //         e => e.source === targetNode.id
  //       )
  //       const updatedOutgoingEdges = targetOutgoingEdges.map(e => ({
  //         ...e,
  //         source: yesNode.id,
  //         data: {
  //           ...e.data,
  //           source: yesNode.id
  //         }
  //       }))

  //       setEdges(eds =>
  //         eds
  //           .filter(e => e.id !== edge.id && !targetOutgoingEdges.includes(e))
  //           .concat(newEdges)
  //           .concat(updatedOutgoingEdges)
  //       )

  //       setNodes(nds => {
  //         const otherNodes = nds.filter(n => n.id !== targetNode.id)
  //         const updatedNodes = [...otherNodes, newNode, yesNode, noNode]
  //         setSelectedNode(newNode)
  //         return updatedNodes
  //       })
  //     } else if (isABSplitNode) {
  //       // Handle A/B Split node creation
  //       const newNode: Node = {
  //         id: `${item.id}-${Date.now()}`,
  //         type: item.type,
  //         position: {
  //           x: sourceNode.position.x,
  //           y: sourceNode.position.y + VERTICAL_NODE_SPACING
  //         },
  //         data: {
  //           label: item.label,
  //           icon: item.icon,
  //           nodeType: item.nodeType,
  //           // Add specific styling for A/B Split node
  //           style: {
  //             backgroundColor: '#FDF4ED', // Light orange background
  //             border: '1px solid #F8B88B', // Orange border
  //             borderRadius: '8px',
  //             padding: '12px'
  //           }
  //         }
  //       }

  //       // Position A branch (left side)
  //       const aNode = {
  //         ...targetNode,
  //         position: {
  //           x: sourceNode.position.x - BRANCH_OFFSET,
  //           y: newNode.position.y + VERTICAL_NODE_SPACING
  //         }
  //       }

  //       // Position B branch (right side)
  //       const bNode = {
  //         id: `exit-${Date.now()}`,
  //         type: 'exitNode',
  //         position: {
  //           x: sourceNode.position.x + BRANCH_OFFSET,
  //           y: newNode.position.y + VERTICAL_NODE_SPACING
  //         },
  //         data: { label: 'Exit' }
  //       }

  //       // Create edges with proper styling
  //       const newEdges = [
  //         {
  //           id: `edge-${sourceNode.id}-${newNode.id}`,
  //           source: sourceNode.id,
  //           target: newNode.id,
  //           type: 'customEdge',
  //           data: {
  //             ...edge.data,
  //             source: sourceNode.id,
  //             target: newNode.id
  //           }
  //         },
  //         // A branch edge with green label
  //         {
  //           id: `edge-${newNode.id}-${aNode.id}`,
  //           source: newNode.id,
  //           target: aNode.id,
  //           type: 'customEdge',
  //           data: {
  //             labelType: 'a',
  //             branchType: 'a',
  //             source: newNode.id,
  //             target: aNode.id,
  //             style: {
  //               label: {
  //                 fill: '#10B981', // Green color
  //                 fontSize: '14px',
  //                 fontWeight: '500',
  //                 padding: '4px 8px',
  //                 backgroundColor: '#ECFDF5',
  //                 borderRadius: '12px'
  //               }
  //             }
  //           }
  //         },
  //         // B branch edge with red label
  //         {
  //           id: `edge-${newNode.id}-${bNode.id}`,
  //           source: newNode.id,
  //           target: bNode.id,
  //           type: 'customEdge',
  //           data: {
  //             labelType: 'b',
  //             branchType: 'b',
  //             source: newNode.id,
  //             target: bNode.id,
  //             style: {
  //               label: {
  //                 fill: '#EF4444', // Red color
  //                 fontSize: '14px',
  //                 fontWeight: '500',
  //                 padding: '4px 8px',
  //                 backgroundColor: '#FEF2F2',
  //                 borderRadius: '12px'
  //               }
  //             }
  //           }
  //         }
  //       ]

  //       // Preserve existing edges from target node
  //       const targetOutgoingEdges = edges.filter(
  //         e => e.source === targetNode.id
  //       )
  //       const updatedOutgoingEdges = targetOutgoingEdges.map(e => ({
  //         ...e,
  //         source: aNode.id,
  //         data: {
  //           ...e.data,
  //           source: bNode.id
  //         }
  //       }))

  //       setEdges(eds =>
  //         eds
  //           .filter(e => e.id !== edge.id && !targetOutgoingEdges.includes(e))
  //           .concat(newEdges)
  //           .concat(updatedOutgoingEdges)
  //       )

  //       setNodes(nds => {
  //         const otherNodes = nds.filter(n => n.id !== targetNode.id)
  //         const updatedNodes = [...otherNodes, newNode, aNode, bNode]
  //         setSelectedNode(newNode)
  //         return updatedNodes
  //       })
  //     } else {
  //       // For non-If/Else or non-A/B Split nodes, maintain branch alignment
  //       const branchType = edge.data?.branchType
  //       const isInBranch = branchType === 'yes' || branchType === 'no'

  //       // Find the root If/Else or A/B Split node by traversing up
  //       const getRootIfElse = (currentEdge: Edge): Node | null => {
  //         const currentSource = nodes.find(n => n.id === currentEdge.source)
  //         if (!currentSource) return null

  //         if (currentSource.type === 'ruleNode') return currentSource

  //         const parentEdge = edges.find(e => e.target === currentSource.id)
  //         if (!parentEdge) return null

  //         return getRootIfElse(parentEdge)
  //       }

  //       const rootIfElseNode = getRootIfElse(edge)

  //       // Calculate position based on branch
  //       let newX = sourceNode.position.x
  //       if (rootIfElseNode && isInBranch) {
  //         newX =
  //           branchType === 'yes'
  //             ? rootIfElseNode.position.x - BRANCH_OFFSET
  //             : rootIfElseNode.position.x + BRANCH_OFFSET
  //       }

  //       // Position new node with consistent spacing
  //       const newNode: Node = {
  //         id: `${item.id}-${Date.now()}`,
  //         type: item.type,
  //         position: {
  //           x: newX,
  //           y: sourceNode.position.y + VERTICAL_NODE_SPACING
  //         },
  //         data: { label: item.label, icon: item.icon, nodeType: item.nodeType }
  //       }

  //       // Update target node position
  //       const updatedTargetNode = {
  //         ...targetNode,
  //         position: {
  //           x: newX,
  //           y: newNode.position.y + VERTICAL_NODE_SPACING
  //         }
  //       }

  //       // Create edges maintaining branch style
  //       const newEdges = [
  //         {
  //           id: `edge-${sourceNode.id}-${newNode.id}`,
  //           source: sourceNode.id,
  //           target: newNode.id,
  //           type: 'customEdge',
  //           data: {
  //             ...edge.data,
  //             source: sourceNode.id,
  //             target: newNode.id
  //           }
  //         },
  //         {
  //           id: `edge-${newNode.id}-${updatedTargetNode.id}`,
  //           source: newNode.id,
  //           target: updatedTargetNode.id,
  //           type: 'customEdge',
  //           data: {
  //             ...edge.data,
  //             source: newNode.id,
  //             target: updatedTargetNode.id
  //           }
  //         }
  //       ]

  //       setEdges(eds => eds.filter(e => e.id !== edge.id).concat(newEdges))
  //       setNodes(nds => {
  //         const updatedNodes = nds.map(n =>
  //           n.id === targetNode.id ? updatedTargetNode : n
  //         )
  //         const finalNodes = [...updatedNodes, newNode]
  //         setSelectedNode(newNode)
  //         return finalNodes
  //       })
  //     }

  //     resetEdgeStyles()
  //   },
  //   [nodes, edges, setNodes, setEdges, resetEdgeStyles, toast, setSelectedNode]
  // )

  const onDrop = useCallback(
    (
      event: React.DragEvent,
      reactFlowWrapper: React.RefObject<HTMLDivElement>
    ) => {
      event.preventDefault()
      setSelectedNode(null)
      setSelectedItem(null)

      if (!reactFlowWrapper.current || !reactFlowInstance) return

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect()
      const itemData = event.dataTransfer.getData('application/reactflow')

      if (!itemData) return

      // Mouse position in ReactFlow canvas coordinates
      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top
      })

      const item = JSON.parse(itemData)

      // If it's a trigger node, handle it specially
      if (item.type === 'triggerNode') {
        const triggerPlaceholder = nodes.find(
          n => n.id === TRIGGER_PLACEHOLDER_ID
        )

        if (triggerPlaceholder) {
          // Create trigger node at placeholder position
          const triggerNode: Node = {
            id: `${item.id}-${Date.now()}`,
            type: 'triggerNode',
            position: {
              x: triggerPlaceholder.position.x,
              y: triggerPlaceholder.position.y
            },
            data: {
              label: item.label,
              icon: item.icon,
              nodeType: item.nodeType
            }
          }

          // Find the next node to connect to
          const sortedNodes = [...nodes].sort(
            (a, b) => a.position.y - b.position.y
          )
          const nextNode = sortedNodes.find(
            n => n.id !== TRIGGER_PLACEHOLDER_ID && n.type !== 'exitNode'
          )
          if (!nextNode) return

          // Create connecting edge
          const edge: Edge = {
            id: `edge-${triggerNode.id}-${nextNode.id}`,
            source: triggerNode.id,
            target: nextNode.id,
            type: 'customEdge'
          }

          // Add trigger and edge, remove placeholder
          setNodes(nds =>
            nds.filter(n => n.id !== TRIGGER_PLACEHOLDER_ID).concat(triggerNode)
          )
          setEdges(eds => eds.concat(edge))
          setSelectedNode(triggerNode)
          return
        }
        // If tree is empty, allow dropping anywhere
        if (nodes.length === 0) {
          const triggerNode: Node = {
            id: `${item.id}-${Date.now()}`,
            type: 'triggerNode',
            position,
            data: {
              label: item.label,
              icon: item.icon,
              nodeType: item.nodeType
            }
          }

          const exitNode: Node = {
            id: `exit-${Date.now()}`,
            type: 'exitNode',
            position: {
              x: position.x,
              y: position.y + VERTICAL_GAP
            },
            data: { label: 'Exit' }
          }

          const edge: Edge = {
            id: `edge-${triggerNode.id}-${exitNode.id}`,
            source: triggerNode.id,
            target: exitNode.id,
            type: 'customEdge'
          }

          setNodes(() => [triggerNode, exitNode])
          setEdges(() => [edge])
          setSelectedNode(triggerNode)
          return
        }

        // Find existing trigger nodes
        const existingTriggers = nodes.filter(n => n.type === 'triggerNode')
        const lastTrigger = existingTriggers[existingTriggers.length - 1]

        // console.log('Trigger is as', existingTriggers)

        if (lastTrigger) {
          // Find the target node of the last trigger
          const lastTriggerEdge = edges.find(e => e.source === lastTrigger.id)
          if (!lastTriggerEdge) return

          // Create new trigger node to the right of the last trigger
          const triggerNode: Node = {
            id: `${item.id}-${Date.now()}`,
            type: 'triggerNode',
            position: {
              x: lastTrigger.position.x + 450, // 400px width + 50px gap
              y: lastTrigger.position.y
            },
            data: {
              label: item.label,
              icon: item.icon,
              nodeType: item.nodeType
            }
          }

          // Create edge connecting to the target node
          const edge: Edge = {
            id: `edge-${triggerNode.id}-${lastTriggerEdge.target}`,
            source: triggerNode.id,
            target: lastTriggerEdge.target,
            type: 'customEdge'
          }

          setNodes(nds => [...nds, triggerNode])
          setEdges(eds => [...eds, edge])
          setSelectedNode(triggerNode)
          return
        }

        // If no existing triggers, show error
        toast({
          variant: 'destructive',
          title: 'Invalid Drop Location',
          description:
            'Please add the first trigger node at the top of the flow.'
        })
        return
      }

      // CASE 1: Check if dropping near a plus icon
      const DETECTION_RADIUS = 100

      // If we have a specific edge highlighted
      if (dropTargetEdge) {
        handleDropOnEdge(dropTargetEdge, position, item)
        return
      }

      for (const [edgeId, midpoint] of Object.entries(edgeMidpoints)) {
        const distance = Math.sqrt(
          Math.pow(position.x - midpoint.x, 2) +
            Math.pow(position.y - midpoint.y, 2)
        )

        if (distance <= DETECTION_RADIUS) {
          const edge = edges.find(e => e.id === edgeId)
          if (edge) {
            handleDropOnEdge(edge, position, item)
            return
          }
        }
      }

      // CASE 2: Now check if dropping on the trigger placeholder
      const triggerPlaceholder = nodes.find(
        n => n.id === TRIGGER_PLACEHOLDER_ID
      )

      if (triggerPlaceholder) {
        if (item.type !== 'triggerNode') {
          toast({
            variant: 'destructive',
            title: 'Invalid Action',
            description: 'Please add a trigger node in this placeholder.'
          })
          return
        }

        const nextNode = nodes.find(n => n.id !== TRIGGER_PLACEHOLDER_ID)
        if (!nextNode) return

        // Create trigger node
        const triggerNode: Node = {
          id: `${item.id}-${Date.now()}`,
          type: 'triggerNode',
          position: {
            x: triggerPlaceholder.position.x,
            y: triggerPlaceholder.position.y
          },
          data: { label: item.label, icon: item.icon, nodeType: item.nodeType }
        }

        // Create connecting edge
        const edge: Edge = {
          id: `edge-${triggerNode.id}-${nextNode.id}`,
          source: triggerNode.id,
          target: nextNode.id,
          type: 'customEdge'
        }

        // Add trigger and edge, remove placeholder
        setNodes(nds =>
          nds.filter(n => n.id !== TRIGGER_PLACEHOLDER_ID).concat(triggerNode)
        )
        setEdges(eds => eds.concat(edge))

        setSelectedNode(triggerNode)

        return
      }

      // CASE 3: If there are no nodes, add first node and exit
      if (nodes.length === 0) {
        // Check if the item is an If/Else node
        const isIfElseNode =
          item.type === 'ruleNode' &&
          (item.id.toLowerCase().includes('if') ||
            item.label.toLowerCase().includes('if'))

        // Create first node
        const firstNode: Node = {
          id: `${item.id}-${Date.now()}`,
          type: item.type,
          position,
          data: { label: item.label, icon: item.icon, nodeType: item.nodeType }
        }

        let newNodes = []
        let newEdges = []

        // If it's an If/Else node, create two exit nodes (for Yes/No paths)
        if (isIfElseNode) {
          // Exit nodes with wider spacing
          const yesExitNode: Node = {
            id: `exit-yes-${Date.now()}`,
            type: 'exitNode',
            position: {
              x: position.x - 220,
              y: position.y + VERTICAL_GAP
            },
            data: { label: 'Exit' }
          }

          const noExitNode: Node = {
            id: `exit-no-${Date.now()}`,
            type: 'exitNode',
            position: {
              x: position.x + 220,
              y: position.y + VERTICAL_GAP
            },
            data: { label: 'Exit' }
          }

          newNodes = [firstNode, yesExitNode, noExitNode]

          // Update the edges with proper data for Yes/No branches
          newEdges = [
            {
              id: `edge-yes-${firstNode.id}-${yesExitNode.id}`,
              source: firstNode.id,
              target: yesExitNode.id,
              type: 'customEdge',
              data: {
                labelType: 'yes',
                branchType: 'yes',
                source: firstNode.id,
                target: yesExitNode.id
              }
            },
            {
              id: `edge-no-${firstNode.id}-${noExitNode.id}`,
              source: firstNode.id,
              target: noExitNode.id,
              type: 'customEdge',
              data: {
                labelType: 'no',
                branchType: 'no',
                source: firstNode.id,
                target: noExitNode.id
              }
            }
          ]
        } else {
          const exitNode: Node = {
            id: `exit-${Date.now()}`,
            type: 'exitNode',
            position: {
              x: position.x,
              y: position.y + VERTICAL_GAP
            },
            data: { label: 'Exit' }
          }

          newNodes = [firstNode, exitNode]
          newEdges = [
            {
              id: `edge-${firstNode.id}-${exitNode.id}`,
              source: firstNode.id,
              target: exitNode.id,
              type: 'customEdge'
            }
          ]
        }

        // If not starting with a trigger, add a placeholder above
        if (item.type !== 'triggerNode') {
          // console.log('Position is as', position)
          const placeholder: Node = {
            id: TRIGGER_PLACEHOLDER_ID,
            type: 'triggerNode',
            position: {
              x: position.x,
              y: position.y - VERTICAL_GAP
            },
            data: {
              label: 'Add trigger here',
              isPlaceholder: true
            },
            style: {
              width: 400,
              height: 100,
              borderRadius: 12,
              backgroundColor: 'rgba(224, 231, 255, 0.7)',
              color: '#3b82f6',
              fontSize: '32px',
              fontWeight: 'normal',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'none'
            }
          }

          newNodes.unshift(placeholder)
        }

        setNodes(() => newNodes)
        setEdges(() => newEdges)

        setSelectedNode(firstNode)

        return
      }

      toast({
        variant: 'destructive',
        title: 'Invalid Drop Location',
        description:
          'Please drop the node on or near a + button to add it to the flow.'
      })
    },
    [
      reactFlowInstance,
      nodes,
      edges,
      dropTargetEdge,
      edgeMidpoints,
      setNodes,
      setEdges,
      handleDropOnEdge,
      toast,
      setSelectedNode,
      setSelectedItem
    ]
  )

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDragEnd = useCallback(() => {
    if (dropTargetEdge) {
      resetEdgeStyles()
    }
  }, [dropTargetEdge, resetEdgeStyles])

  return {
    onDrop,
    onDragOver,
    onDragEnd,
    handleDropOnEdge
  }
}
