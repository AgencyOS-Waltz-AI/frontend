import React from 'react'
import { ContactFiltersModal } from '../../modals/contact-filters/ContactFiltersModal'
import { TagSettings } from './types'
import { FilterGroup } from '../../modals/contact-filters/types'
import Image from 'next/image'

interface FilterSectionProps {
  settings: TagSettings
  isFiltersModalOpen: boolean
  setIsFiltersModalOpen: (isOpen: boolean) => void
  handleFiltersApply: (filters: FilterGroup[]) => void
  onDeleteClick: () => void
}

export const FilterSection: React.FC<FilterSectionProps> = ({
  settings,
  isFiltersModalOpen,
  setIsFiltersModalOpen,
  handleFiltersApply,
  onDeleteClick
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
          <div className='flex items-center gap-2'>
            {(settings.filterGroups || []).length > 0 ? (
              <>
                <button
                  onClick={() => setIsFiltersModalOpen(true)}
                  className='rounded-md p-1 text-gray-500 hover:bg-gray-100'
                  title='Edit filters'
                >
                  <Image
                    src='/images/editsidebar.svg'
                    alt='Delete'
                    width={25}
                    height={25}
                  />
                </button>
                <button
                  onClick={onDeleteClick}
                  className='rounded-md p-1 text-red-500 hover:bg-red-50'
                  title='Delete filters'
                >
                  <Image
                    src='/images/trashsidebar.svg'
                    alt='Delete'
                    width={25}
                    height={25}
                  />
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsFiltersModalOpen(true)}
                className='rounded-[48px] bg-[#FE6434] px-3 py-1 text-sm font-medium text-white'
              >
                Add
              </button>
            )}
          </div>
        </div>
        <p className='mt-1 text-sm text-gray-600'>
          Define the contacts to include in your automation using filters.
        </p>
        {(settings.filterGroups || []).length > 0 && (
          <div className='mt-3 flex flex-wrap gap-2'>
            {settings.filterGroups?.map((group, index) =>
              group.conditions.map((condition, condIndex) => (
                <span
                  key={`${index}-${condIndex}`}
                  className='inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600'
                >
                  {condition.field}
                </span>
              ))
            )}
          </div>
        )}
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
