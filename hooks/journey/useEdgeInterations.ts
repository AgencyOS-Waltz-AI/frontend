import { useCallback } from 'react'
import { Edge } from 'reactflow'

export function useEdgeInteractions({
  setDropTargetEdge,
  setEdges
}: {
  setDropTargetEdge: (edge: Edge | null) => void
  setEdges: (updater: (edges: Edge[]) => Edge[]) => void
}) {
  // Custom handler for edge button clicks
  const onEdgeClick = useCallback(
    (event: React.MouseEvent, edge: Edge) => {
      const targetElement = event.target as Element
      const isOnButton =
        targetElement.tagName.toLowerCase() === 'circle' ||
        (targetElement.tagName.toLowerCase() === 'path' &&
          targetElement.parentElement?.tagName.toLowerCase() === 'svg' &&
          targetElement.parentElement.classList.contains('edge-button'))

      if (isOnButton) {
        setDropTargetEdge(edge)
        setEdges(eds =>
          eds.map(e =>
            e.id === edge.id
              ? {
                  ...e,
                  style: { ...e.style, stroke: '#3b82f6', strokeWidth: 3 }
                }
              : e
          )
        )
      }
    },
    [setDropTargetEdge, setEdges]
  )

  return { onEdgeClick }
}
