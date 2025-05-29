import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

interface TagSelectorProps {
  tagId: string
  action: 'added' | 'removed'
  onTagChange: (tagId: string) => void
  onActionChange: (action: 'added' | 'removed') => void
}

export const TagSelector: React.FC<TagSelectorProps> = ({
  tagId,
  action,
  onTagChange,
  onActionChange
}) => (
  <>
    <div>
      <label className='mb-2 block text-base font-medium text-gray-700'>
        Tag
      </label>
      <Select value={tagId} onValueChange={onTagChange}>
        <SelectTrigger>
          <SelectValue placeholder='Select tag or create new one' />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='tag1'>VIP Customer</SelectItem>
          <SelectItem value='tag2'>Newsletter Subscriber</SelectItem>
          <SelectItem value='tag3'>High Value</SelectItem>
        </SelectContent>
      </Select>
      <p className='mt-1 text-sm text-gray-600'>
        The tag added to a contact
      </p>
    </div>

    <div>
      <label className='mb-2 block text-base font-medium text-gray-700'>
        Action
      </label>
      <Select value={action} onValueChange={onActionChange}>
        <SelectTrigger>
          <SelectValue placeholder='Select' />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='added'>Tag is added</SelectItem>
          <SelectItem value='removed'>Tag is removed</SelectItem>
        </SelectContent>
      </Select>
    </div>
  </>
)