import { EdgeLabelRenderer } from 'reactflow'

interface JourneyItem {
  id: string
  type: string
  label: string
}

interface EdgePlaceholderProps {
  labelX: number
  labelY: number
  isDragging: boolean
  selectedItem: JourneyItem | null
  onButtonMouseEnter: () => void
  onButtonMouseLeave: () => void
  onPlaceholderClick: () => void
}

export const EdgePlaceholder = ({
  labelX,
  labelY,
  isDragging,
  selectedItem,
  onButtonMouseEnter,
  onButtonMouseLeave,
  onPlaceholderClick
}: EdgePlaceholderProps) => (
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
        <button
          onClick={e => {
            e.preventDefault()
            e.stopPropagation()
            onPlaceholderClick()
          }}
          className='absolute h-[60px] w-[200px] rounded-lg border-2 border-dashed border-[#FE6434] bg-[#FE6434] text-sm font-medium text-white hover:bg-orange'
          style={{
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 9999,
            pointerEvents: 'auto',
            backdropFilter: 'blur(4px)'
          }}
        >
          Add journey step
        </button>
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
)
