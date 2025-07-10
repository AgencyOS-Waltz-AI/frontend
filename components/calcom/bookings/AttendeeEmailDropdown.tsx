import {
  IAttendeeEmailDropdownProps,
  IFilterOperator
} from '@/components/calcom/types/booking'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import React, { useCallback, useEffect, useState } from 'react'

const AttendeeEmailDropdown: React.FC<IAttendeeEmailDropdownProps> = ({
    filter,
    idx,
    attendeeEmailDraft,
    setAttendeeEmailDraft,
    handleFilterAction
  }) => {
    // Local state for input value to prevent focus loss
    const [localInputValue, setLocalInputValue] = useState<string>('')

    const operatorValue =
      attendeeEmailDraft.idx === idx
        ? attendeeEmailDraft.operator
        : filter.operator
    const selectValue: string =
      typeof operatorValue === 'string' && operatorValue ? operatorValue : 'is'

    const currentOperator =
      (attendeeEmailDraft.idx === idx
        ? attendeeEmailDraft.operator
        : filter.operator) || 'is'

    // Handler for Select value change
    const handleSelectValueChange = useCallback(
      (value: string) => {
        setAttendeeEmailDraft({
          value: localInputValue,
          operator: value as IFilterOperator,
          idx
        })
      },
      [localInputValue, setAttendeeEmailDraft, idx]
    )

    // Handler for Cancel button click
    const handleCancelClick = useCallback(() => {
      handleFilterAction({ action: 'cancel', idx })
    }, [handleFilterAction, idx])

    // Handler for Apply button click
    const handleApplyClick = useCallback(() => {
      // Update the attendeeEmailDraft with current local values before applying
      const updatedDraft = {
        value: localInputValue,
        operator: currentOperator,
        idx
      }
      handleFilterAction({
        action: 'apply',
        filterType: filter.type,
        idx,
        attendeeEmailDraftArg: updatedDraft
      })
    }, [localInputValue, currentOperator, idx, handleFilterAction, filter.type])

    // Handler for Input value change
    const handleInputChange = useCallback((value: string) => {
      setLocalInputValue(value || '')
    }, [])

    // Initialize local input value when component mounts or when attendeeEmailDraft changes
    useEffect(() => {
      const inputValueRaw =
        attendeeEmailDraft.idx === idx ? attendeeEmailDraft.value : filter.value
      const inputValue: string =
        typeof inputValueRaw === 'string' && inputValueRaw ? inputValueRaw : ''
      setLocalInputValue(inputValue)
    }, [attendeeEmailDraft.idx, attendeeEmailDraft.value, filter.value, idx])

    return (
      <div className='flex flex-col gap-3 p-4'>
        <Select value={selectValue} onValueChange={handleSelectValueChange}>
          <SelectTrigger className='w-full rounded-lg border border-gray-300 px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-primary-500'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent position='popper' className='z-[200]'>
            <SelectItem value='is'>Is</SelectItem>
          </SelectContent>
        </Select>
        {currentOperator !== 'is empty' && currentOperator !== 'not empty' && (
          <Input
            id={`attendee-email-input-${idx}`}
            name={`attendee-email-input-${idx}`}
            type='text'
            placeholder=''
            value={localInputValue}
            onChange={handleInputChange}
            className='w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-base focus:outline-none'
          />
        )}
        <div className='mt-2 flex justify-between'>
          <Button
            variant={'clear'}
            className='flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-3 py-[6px] text-xs text-gray-700 hover:bg-gray-100 md:px-4 md:py-[7px] md:text-sm lg:flex-none'
            type='button'
            onClick={handleCancelClick}
          >
            Cancel
          </Button>
          <Button
            variant={'clear'}
            className='flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-3 py-[6px] text-xs text-primary-700 hover:bg-primary-100 md:px-4 md:py-[7px] md:text-sm lg:flex-none'
            type='button'
            onClick={handleApplyClick}
            disabled={
              currentOperator !== 'is empty' &&
              currentOperator !== 'not empty' &&
              !localInputValue
            }
          >
            Apply
          </Button>
        </div>
      </div>
    )
  }



export default AttendeeEmailDropdown
