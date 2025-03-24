import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { InfoIcon } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  count: string
  countType: string
  percentage?: string
  isPositive?: boolean
  bgColor: string
  tooltipText?: string
}

export const MetricCard = ({
  title,
  value,
  count,
  countType,
  percentage,
  isPositive = true,
  bgColor,
  tooltipText
}: MetricCardProps) => (
  <div className={`flex flex-col justify-between rounded-lg p-4 max-h-36 ${bgColor}`}>
    <div>
      <div className='flex items-center justify-between'>
        <h3 className='text-sm font-semibold text-black'>{title}</h3>
        {tooltipText && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <InfoIcon className='h-4 w-4 text-gray-400' />
              </TooltipTrigger>
              <TooltipContent>
                <p>{tooltipText}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
      <p className='mt-1 text-sm text-gray-500'>
        {count} {countType}
      </p>
    </div>
    <div className='mt-3 flex items-baseline justify-between'>
      <p className='text-2xl font-semibold'>{value}</p>
      {percentage && (
        <span
          className={`ml-2 text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}
        >
          {isPositive ? '+' : ''}
          {percentage}
        </span>
      )}
    </div>
  </div>
)
