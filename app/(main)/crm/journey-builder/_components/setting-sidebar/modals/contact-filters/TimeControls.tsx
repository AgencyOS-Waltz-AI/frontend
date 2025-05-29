import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { TIME_OPERATORS } from './constants'

interface TimeControlsProps {
  timeOperator: string
  numberValue: number
  onTimeOperatorChange: (value: string) => void
  onNumberValueChange: (value: number) => void
}

export const TimeControls: React.FC<TimeControlsProps> = ({
  timeOperator,
  numberValue,
  onTimeOperatorChange,
  onNumberValueChange
}) => (
  <>
    <Select value={timeOperator} onValueChange={onTimeOperatorChange}>
      <SelectTrigger className='w-[180px]'>
        <SelectValue placeholder='Select time operator' />
      </SelectTrigger>
      <SelectContent>
        {TIME_OPERATORS.map(op => (
          <SelectItem key={op.value} value={op.value}>
            {op.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>

    <input
      type='number'
      className='w-[80px] rounded-md border border-input px-3 py-2'
      value={numberValue || ''}
      onChange={e => onNumberValueChange(parseInt(e.target.value, 10))}
      placeholder='0'
    />
  </>
)