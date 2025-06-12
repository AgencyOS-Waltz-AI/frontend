import React from 'react'
import { Info } from 'lucide-react'
import { ContactFiltersModal } from '../../modals/contact-filters/ContactFiltersModal'
import { TagSettings } from './types'
import { FilterGroup } from '../../modals/contact-filters/types'

interface FilterSectionProps {
  settings: TagSettings
  isFiltersModalOpen: boolean
  setIsFiltersModalOpen: (isOpen: boolean) => void
  handleFiltersApply: (filters: FilterGroup[]) => void
}

export const FilterSection: React.FC<FilterSectionProps> = ({
  settings,
  isFiltersModalOpen,
  setIsFiltersModalOpen,
  handleFiltersApply
}) => {
  return (
    <>
      <div className='rounded-lg border border-gray-200 p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <svg width='20' height='20' viewBox='0 0 20 20' fill='none'>
              <path
                d='M2.5 6.66667H17.5M6.66667 10H13.3333M9.16667 13.3333H10.8333'
                stroke='currentColor'
                strokeWidth='1.67'
                strokeLinecap='round'
              />
            </svg>
            <span className='font-medium text-gray-900'>Contact filters</span>
          </div>
          <button
            onClick={() => setIsFiltersModalOpen(true)}
            className='rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700'
          >
            {(settings.filterGroups || []).length > 0 ? 'Edit' : 'Add'}
          </button>
        </div>
        <p className='mt-1 text-sm text-gray-600'>
          Define the contacts to include in your automation using filters.
        </p>
        {(settings.filterGroups || []).length > 0 && (
          <div className='mt-2 text-sm text-gray-600'>
            {(settings.filterGroups || []).length} filter group(s) applied
          </div>
        )}
      </div>

      <div className='rounded-md bg-blue-50 p-4'>
        <div className='flex'>
          <div className='flex-shrink-0'>
            <Info className='h-5 w-5 text-blue-400' />
          </div>
          <div className='ml-3'>
            <p className='text-sm text-blue-700'>
              Set up filters for your tag. Contacts matching these filters will
              take the Yes branch. Everyone else will take the No branch.
            </p>
          </div>
        </div>
      </div>

      <ContactFiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        onApply={handleFiltersApply}
        initialFilters={settings.filterGroups}
      />
    </>
  )
}
