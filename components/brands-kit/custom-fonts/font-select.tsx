import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { FontSelectProps } from './types'

export default function FontSelect({
  value,
  onValueChange,
  placeholder,
  options
}: FontSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className='focus:ring-primary-500 h-10 rounded-lg border border-gray-300 text-sm focus:ring-2'>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map(option => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
