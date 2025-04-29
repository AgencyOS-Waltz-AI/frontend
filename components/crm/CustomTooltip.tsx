import { useState } from 'react'
import { InfoIcon } from 'lucide-react'

const CustomTooltip = ({ tooltipText }: { tooltipText: string }) => {
  const [showTooltip, setShowTooltip] = useState(false)
  return (
    <div className='relative flex items-center'>
      <InfoIcon
        className='w-34 h-4 cursor-pointer'
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      />

      {showTooltip && (
        <div
          className={`absolute bottom-full left-1/2 mb-2 -translate-x-1/2`}
        >
          <div className='whitespace-nowrap rounded-md border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-800 shadow-md'>
            {tooltipText}
          </div>
        </div>
      )}
    </div>
  )
}

export default CustomTooltip
