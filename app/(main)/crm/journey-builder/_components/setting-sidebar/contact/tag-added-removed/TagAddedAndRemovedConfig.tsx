import React from 'react'
import { TagAddedRemovedConfigProps } from './types'
import { useTagSettings } from './useTagSettings'
import { Header } from './Header'
import { TagSelector } from './TagSelector'
import { FilterSection } from './FilterSection'
import { Footer } from './Footer'
import { useTags } from '@/hooks/business-logic-hooks/useTags'

export const TagAddedRemovedConfig: React.FC<TagAddedRemovedConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { tags, isLoading } = useTags()
  const { settings, handleTagChange, handleActionChange } = useTagSettings(
    nodeId,
    initialSettings
  )
  console.log('tags: ', tags)

  return (
    <div className='flex h-full flex-col'>
      <Header nodeId={nodeId} onClose={onClose} />

      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <p className='text-base text-gray-600'>
            Starts this journey whenever a specific tag is applied to / removed
            from a contact
          </p>

          <div className='space-y-4'>
            <TagSelector
              tagId={settings.tagId}
              action={settings.action}
              onTagChange={handleTagChange}
              onActionChange={handleActionChange}
              tags={tags}
              isLoading={isLoading}
            />
            <FilterSection nodeId={nodeId} />
          </div>
        </div>
      </div>

      <Footer onClose={onClose} />
    </div>
  )
}
