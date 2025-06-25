import React from 'react'
import { TagAddedRemovedConfigProps } from './types'
import { useTagSettings } from './useTagSettings'
import { Header } from '../../components/Header'
import { TagSelector } from './TagSelector'
import { FilterSection } from './FilterSection'
import { Footer } from '../../components/Footer'
import { useTags } from '@/hooks/business-logic-hooks/useTags'
import SidebarLoader from '../../Loader'
import { InfoBox } from '../../components/InfoBox'

export const TagAddedRemovedConfig: React.FC<TagAddedRemovedConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { tags, isLoading } = useTags(true)
  const {
    settings,
    handleTagChange,
    handleActionChange,
    handleSave,
    handleCancel,
    isFiltersModalOpen,
    setIsFiltersModalOpen,
    handleFiltersApply,
    handleDeleteFilters
  } = useTagSettings(nodeId, initialSettings)

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <Header
        title='Tag added and removed'
        icon='/images/tag.svg'
        onClose={() => {
          handleCancel()
          onClose()
        }}
      />

      {isLoading ? (
        <div className='flex-1'>
          <SidebarLoader message='Loading tags...' />
        </div>
      ) : (
        <>
          <div className='flex-1 overflow-y-auto p-6'>
            <div className='space-y-6'>
              <p className='text-base text-gray-600'>
                Starts this journey whenever a specific tag is applied to /
                removed from a contact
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
                  onDeleteClick={handleDeleteFilters}
                />
                <InfoBox
                  message='Set up filters for your tag. Contacts matching these filters will
              take the Yes branch. Everyone else will take the No branch.'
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
        </>
      )}
    </div>
  )
}
