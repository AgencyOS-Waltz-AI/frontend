import { useRef } from 'react'
import { Edge } from 'reactflow'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'

export const useEdgeInteractions = (edge: Edge) => {
  const edgeRef = useRef<SVGPathElement>(null)
  const { setDropTargetEdge } = useJourney()

  const onEdgeMouseEnter = () => {
    if (edgeRef.current) {
      edgeRef.current.style.stroke = '#3b82f6'
      edgeRef.current.style.strokeWidth = '3px'
    }
  }

  const onEdgeMouseLeave = () => {
    if (edgeRef.current) {
      edgeRef.current.style.stroke = '#b1b1b7'
      edgeRef.current.style.strokeWidth = '2px'
    }
  }

  const onButtonMouseEnter = () => {
    setDropTargetEdge(edge)
  }

  const onButtonMouseLeave = () => {
    setDropTargetEdge(null)
  }

  return {
    edgeRef,
    onEdgeMouseEnter,
    onEdgeMouseLeave,
    onButtonMouseEnter,
    onButtonMouseLeave
  }
}