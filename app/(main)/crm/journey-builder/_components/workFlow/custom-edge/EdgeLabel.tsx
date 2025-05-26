import { EdgeLabelRenderer } from 'reactflow'

interface EdgeLabelProps {
  labelX: number
  labelY: number
  branchType: 'yes' | 'no'
  showPlusButton: boolean
}

export const EdgeLabel = ({ labelX, labelY, branchType, showPlusButton }: EdgeLabelProps) => (
  <EdgeLabelRenderer>
    <div
      style={{
        position: 'absolute',
        transform: `translate(-50%, -50%) translate(${labelX}px,${
          showPlusButton ? labelY - 30 : labelY
        }px)`,
        fontSize: 12,
        fontWeight: 500,
        color: branchType === 'yes' ? '#10b981' : '#ef4444',
        background: 'white',
        padding: '2px 8px',
        borderRadius: '4px',
        border: `1px solid ${branchType === 'yes' ? '#10b981' : '#ef4444'}`,
        zIndex: 1000
      }}
      className='nodrag nopan'
    >
      {branchType === 'yes' ? 'Yes' : 'No'}
    </div>
  </EdgeLabelRenderer>
)