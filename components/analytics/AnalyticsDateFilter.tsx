import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { analyticsPeriodFilterStates } from '@/utils/constants'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'

interface IAnalyticsDateFilter {
  value: string
  onValueChange: (value: string) => void
  disabled?: boolean
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const AnalyticsDateFilter = ({ disabled = true }: IAnalyticsDateFilter) => {
  const { analyticsDispatch } = useAnalytics()

  const handleValueChange = (value: string) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS_FOR_ALL',
      payload: {
        period: value
      }
    })
  }
  return (
    <div className='flex items-center gap-2 py-4'>
      <Select
        defaultValue={analyticsPeriodFilterStates[0]}
        onValueChange={handleValueChange}
      >
        <SelectTrigger className='w-[240px]'>
          <SelectValue placeholder='Period' />
        </SelectTrigger>
        <SelectContent>
          {analyticsPeriodFilterStates.map(value => (
            <SelectItem key={value} value={value}>
              {value}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default AnalyticsDateFilter
