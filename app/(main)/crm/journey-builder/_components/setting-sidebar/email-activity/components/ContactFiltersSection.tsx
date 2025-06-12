import { Pencil, Trash2 } from 'lucide-react'
import { FilterGroup } from '../../modals/contact-filters/types'

interface ContactFiltersSectionProps {
  filterGroups?: FilterGroup[]
  onEditClick: () => void
  onDeleteClick: () => void
}

export const ContactFiltersSection = ({
  filterGroups,
  onEditClick,
  onDeleteClick
}: ContactFiltersSectionProps) => (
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
        {(filterGroups || []).length > 0 ? (
          <>
            <button
              onClick={onEditClick}
              className='rounded-md p-1 text-gray-500 hover:bg-gray-100'
              title='Edit filters'
            >
              <Pencil className='h-5 w-5' />
            </button>
            <button
              onClick={onDeleteClick}
              className='rounded-md p-1 text-red-500 hover:bg-red-50'
              title='Delete filters'
            >
              <Trash2 className='h-5 w-5' />
            </button>
          </>
        ) : (
          <button
            onClick={onEditClick}
            className='rounded-[48px] bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700'
          >
            Add
          </button>
        )}
      </div>
    </div>
    <p className='mt-1 text-sm text-gray-600'>
      Define the contacts to include in your automation using filters.
    </p>

    {(filterGroups || []).length > 0 && (
      <div className='mt-3 flex flex-wrap gap-2'>
        {filterGroups?.map((group, index) =>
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
)
