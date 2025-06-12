import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { TIME_PERIODS } from './constants'

interface TimePeriodSelectorProps {
  value: string
  onValueChange: (value: string) => void
}

export const TimePeriodSelector: React.FC<TimePeriodSelectorProps> = ({
  value,
  onValueChange
}) => (
  <Select value={value} onValueChange={onValueChange}>
    <SelectTrigger className='w-[180px]'>
      <SelectValue placeholder='Select time period' />
    </SelectTrigger>
    <SelectContent>
      {TIME_PERIODS.map(period => (
        <SelectItem key={period.value} value={period.value}>
          {period.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
)