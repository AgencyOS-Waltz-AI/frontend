import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

interface EmailCampaignSelectorProps {
  value: string
  onChange: (value: string) => void
}

export const EmailCampaignSelector = ({
  value,
  onChange
}: EmailCampaignSelectorProps) => (
  <div>
    <label className='mb-2 block text-base font-medium text-gray-700'>
      Email campaign
    </label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder='Select' />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value='campaign1'>Welcome Series</SelectItem>
        <SelectItem value='campaign2'>Newsletter</SelectItem>
        <SelectItem value='campaign3'>Product Updates</SelectItem>
      </SelectContent>
    </Select>
    <p className='mt-1 text-sm text-gray-600'>
      The email campaign that failed to deliver
    </p>
  </div>
)
