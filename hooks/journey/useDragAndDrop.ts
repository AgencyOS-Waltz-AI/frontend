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

      // CASE 1: If there are no nodes, add first trigger and exit
      if (nodes.length === 0) {
        // Check if it's a trigger
        if (item.type !== 'triggerNode') {
          toast({
            variant: 'destructive',
            title: 'Invalid Action',
            description:
              'Journey must start with a trigger. Please add a trigger first.'
          })
          return
        }

        // Create trigger node
        const triggerNode: Node = {
          id: `${item.id}-${Date.now()}`,
          type: 'triggerNode',
          position,
          data: { label: item.label }
        }

        // Create exit node below the trigger
        const exitNode: Node = {
          id: `exit-${Date.now()}`,
          type: 'exitNode',
          position: {
            x: position.x + 140,
            y: position.y + VERTICAL_GAP
          },
          data: { label: 'Exit' }
        }

        // Create connecting edge
        const edge: Edge = {
          id: `edge-${triggerNode.id}-${exitNode.id}`,
          source: triggerNode.id,
          target: exitNode.id,
          type: 'customEdge'
        }

        // Add nodes and edge
        setNodes(() => [triggerNode, exitNode])
        setEdges(() => [edge])

        return
      }

      // CASE 2: Check if dropping near a plus button by checking all edge midpoints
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

      // CASE 3: If not dropping near an edge, show a message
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
