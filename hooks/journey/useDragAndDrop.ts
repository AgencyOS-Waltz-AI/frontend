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
}

interface DroppedItem {
  id: string
  type: string
  label: string
}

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
  const VERTICAL_GAP = 300
  const TRIGGER_PLACEHOLDER_ID = 'trigger-placeholder'

  // Helper to handle drops on an edge
  const handleDropOnEdge = useCallback(
    (edge: Edge, position: { x: number; y: number }, item: DroppedItem) => {
      // Create the new node
      const newNode: Node = {
        id: `${item.id}-${Date.now()}`,
        type: item.type,
        position,
        data: { label: item.label }
      }

      // Find source and target nodes of the edge
      const sourceNode = nodes.find(n => n.id === edge.source)
      const targetNode = nodes.find(n => n.id === edge.target)

      if (sourceNode && targetNode) {
        // Calculate the center x position (accounting for different widths)
        const nodeWidth =
          sourceNode.type === 'triggerNode'
            ? 400
            : sourceNode.type === 'exitNode'
              ? 120
              : 400
        const newNodeWidth =
          item.type === 'triggerNode'
            ? 400
            : item.type === 'exitNode'
              ? 120
              : 400
        const xOffset = (nodeWidth - newNodeWidth) / 2
        const centerX = sourceNode.position.x + xOffset

        // Create a copy of all nodes for modification
        const updatedNodes = [...nodes]

        // Insert y-position for the new node (halfway between source and target)
        const insertY = (sourceNode.position.y + targetNode.position.y) / 2

        // Sort nodes by vertical position to determine which ones to move
        updatedNodes.sort((a, b) => a.position.y - b.position.y)

        // Update positions of all nodes
        updatedNodes.forEach(node => {
          // If node is above or at the insertion point, move it up
          if (node.position.y <= insertY) {
            node.position.y -= VERTICAL_GAP / 2
          }
          // If node is below the insertion point, move it down
          else {
            node.position.y += VERTICAL_GAP / 2
          }
        })

        // Position the new node in the middle
        newNode.position = {
          x: centerX,
          y: insertY
        }

        // Create two new edges
        const sourceToNewEdge: Edge = {
          id: `edge-${sourceNode.id}-${newNode.id}`,
          source: sourceNode.id,
          target: newNode.id,
          type: 'customEdge'
        }

        const newToTargetEdge: Edge = {
          id: `edge-${newNode.id}-${targetNode.id}`,
          source: newNode.id,
          target: targetNode.id,
          type: 'customEdge'
        }

        // Remove the old edge and add the new ones
        setEdges(eds =>
          eds
            .filter(e => e.id !== edge.id)
            .concat([sourceToNewEdge, newToTargetEdge])
        )

        // Update all node positions and add the new node
        setNodes(() => [...updatedNodes, newNode])

        // Reset styles
        resetEdgeStyles()
      }
    },
    [nodes, edgeMidpoints, setNodes, setEdges, resetEdgeStyles]
  )

  // Handle drop event to add a new node
  const onDrop = useCallback(
    (
      event: React.DragEvent,
      reactFlowWrapper: React.RefObject<HTMLDivElement>
    ) => {
      event.preventDefault()

      if (!reactFlowWrapper.current || !reactFlowInstance) return

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect()
      const itemData = event.dataTransfer.getData('application/reactflow')

      if (!itemData) return

      const item = JSON.parse(itemData)

      // Mouse position in ReactFlow canvas coordinates
      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top
      })

      // CHANGE PRIORITY: First check if dropping near a plus button
      // CASE 1: Check if dropping near a plus button by checking all edge midpoints
      const DETECTION_RADIUS = 100 // pixels - more forgiving drop area

      // If we have a specific edge highlighted, use that preferentially
      if (dropTargetEdge) {
        // Use the already selected edge
        handleDropOnEdge(dropTargetEdge, position, item)
        return
      }

      // Otherwise, check if we're dropping near any edge center
      for (const [edgeId, midpoint] of Object.entries(edgeMidpoints)) {
        const distance = Math.sqrt(
          Math.pow(position.x - midpoint.x, 2) +
            Math.pow(position.y - midpoint.y, 2)
        )

        if (distance <= DETECTION_RADIUS) {
          // We're near a plus button, treat it as a drop on that edge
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
        // Only allow trigger nodes in the placeholder
        if (item.type !== 'triggerNode') {
          toast({
            variant: 'destructive',
            title: 'Invalid Action',
            description: 'Please add a trigger node in this placeholder.'
          })
          return
        }

        // Find the node below the placeholder (should be the first non-placeholder node)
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
          data: { label: item.label }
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

        return
      }

      // CASE 3: If there are no nodes, add first node and exit
      if (nodes.length === 0) {
        // Create first node
        const firstNode: Node = {
          id: `${item.id}-${Date.now()}`,
          type: item.type,
          position,
          data: { label: item.label }
        }

        // Create exit node below the first node
        const exitNode: Node = {
          id: `exit-${Date.now()}`,
          type: 'exitNode',
          position: {
            x: position.x + 140,
            y: position.y + VERTICAL_GAP
          },
          data: { label: 'Exit' }
        }

        // If not starting with a trigger, add a placeholder above
        const newNodes = [firstNode, exitNode]
        const newEdges = [
          {
            id: `edge-${firstNode.id}-${exitNode.id}`,
            source: firstNode.id,
            target: exitNode.id,
            type: 'customEdge'
          }
        ]

        if (item.type !== 'triggerNode') {
          // Add placeholder above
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

          newNodes.unshift(placeholder) // Add at the beginning
        }

        // Add nodes and edges
        setNodes(() => newNodes)
        setEdges(() => newEdges)

        return
      }

      // If we got here, not dropping near any edge or placeholder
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

  // Reset the highlighted edge when drag operation ends
  const onDragEnd = useCallback(() => {
    if (dropTargetEdge) {
      resetEdgeStyles()
    }
  }, [dropTargetEdge, resetEdgeStyles])

  return { onDrop, onDragOver, onDragEnd }
}
