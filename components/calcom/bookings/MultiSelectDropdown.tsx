import {
  IMultiSelectDropdownProps,
  IOption
} from '@/components/calcom/types/booking'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import { Checkbox } from '@/components/ui/checkbox'
import { AlertCircle, Loader2 } from 'lucide-react'
import React, { useCallback, useEffect, useState } from 'react'

const MultiSelectDropdown: React.FC<IMultiSelectDropdownProps> = ({
  filter,
  multiSelectDraft,
  handleFilterSearchChange,
  availableEventTypes,
  availableMembers,
  handleMultiSelectCheckboxChange,
  handleFilterAction,
  isLoadingEventTypes = false,
  eventTypesError = null
}) => {
  // Local state for search input to prevent focus loss
  const [localSearchValue, setLocalSearchValue] = useState<string>('')

  const options =
    filter.type === 'Event Type' ? availableEventTypes : availableMembers
  const selected = multiSelectDraft[filter.type] || []
  const selectedOptions = options.filter((opt: IOption) =>
    selected.includes(opt.value)
  )
  const unselectedOptions = options.filter(
    (opt: IOption) =>
      !selected.includes(opt.value) &&
      (!localSearchValue ||
        opt.label.toLowerCase().includes(localSearchValue.toLowerCase()))
  )

  // Handler for checkbox change
  const handleCheckboxChange = useCallback(
    (optValue: string, checked: boolean) => {
      handleMultiSelectCheckboxChange(filter.type, optValue, !!checked)
    },
    [filter.type, handleMultiSelectCheckboxChange]
  )

  // Handler for clear button click
  const handleClearClick = useCallback(() => {
    handleFilterAction({ action: 'clear', filterType: filter.type })
  }, [filter.type, handleFilterAction])

  // Handler for apply button click
  const handleApplyClick = useCallback(() => {
    // Update the parent search state before applying
    handleFilterSearchChange(filter.type, localSearchValue)
    handleFilterAction({
      action: 'apply',
      filterType: filter.type,
      multiSelectDraftArg: multiSelectDraft
    })
  }, [
    filter.type,
    localSearchValue,
    multiSelectDraft,
    handleFilterSearchChange,
    handleFilterAction
  ])

  useEffect(() => {
    setLocalSearchValue(filter.search || '')
  }, [filter.search])

  return (
    <>
      <div className='border-b border-gray-200 p-4 pb-2'>
        <Input
          id={`filter-search-${filter.type}`}
          name={`filter-search-${filter.type}`}
          type='text'
          placeholder='Search'
          value={localSearchValue}
          onChange={value => setLocalSearchValue(value || '')}
          className='w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2'
        />
      </div>
      <Label
        text='INDIVIDUAL'
        className='px-4 pt-2 text-xs font-semibold tracking-wider text-gray-500'
      />
      {/* Loading state */}
      {filter.type === 'Event Type' && isLoadingEventTypes && (
        <div className='flex items-center justify-center py-8'>
          <div className='flex items-center gap-2 text-sm text-gray-500'>
            <Loader2 className='h-4 w-4 animate-spin' />
            Loading event types...
          </div>
        </div>
      )}
      {/* Error state */}
      {filter.type === 'Event Type' && eventTypesError && (
        <div className='flex items-center justify-center py-8'>
          <div className='flex items-center gap-2 text-sm text-red-500'>
            <AlertCircle className='h-4 w-4' />
            {eventTypesError}
          </div>
        </div>
      )}
      <div className='max-h-60 overflow-y-auto px-2 pb-2'>
        {[...selectedOptions, ...unselectedOptions].map((opt: IOption) => (
          <div
            key={opt.value}
            className={`flex cursor-pointer items-center gap-2 rounded-lg px-1 py-2 text-sm`}
          >
            <Checkbox
              checked={selected.includes(opt.value)}
              onCheckedChange={checked =>
                handleCheckboxChange(opt.value, !!checked)
              }
              className='mr-1 h-4 w-4 cursor-pointer rounded border-gray-300 accent-primary-600'
            />
            {opt.label}
          </div>
        ))}
      </div>
      <div className='flex justify-between border-t border-gray-200 p-4 pt-2'>
        <Button
          variant={'clear'}
          className='flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-3 py-[6px] text-xs text-gray-700 hover:bg-gray-100 md:px-4 md:py-[7px] md:text-sm lg:flex-none'
          type='button'
          onClick={handleClearClick}
        >
          Clear
        </Button>
        <Button
          variant={'clear'}
          className='flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-3 py-[6px] text-xs text-primary-700 hover:bg-primary-100 md:px-4 md:py-[7px] md:text-sm lg:flex-none'
          type='button'
          onClick={handleApplyClick}
          disabled={
            !(
              multiSelectDraft[filter.type] &&
              multiSelectDraft[filter.type].length > 0
            )
          }
        >
          Apply
        </Button>
      </div>
    </>
  )
}

export default MultiSelectDropdown
