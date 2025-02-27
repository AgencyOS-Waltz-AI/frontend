import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import {
  analyticsType,
  defaultAnalyticsFilters,
  DefaultFilterValues
} from '@/context/analytics-context/types'

interface SelectedFiltersProps {
  analyticsType: analyticsType
}

// eslint-disable-next-line react/prop-types
const SelectedFilters: React.FC<SelectedFiltersProps> = ({ analyticsType }) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const filters = analyticsState.analytics[analyticsType].filters

  const activeFilters = Object.entries(filters).filter(([key, value]) => {
    if (!(key in defaultAnalyticsFilters)) return false
    if (Array.isArray(value)) return value.length > 0
    return (
      value !== defaultAnalyticsFilters[key as keyof DefaultFilterValues] &&
      value !== '' &&
      key !== 'locations' &&
      key !== 'period'
    )
  })

  const handleRemoveFilter = (filterKey: string) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS_FOR_ALL',
      payload: {
        [filterKey]:
          defaultAnalyticsFilters[filterKey as keyof DefaultFilterValues]
      }
    })
  }
  console.log(activeFilters)
  return (
    <div className='flex flex-wrap items-center gap-2'>
      {activeFilters.map(([key, value]) => (
        <div
          key={`${key}-${value}`}
          className='flex items-center gap-2 rounded-[24px] border border-[#EDEDED] p-2 text-[#646363]'
        >
          <span>
            {key === 'locations'
              ? value?.length > 1
                ? value?.join(', ')
                : value
              : value}
          </span>
          <button
            onClick={() => handleRemoveFilter(key)}
            className='ml-1 cursor-pointer text-xl hover:text-blue-800'
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

export default SelectedFilters
