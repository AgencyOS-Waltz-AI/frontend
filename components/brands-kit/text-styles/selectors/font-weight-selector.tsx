import { SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

import { SelectContent } from '@/components/ui/select'

import { Select } from '@/components/ui/select'

const FontWeightSelector = ({
  value,
  onChange
}: {
  value: string
  onChange: (value: string) => void
}) => (
  <div>
    <label className='mb-1 block text-xs font-semibold text-gray-700'>
      Font Weight
    </label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className='focus:ring-primary-100 focus:border-0 h-8 rounded-lg border border-gray-300 text-sm focus:ring-2'>
        <SelectValue placeholder='Select weight' />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value='Regular'>Regular</SelectItem>
        <SelectItem value='Medium'>Medium</SelectItem>
        <SelectItem value='Bold'>Bold</SelectItem>
        <SelectItem value='Black'>Black</SelectItem>
      </SelectContent>
    </Select>
  </div>
)

export default FontWeightSelector
