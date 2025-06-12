import React from 'react'
import { FormSubmissionConfigProps } from './types'
import { useFormSubmission } from './useFormSubmission'
import { Header } from '../components/Header'
import { FormSelector } from './FormSelector'
import { FilterSection } from './FilterSection'
import { Footer } from '../components/Footer'
import { ContactFiltersModal } from '../../modals/contact-filters/ContactFiltersModal'
import { useNodeFilters } from '@/hooks/journey/use-node-filters/useNodeFilters'
import Button from '@/components/ui/Button'
import { FilterGroup } from '../../modals/contact-filters/types'

export const FormSubmissionConfig: React.FC<FormSubmissionConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const {
    settings,
    isFiltersModalOpen,
    setIsFiltersModalOpen,
    handleFormChange,
    handleFiltersApply
  } = useFormSubmission(nodeId, initialSettings)

  const { getFiltersForNode, updateFiltersForNode } = useNodeFilters(
    nodeId,
    settings.filterGroups
  )

  const handleApplyFilters = (filters: FilterGroup[]) => {
    updateFiltersForNode(nodeId, filters)
    handleFiltersApply(filters)
    setIsFiltersModalOpen(false)
  }

  return (
    <>
      <div className='flex h-full flex-col'>
        <Header
          nodeId={nodeId}
          title='User submit a form'
          icon='/images/user-tick.svg'
          onClose={onClose}
        />

        <div className='flex-1 overflow-y-auto p-6'>
          <div className='space-y-6'>
            <p className='text-base text-gray-600'>
              Starts this journey whenever a contact fills out and submits one
              of your web forms.
            </p>

            <div className='space-y-4'>
              <FormSelector
                value={settings.formId}
                onChange={handleFormChange}
              />
              <FilterSection
                filterGroups={settings.filterGroups}
                onOpenFilters={() => setIsFiltersModalOpen(true)}
              />
            </div>
          </div>
        </div>

        <Footer
          onClose={onClose}
          onSave={() => {
            // Add any save logic here if needed
            onClose()
          }}
        />
      </div>

      <Button onClick={() => setIsFiltersModalOpen(true)}>
        Configure Filters
      </Button>

      <ContactFiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        onApply={handleApplyFilters}
        initialFilters={getFiltersForNode(nodeId)}
      />
    </>
  )
}
