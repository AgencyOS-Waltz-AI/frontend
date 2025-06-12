import React from 'react'
import { TagAddedRemovedConfigProps } from './types'
import { useTagSettings } from './useTagSettings'
import { Header } from '../components/Header'
import { TagSelector } from './TagSelector'
import { FilterSection } from './FilterSection'
import { Footer } from '../components/Footer'
import { useTags } from '@/hooks/business-logic-hooks/useTags'

export const TagAddedRemovedConfig: React.FC<TagAddedRemovedConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { tags, isLoading } = useTags()
  const {
    settings,
    handleTagChange,
    handleActionChange,
    handleSave,
    handleCancel,
    isFiltersModalOpen,
    setIsFiltersModalOpen,
    handleFiltersApply
  } = useTagSettings(nodeId, initialSettings)

  return (
    <div className='flex h-full flex-col'>
      <Header
        nodeId={nodeId}
        title='Tag added and removed'
        icon='/images/tag.svg'
        onClose={() => {
          handleCancel()
          onClose()
        }}
      />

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
            <FilterSection
              settings={settings}
              isFiltersModalOpen={isFiltersModalOpen}
              setIsFiltersModalOpen={setIsFiltersModalOpen}
              handleFiltersApply={handleFiltersApply}
            />
          </div>
        </div>
      </div>

      <Footer
        onClose={() => {
          handleCancel()
          onClose()
        }}
        onSave={() => {
          handleSave()
          onClose()
        }}
      />
    </div>
  )
}
