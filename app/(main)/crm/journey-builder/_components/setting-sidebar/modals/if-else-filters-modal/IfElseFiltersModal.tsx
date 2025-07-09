// app/(main)/crm/journey-builder/_components/setting-sidebar/modals/if-else-filters-modal/IfElseFiltersModal.tsx
import React from 'react'
import { X } from 'lucide-react'
import Button from '@/components/ui/Button'
import { FilterGroupComponent } from './FilterGroup'
import { useFilters } from './useFilters'
import { IfElseFiltersModalProps } from './types'

export const IfElseFiltersModal: React.FC<IfElseFiltersModalProps> = ({
  isOpen,
  onClose,
  onApply,
  initialFilters = []
}) => {
  // console.log('initial if/else filters: ', initialFilters)
  const {
    filterGroups,
    addFilterGroup,
    addCondition,
    removeFilterGroup,
    removeCondition,
    updateCondition
  } = useFilters(initialFilters)

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
      <div className='w-[1288px] rounded-[16px] bg-white p-6'>
        <div className='flex items-center justify-between p-4'>
          <h2 className='text-lg font-semibold'>Define if/else conditions</h2>
          <button onClick={onClose} className='rounded-[30px] bg-[#F6F6F6] p-2'>
            <X className='h-5 w-5' />
          </button>
        </div>

        <div className='max-h-[60vh] overflow-y-auto p-4'>
          <p className='mb-4 text-sm text-gray-600'>
            Define the conditions for your if/else branch. Contacts matching
            these conditions will take the Yes branch, everyone else will take
            the No branch.
          </p>

          {filterGroups.map((group, groupIndex) => (
            <React.Fragment key={groupIndex}>
              <FilterGroupComponent
                group={group}
                groupIndex={groupIndex}
                onAddCondition={() => addCondition(groupIndex)}
                onRemoveGroup={() => removeFilterGroup(groupIndex)}
                onUpdateCondition={(conditionIndex, field, value) =>
                  updateCondition(groupIndex, conditionIndex, field, value)
                }
                onRemoveCondition={conditionIndex =>
                  removeCondition(groupIndex, conditionIndex)
                }
              />

              {groupIndex < filterGroups.length - 1 && (
                <div className='mb-4 flex justify-start pl-4'>
                  <div className='text-sm font-bold text-gray-600'>OR</div>
                </div>
              )}

              {groupIndex === filterGroups.length - 1 && (
                <Button
                  onClick={addFilterGroup}
                  className='mb-4 flex flex-row items-center justify-center gap-1 rounded-[28px] border border-[#D3D6DA] border-gray-200 bg-[#FFF] px-4 py-1 text-sm'
                >
                  <AddIcon />
                  OR
                </Button>
              )}
            </React.Fragment>
          ))}

          <div className='flex justify-end gap-2 border-t p-4'>
            <Button
              variant='ghost'
              className='rounded-[28px] px-5 py-2'
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant='primary'
              className='rounded-[28px] px-5 py-2'
              onClick={() => onApply(filterGroups)}
            >
              Apply
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

const AddIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='16'
    height='16'
    viewBox='0 0 16 16'
    fill='none'
  >
    <path
      d='M8.50065 5.3335C8.50065 5.05735 8.27679 4.8335 8.00065 4.8335C7.72451 4.8335 7.50065 5.05735 7.50065 5.3335V7.50016H5.33398C5.05784 7.50016 4.83398 7.72402 4.83398 8.00016C4.83398 8.27631 5.05784 8.50016 5.33398 8.50016H7.50065V10.6668C7.50065 10.943 7.72451 11.1668 8.00065 11.1668C8.27679 11.1668 8.50065 10.943 8.50065 10.6668V8.50016H10.6673C10.9435 8.50016 11.1673 8.27631 11.1673 8.00016C11.1673 7.72402 10.9435 7.50016 10.6673 7.50016H8.50065V5.3335Z'
      fill='#5C6167'
    />
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M14.6673 8.00016C14.6673 11.6821 11.6825 14.6668 8.00065 14.6668C4.31875 14.6668 1.33398 11.6821 1.33398 8.00016C1.33398 4.31826 4.31875 1.3335 8.00065 1.3335C11.6825 1.3335 14.6673 4.31826 14.6673 8.00016ZM13.6673 8.00016C13.6673 11.1298 11.1303 13.6668 8.00065 13.6668C4.87104 13.6668 2.33398 11.1298 2.33398 8.00016C2.33398 4.87055 4.87104 2.3335 8.00065 2.3335C11.1303 2.3335 13.6673 4.87055 13.6673 8.00016Z'
      fill='#5C6167'
    />
  </svg>
)
