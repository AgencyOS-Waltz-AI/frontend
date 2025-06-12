import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { EMAIL_OPERATORS, CONTACT_OPERATORS } from './constants'

interface OperatorSelectorProps {
  isEmailType: boolean
  value: string
  onValueChange: (value: string) => void
}

export const OperatorSelector: React.FC<OperatorSelectorProps> = ({
  isEmailType,
  value,
  onValueChange
}) => (
  <Select value={value} onValueChange={onValueChange}>
    <SelectTrigger className='w-[180px]'>
      <SelectValue placeholder='Select operator' />
    </SelectTrigger>
    <SelectContent>
      {(isEmailType ? EMAIL_OPERATORS : CONTACT_OPERATORS).map(op => (
        <SelectItem key={op.value} value={op.value}>
          {op.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
)