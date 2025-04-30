import { useState } from 'react'
import { InfoIcon } from 'lucide-react'

interface CustomTooltipProps {
  tooltipText: string
  style?: React.CSSProperties
  position?: 'left' | 'right' | 'center'
}

const CustomTooltip = ({ tooltipText, style, position = 'center' }: CustomTooltipProps) => {
  const [showTooltip, setShowTooltip] = useState(false)

  const positionClasses = {
    center: 'left-1/2 -translate-x-1/2',
    left: 'left-0',
    right: 'right-0',
  }

  return (
    <div className="relative flex items-center">
      <InfoIcon
        className="w-4 h-4 cursor-pointer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      />

      {showTooltip && (
        <div className={`absolute bottom-full mb-2 ${positionClasses[position]}`}>
          <div
            className="whitespace-nowrap rounded-md border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-800 shadow-md"
            style={style}
          >
            {tooltipText}
          </div>
        </div>
      )}
    </div>
  )
}

export default CustomTooltip