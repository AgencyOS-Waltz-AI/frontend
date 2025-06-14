import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

interface BounceTypeSelectorProps {
  value: 'soft' | 'hard' | 'any'
  onChange: (value: 'soft' | 'hard') => void
}

export const BounceTypeSelector = ({
  value,
  onChange
}: BounceTypeSelectorProps) => (
  <div>
    <label className='mb-2 block text-base font-medium text-gray-700'>
      Bounce type
    </label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder='Select' />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value='soft'>Soft bounce</SelectItem>
        <SelectItem value='hard'>Hard bounce</SelectItem>
      </SelectContent>
    </Select>
    <p className='mt-1 text-sm text-gray-600'>The type of delivery failure</p>
  </div>
)
