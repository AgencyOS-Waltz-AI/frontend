import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

interface FormSelectorProps {
  value: string
  onChange: (value: string) => void
}

export const FormSelector: React.FC<FormSelectorProps> = ({
  value,
  onChange
}) => (
  <div>
    <label className='mb-2 block text-base font-medium text-gray-700'>
      Select form
    </label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder='Select' />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value='form1'>Contact Us Form</SelectItem>
        <SelectItem value='form2'>Newsletter Signup</SelectItem>
        <SelectItem value='form3'>Demo Request Form</SelectItem>
      </SelectContent>
    </Select>
  </div>
)