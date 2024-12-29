import { SlidersHorizontal } from 'lucide-react'
import Button from '../ui/Button'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import {
  analyticsType,
  defaultAnalyticsFilters,
  DefaultFilterValues
} from '@/context/analytics-context/types'

interface IAnalyticsFilterButton {
  onClick?: () => void
  disabled?: boolean
  analyticsType?: analyticsType
}

const AnalyticsFilterButton = ({
  onClick,
  disabled = false,
  analyticsType
}: IAnalyticsFilterButton) => {
  const { analyticsState } = useAnalytics()

  // Get active filters count
  const getActiveFiltersCount = () => {
    if (!analyticsType) return 0

    const filters = analyticsState.analytics[analyticsType].filters

    return Object.entries(filters).filter(([key, value]) => {
      if (!(key in defaultAnalyticsFilters)) return false
      if (Array.isArray(value)) return value.length > 0
      return (
        value !== defaultAnalyticsFilters[key as keyof DefaultFilterValues] &&
        value !== '' &&
        key !== 'locations' &&
        key !== 'period'
      )
    }).length
  }

  const activeFiltersCount = getActiveFiltersCount()
  return (
    <div className='flex items-center gap-2'>
      <Button
        variant='default'
        onClick={onClick}
        disabled={disabled}
        className={`flex h-10 items-center gap-2 rounded-[24px] border ${
          activeFiltersCount > 0
            ? 'border-[#2E6CFF] bg-[#EAF0FF] text-[#2E6CFF]'
            : 'border-[#EDEDED] bg-transparent text-[#646363]'
        } px-[12px]`}
      >
        <SlidersHorizontal
          className={`h-4 w-4 ${activeFiltersCount > 0 ? 'text-[#2E6CFF]' : ''}`}
        />
        Filter
        {activeFiltersCount > 0 && (
          <span className='flex h-6 w-6 items-center justify-center rounded-full bg-[#2E6CFF] text-sm text-white'>
            {activeFiltersCount}
          </span>
        )}
      </Button>
    </div>
  )
}

export default AnalyticsFilterButton
