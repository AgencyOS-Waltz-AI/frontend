'use client'
import React, { useRef } from 'react'
import { EdgeProps, getBezierPath, EdgeLabelRenderer, Edge } from 'reactflow'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { canAddNodeToEdge, isDirectlyConnectedToBranch } from './edgeHelpers'

export const CustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  style = {},
  markerEnd,
  source,
  target,
  handleDropOnEdge
}: EdgeProps & {
  handleDropOnEdge: (
    edge: Edge,
    position: { x: number; y: number },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    item: any
  ) => void
}) => {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition
  })

  const {
    setDropTargetEdge,
    nodes,
    edges,
    isDragging,
    selectedItem,
    setSelectedItem
  } = useJourney()
  const edgeRef = useRef<SVGPathElement>(null)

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
    setDropTargetEdge({ id, source, target, data } as Edge)
  }

  const onButtonMouseLeave = () => {
    setDropTargetEdge(null)
  }

  const showPlusButton = canAddNodeToEdge(nodes, edges, {
    id,
    source,
    target,
    data
  })
  const showBranchLabel =
    data?.branchType && isDirectlyConnectedToBranch(nodes, source)

  const onPlaceholderClick = () => {
    if (selectedItem) {
      const position = {
        x: (sourceX + targetX) / 2,
        y: (sourceY + targetY) / 2
      }

      handleDropOnEdge(
        { id, source, target, data } as Edge,
        position,
        selectedItem
      )
      setSelectedItem(null)
    }
  }

  return (
    <>
      <path
        id={id}
        ref={edgeRef}
        style={{
          stroke: '#b1b1b7',
          strokeWidth: 2,
          ...style
        }}
        className='react-flow__edge-path'
        d={edgePath}
        markerEnd={markerEnd}
        onMouseEnter={onEdgeMouseEnter}
        onMouseLeave={onEdgeMouseLeave}
      />

      {/* Yes/No/A/B Label for branch edges */}
      {showBranchLabel && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${
                showPlusButton ? labelY - 30 : labelY
              }px)`,
              fontSize: 12,
              fontWeight: 500,
              color:
                data.branchType === 'yes'
                  ? '#10b981'
                  : data.branchType === 'no'
                    ? '#ef4444'
                    : data.branchType === 'a'
                      ? '#3B82F6'
                      : data.branchType === 'b'
                        ? '#A78BFA'
                        : 'black',
              background: 'white',
              padding: '2px 8px',
              borderRadius: '4px',
              border: `1px solid ${
                data.branchType === 'yes'
                  ? '#10b981'
                  : data.branchType === 'no'
                    ? '#ef4444'
                    : data.branchType === 'a'
                      ? '#3B82F6'
                      : data.branchType === 'b'
                        ? '#A78BFA'
                        : 'black'
              }`,
              zIndex: 1000,
              pointerEvents: 'none'
            }}
            className='nodrag nopan'
          >
            {data.branchType === 'yes'
              ? 'Yes'
              : data.branchType === 'no'
                ? 'No'
                : data.branchType === 'a'
                  ? 'A'
                  : data.branchType === 'b'
                    ? 'B'
                    : ''}
          </div>
        </EdgeLabelRenderer>
      )}

      {/* Plus Button or Placeholder */}
      {showPlusButton && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              zIndex: 1000
            }}
            className='nodrag nopan'
            onMouseEnter={onButtonMouseEnter}
            onMouseLeave={onButtonMouseLeave}
          >
            {isDragging || selectedItem ? (
              <div
                role='button'
                onClick={e => {
                  e.preventDefault()
                  e.stopPropagation()
                  console.log('placeholder clicked')
                  onPlaceholderClick()
                }}
                className={`flex h-[60px] w-[200px] items-center justify-center rounded-lg border-2 border-dashed border-blue-500 bg-blue-50/80 text-sm font-medium text-blue-500 transition-all duration-200 ${
                  selectedItem ? 'cursor-pointer hover:bg-blue-100' : ''
                }`}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  backdropFilter: 'blur(4px)',
                  pointerEvents: 'all'
                }}
              >
                Add journey step
              </div>
            ) : (
              <button
                className='flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FE6434] text-2xl text-white transition-all duration-200'
                aria-label='Add item'
              >
                +
              </button>
            )}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}
