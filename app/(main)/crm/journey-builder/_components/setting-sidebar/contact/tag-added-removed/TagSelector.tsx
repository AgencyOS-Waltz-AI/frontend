import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { ITag } from '@/hooks/business-logic-hooks/useTags'

interface TagSelectorProps {
  tagId: string
  action: 'added' | 'removed'
  onTagChange: (tagId: string) => void
  onActionChange: (action: 'added' | 'removed') => void
  tags: ITag[]
  isLoading: boolean
}

export const TagSelector: React.FC<TagSelectorProps> = ({
  tagId,
  action,
  onTagChange,
  onActionChange,
  tags,
  isLoading
}) => {
  return (
    <div className='space-y-4'>
      <div>
        <h3 className='mb-4 text-lg font-medium text-gray-900'>
          Which tag would you like to track?
        </h3>
        <Select value={tagId} onValueChange={onTagChange} disabled={isLoading}>
          <SelectTrigger className='w-full'>
            <SelectValue placeholder='Select a tag' />
          </SelectTrigger>
          <SelectContent>
            {isLoading ? (
              <SelectItem value='loading' disabled>
                Loading tags...
              </SelectItem>
            ) : (
              tags?.map(tag => (
                <SelectItem key={tag.id} value={tag.id}>
                  {tag.name}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className='mb-4 text-lg font-medium text-gray-900'>
          When should this trigger?
        </h3>
        <Select value={action} onValueChange={onActionChange}>
          <SelectTrigger className='w-full'>
            <SelectValue placeholder='Select when to trigger' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='added'>When tag is added</SelectItem>
            <SelectItem value='removed'>When tag is removed</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
