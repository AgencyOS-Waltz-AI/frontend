import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

interface WaitTimeSelectorProps {
  waitTime: number
  waitTimeUnit: 'hours' | 'days' | 'weeks'
  onWaitTimeChange: (value: number) => void
  onWaitTimeUnitChange: (value: 'hours' | 'days' | 'weeks') => void
}

export const WaitTimeSelector = ({
  waitTime,
  waitTimeUnit,
  onWaitTimeChange,
  onWaitTimeUnitChange
}: WaitTimeSelectorProps) => (
  <div>
    <label className='mb-2 block text-base font-medium text-gray-700'>
      Wait for
    </label>
    <div className='grid grid-cols-2 gap-4'>
      <input
        type='number'
        value={waitTime}
        onChange={e => onWaitTimeChange(parseInt(e.target.value) || 1)}
        min={1}
        className='rounded-md border border-gray-300 px-3 py-2'
      />
      <Select value={waitTimeUnit} onValueChange={onWaitTimeUnitChange}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='hours'>Hours</SelectItem>
          <SelectItem value='days'>Days</SelectItem>
          <SelectItem value='weeks'>Weeks</SelectItem>
        </SelectContent>
      </Select>
    </div>
  </div>
)
