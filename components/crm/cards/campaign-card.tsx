import CustomTooltip from '../CustomTooltip'

interface MetricCardProps {
  title: string
  value: string | number
  count: string
  countType: string
  percentage?: string
  isPositive?: boolean
  bgColor: string
  tooltipText?: string
  tooltipPosition?: 'left' | 'right' | 'center'
}

export const MetricCard = ({
  title,
  value,
  count,
  countType,
  percentage,
  isPositive = true,
  bgColor,
  tooltipText,
  tooltipPosition
}: MetricCardProps) => (
  <div
    className={`flex max-h-36 flex-col justify-between rounded-lg p-4 ${bgColor}`}
  >
    <div>
      <div className='flex items-center justify-between'>
        <h3 className='text-sm font-semibold text-[#1D2126]'>{title}</h3>
        {tooltipText && <CustomTooltip tooltipText={tooltipText} position={tooltipPosition} />}
      </div>
      <p className='mt-1 text-sm text-[#5C6167]'>
        {count} {countType}
      </p>
    </div>
    <div className='mt-3 flex items-baseline justify-between'>
      <p className='text-2xl font-bold text-[#1D2126]'>{value}</p>
      {percentage && (
        <span
          className={`ml-2 text-sm font-medium ${isPositive ? 'text-[#278B38]' : 'text-[#EB0004]'}`}
        >
          {isPositive ? '+' : ''}
          {percentage}
        </span>
      )}
    </div>
  </div>
)
