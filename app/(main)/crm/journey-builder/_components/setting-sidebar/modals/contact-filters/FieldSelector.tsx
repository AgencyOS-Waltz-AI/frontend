import React from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { FIELD_OPTIONS } from './constants'

interface FieldSelectorProps {
  value: string
  onValueChange: (value: string) => void
}

export const FieldSelector: React.FC<FieldSelectorProps> = ({
  value,
  onValueChange
}) => (
  <Select value={value} onValueChange={onValueChange}>
    <SelectTrigger className='w-[180px]'>
      <SelectValue placeholder='Select field' />
    </SelectTrigger>
    <SelectContent>
      {['Contact Details', 'Email'].map(group => (
        <SelectGroup key={group}>
          <SelectLabel>{group}</SelectLabel>
          {FIELD_OPTIONS.filter(option => option.group === group).map(
            option => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            )
          )}
        </SelectGroup>
      ))}
    </SelectContent>
  </Select>
)