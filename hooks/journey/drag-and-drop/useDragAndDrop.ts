import { useCallback } from 'react'
import { Edge, Node } from 'reactflow'
import { useToast } from '@/hooks/use-toast'
import { DragAndDropProps, DroppedItem } from './types'
import {
  VERTICAL_GAP,
  BRANCH_OFFSET,
  VERTICAL_NODE_SPACING,
  TRIGGER_PLACEHOLDER_ID,
  DETECTION_RADIUS
} from './constants'
import { canAddNodeToEdge, getRootIfElse } from './helpers'
import { createIfElseEdges, createRegularEdges } from './edgeHandlers'
import { createTriggerPlaceholder, createExitNodes } from './nodeHandlers'

export function useDragAndDrop({
  reactFlowInstance,
  nodes,
  edges,
  setNodes,
  setEdges,
  dropTargetEdge,
  edgeMidpoints,
  resetEdgeStyles
}: DragAndDropProps) {
  const { toast } = useToast()

  const handleDropOnEdge = useCallback(
    (edge: Edge, position: { x: number; y: number }, item: DroppedItem) => {
      if (!canAddNodeToEdge(nodes, edges, edge)) {
        toast({
          variant: 'destructive',
          title: 'Invalid Action',
          description: 'Cannot add nodes between if/else branch and its action.'
        })
        return
      }

      const sourceNode = nodes.find(n => n.id === edge.source)
      const targetNode = nodes.find(n => n.id === edge.target)
      if (!sourceNode || !targetNode) return

      const isIfElseNode =
        item.type === 'ruleNode' &&
        (item.id.toLowerCase().includes('if') || item.label.toLowerCase().includes('if'))

      if (isIfElseNode) {
        // Create new if/else node
        const newNode: Node = {
          id: `${item.id}-${Date.now()}`,
          type: item.type,
          position: {
            x: sourceNode.position.x,
            y: sourceNode.position.y + VERTICAL_NODE_SPACING
          },
          data: {
            label: item.label,
            style: {
              backgroundColor: '#FDF4ED',
              border: '1px solid #F8B88B',
              borderRadius: '8px',
              padding: '12px'
            }
          }
        }

        // Position yes branch (left side)
        const yesNode = {
          ...targetNode,
          position: {
            x: sourceNode.position.x - BRANCH_OFFSET,
            y: newNode.position.y + VERTICAL_NODE_SPACING
          }
        }

        // Position no branch (right side)
        const noNode = {
          id: `exit-${Date.now()}`,
          type: 'exitNode',
          position: {
            x: sourceNode.position.x + BRANCH_OFFSET,
            y: newNode.position.y + VERTICAL_NODE_SPACING
          },
          data: { label: 'Exit' }
        }

        const newEdges = createIfElseEdges(sourceNode, newNode, yesNode, noNode, edge)

        // Preserve existing edges from target node
        const targetOutgoingEdges = edges.filter(e => e.source === targetNode.id)
        const updatedOutgoingEdges = targetOutgoingEdges.map(e => ({
          ...e,
          source: yesNode.id,
          data: {
            ...e.data,
            source: yesNode.id
          }
        }))

        setEdges(eds =>
          eds
            .filter(e => e.id !== edge.id && !targetOutgoingEdges.includes(e))
            .concat(newEdges)
            .concat(updatedOutgoingEdges)
        )

        setNodes(nds => {
          const otherNodes = nds.filter(n => n.id !== targetNode.id)
          return [...otherNodes, newNode, yesNode, noNode]
        })
      } else {
        // For non-If/Else nodes, maintain branch alignment
        const branchType = edge.data?.branchType
        const isInBranch = branchType === 'yes' || branchType === 'no'
        const rootIfElseNode = getRootIfElse(nodes, edges, edge)

        // Calculate position based on branch
        let newX = sourceNode.position.x
        if (rootIfElseNode && isInBranch) {
          newX =
            branchType === 'yes'
              ? rootIfElseNode.position.x - BRANCH_OFFSET
              : rootIfElseNode.position.x + BRANCH_OFFSET
        }

        // Position new node with consistent spacing
        const newNode: Node = {
          id: `${item.id}-${Date.now()}`,
          type: item.type,
          position: {
            x: newX,
            y: sourceNode.position.y + VERTICAL_NODE_SPACING
          },
          data: { label: item.label }
        }

        // Update target node position
        const updatedTargetNode = {
          ...targetNode,
          position: {
            x: newX,
            y: newNode.position.y + VERTICAL_NODE_SPACING
          }
        }

        const newEdges = createRegularEdges(sourceNode, newNode, updatedTargetNode, edge)

        setEdges(eds => eds.filter(e => e.id !== edge.id).concat(newEdges))
        setNodes(nds => {
          const updatedNodes = nds.map(n =>
            n.id === targetNode.id ? updatedTargetNode : n
          )
          return [...updatedNodes, newNode]
        })
      }

      resetEdgeStyles()
    },
    [nodes, edges, setNodes, setEdges, resetEdgeStyles, toast]
  )

  const onDrop = useCallback(
    (event: React.DragEvent, reactFlowWrapper: React.RefObject<HTMLDivElement>) => {
      event.preventDefault()

      if (!reactFlowWrapper.current || !reactFlowInstance) return

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect()
      const itemData = event.dataTransfer.getData('application/reactflow')

      if (!itemData) return

      const item = JSON.parse(itemData)

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top
      })

      // CASE 1: Check if dropping near a plus icon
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

      // CASE 2: Check if dropping on trigger placeholder
      const triggerPlaceholder = nodes.find(n => n.id === TRIGGER_PLACEHOLDER_ID)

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

        const triggerNode: Node = {
          id: `${item.id}-${Date.now()}`,
          type: 'triggerNode',
          position: {
            x: triggerPlaceholder.position.x,
            y: triggerPlaceholder.position.y
          },
          data: { label: item.label }
        }

        const edge: Edge = {
          id: `edge-${triggerNode.id}-${nextNode.id}`,
          source: triggerNode.id,
          target: nextNode.id,
          type: 'customEdge'
        }

        setNodes(nds =>
          nds.filter(n => n.id !== TRIGGER_PLACEHOLDER_ID).concat(triggerNode)
        )
        setEdges(eds => eds.concat(edge))

        return
      }

      // CASE 3: If there are no nodes, add first node and exit
      if (nodes.length === 0) {
        const isIfElseNode =
          item.type === 'ruleNode' &&
          (item.id.toLowerCase().includes('if') ||
            item.label.toLowerCase().includes('if'))

        const firstNode: Node = {
          id: `${item.id}-${Date.now()}`,
          type: item.type,
          position,
          data: { label: item.label }
        }

        let newNodes = []
        let newEdges = []

        if (isIfElseNode) {
          const { yesExitNode, noExitNode } = createExitNodes(position)
          newNodes = [firstNode, yesExitNode, noExitNode]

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

        if (item.type !== 'triggerNode') {
          const placeholder = createTriggerPlaceholder(position)
          newNodes.unshift(placeholder)
        }

        setNodes(() => newNodes)
        setEdges(() => newEdges)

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
      toast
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