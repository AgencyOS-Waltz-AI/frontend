import { SlidersHorizontal } from 'lucide-react'
import Button from '../ui/Button'

interface IAnalyticsFilterButton {
  onClick?: () => void
  disabled?: boolean
}

const AnalyticsFilterButton = ({
  onClick,
  disabled = false
}: IAnalyticsFilterButton) => {
  return (
    <Button
      variant='default'
      onClick={onClick}
      disabled={disabled}
      className='mt-4 flex h-10 items-center gap-1 rounded-lg border border-gray-200 bg-white px-4 text-sm text-gray-600 shadow-sm'
    >
      <SlidersHorizontal className='h-4 w-4' />
      Filter
    </Button>
  )
}

export default AnalyticsFilterButton
