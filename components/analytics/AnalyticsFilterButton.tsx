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
  analyticsType?: analyticsType
}

const AnalyticsFilterButton = ({
  onClick,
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
        className={`flex h-10 items-center gap-2 rounded-[24px] border ${
          activeFiltersCount > 0
            ? 'border-orange-500 bg-orange-100 text-orange-500'
            : 'border-[#EDEDED] bg-transparent text-[#646363]'
        } px-[12px]`}
      >
        <SlidersHorizontal
          className={`h-4 w-4 ${activeFiltersCount > 0 ? 'text-orange-500' : ''}`}
        />
        Filter
        {activeFiltersCount > 0 && (
          <span className='flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-sm text-white'>
            {activeFiltersCount}
          </span>
        )}
      </Button>
    </div>
  )
}

export default AnalyticsFilterButton
