import {
  IFilter,
  IFilterBarProps,
  IFilterChipProps,
  IFilterOperator,
  IOption
} from '@/components/calcom/types/booking'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { calcomApi } from '../api/client'
import { IEventType } from '../types/event'
import AttendeeEmailDropdown from './AttendeeEmailDropdown'
import DateRangeDropdown from './DateRangeDropdown'
import MultiSelectDropdown from './MultiSelectDropdown'

const FilterBar = ({
  filters,
  setFilters,
  availableMembers,
  onApplyFilters,
  activeTab
}: IFilterBarProps) => {
  const [openFilter, setOpenFilter] = useState<string | null>(null)
  const [showFilterTypeDropdown, setShowFilterTypeDropdown] =
    useState<boolean>(false)
  const [filterTypeSearch, setFilterTypeSearch] = useState<string>('')
  const [attendeeEmailDraft, setAttendeeEmailDraft] = useState<{
    value: string
    operator: IFilterOperator
    idx: number | null
  }>({ value: '', operator: 'is', idx: null })
  const [multiSelectDraft, setMultiSelectDraft] = useState<{
    [key: string]: string[]
  }>({})
  const [customRange, setCustomRange] = useState<{
    start: Date | null
    end: Date | null
  }>({ start: null, end: null })
  const [showCustomRange, setShowCustomRange] = useState<boolean>(false)
  const [calendarDisplayMonth, setCalendarDisplayMonth] = useState<Date>(
    new Date()
  )

  // New state for API integration
  const [isLoadingEventTypes, setIsLoadingEventTypes] = useState<boolean>(false)
  const [eventTypesError, setEventTypesError] = useState<string | null>(null)
  const [fetchedEventTypes, setFetchedEventTypes] = useState<IOption[]>([])

  const filterBtnRef = useRef<HTMLButtonElement>(null)
  const filterDropdownRef = useRef<HTMLDivElement>(null)

  const today = new Date()
  const isCurrentMonth =
    calendarDisplayMonth.getFullYear() === today.getFullYear() &&
    calendarDisplayMonth.getMonth() === today.getMonth()

  let disablePrevMonth = false
  let disableNextMonth = false
  if (activeTab === 'Past') {
    disableNextMonth = isCurrentMonth
  } else {
    disablePrevMonth = isCurrentMonth
  }

  // Function to fetch event types from API
  const fetchEventTypes = useCallback(async () => {
    try {
      setIsLoadingEventTypes(true)
      setEventTypesError(null)
      const response = await calcomApi.getEventTypes()
      const data = response.data || []
      const transformedEventTypes = data.map((item: IEventType) => ({
        value: item.id.toString(),
        label: item.title
      }))
      setFetchedEventTypes(transformedEventTypes)
    } catch (error) {
      console.error('Error fetching event types:', error)
      setEventTypesError('Failed to load event types')
      setFetchedEventTypes([])
    } finally {
      setIsLoadingEventTypes(false)
    }
  }, [])

  // Memoized getSelectedLabels to avoid unnecessary recalculation
  const getSelectedLabels = useCallback(
    (
      filter: IFilter,
      availableEventTypes: IOption[],
      availableMembers: IOption[]
    ): string[] => {
      switch (filter.type) {
        case 'Event Type':
          return Array.isArray(filter.value)
            ? filter.value.map(val => {
                const found = availableEventTypes.find(opt => opt.value === val)
                return found ? found.label : val
              })
            : []
        case 'Member':
          return Array.isArray(filter.value)
            ? filter.value.map(val => {
                const found = availableMembers.find(opt => opt.value === val)
                return found ? found.label : val
              })
            : []
        case 'Attendee Email':
          return filter.value ? [filter.value] : []
        default:
          return []
      }
    },
    [availableMembers]
  )

  // Memoize the filter type list for the add filter dropdown
  const availableFilterTypes = useMemo(
    () =>
      [
        'Event Type',
        'Member',
        'Attendee Email',
        'Booking UID',
        'Date Range'
      ].filter(type => !filters.find(f => f.type === type)),
    [filters]
  )

  // --- Handler Functions ---
  const handleShowFilterTypeDropdown = () => {
    setShowFilterTypeDropdown(!showFilterTypeDropdown)
    setOpenFilter(null)
  }

  const handleOpenFilter = (filterType: string) => {
    setOpenFilter(openFilter === filterType ? null : filterType)
    // Reset calendar display month when opening Date Range filter
    if (filterType === 'Date Range' && openFilter !== filterType) {
      setCalendarDisplayMonth(new Date())
    }

    // Fetch event types when Event Type filter is opened, but only if we don't already have data
    if (
      filterType === 'Event Type' &&
      openFilter !== filterType &&
      fetchedEventTypes.length === 0 &&
      !isLoadingEventTypes
    ) {
      fetchEventTypes()
    }
  }

  const handleFilterSearchChange = useCallback(
    (filterType: string, value: string) => {
      // Only update if the value actually changed to prevent unnecessary re-renders
      const currentFilter = filters.find(f => f.type === filterType)
      if (currentFilter?.search !== value) {
        const newFilters = filters.map(f =>
          f.type === filterType ? { ...f, search: value } : f
        )
        setFilters(newFilters)
      }
    },
    [filters]
  )

  const setAttendeeEmailDraftOptimized = useCallback(
    (draft: {
      value: string
      operator: IFilterOperator
      idx: number | null
    }) => {
      // Only update if the value actually changed to prevent unnecessary re-renders
      if (
        attendeeEmailDraft.value !== draft.value ||
        attendeeEmailDraft.operator !== draft.operator ||
        attendeeEmailDraft.idx !== draft.idx
      ) {
        setAttendeeEmailDraft(draft)
      }
    },
    [
      attendeeEmailDraft.value,
      attendeeEmailDraft.operator,
      attendeeEmailDraft.idx
    ]
  )

  // Unified handler for filter actions
  const handleFilterAction = ({
    action,
    filterType,
    idx,
    multiSelectDraftArg,
    attendeeEmailDraftArg
  }: {
    action: 'clear' | 'cancel' | 'apply'
    filterType?: string
    idx?: number
    multiSelectDraftArg?: { [key: string]: string[] }
    attendeeEmailDraftArg?: {
      value: string
      operator: IFilterOperator
      idx: number | null
    }
  }) => {
    switch (action) {
      case 'clear': {
        if (!filterType) return
        const newFilters = filters.filter(f => f.type !== filterType)
        setFilters(newFilters)
        setOpenFilter(null)
        if (onApplyFilters) onApplyFilters(newFilters)
        break
      }

      case 'cancel': {
        if (typeof idx !== 'number') return
        const newFilters = filters.filter((_, i) => i !== idx)
        setFilters(newFilters)
        setAttendeeEmailDraft({ value: '', operator: 'is', idx: null })
        setOpenFilter(null)
        if (onApplyFilters) onApplyFilters(newFilters)
        break
      }

      case 'apply': {
        if (filterType === 'Event Type' || filterType === 'Member') {
          const newFilters = filters.map(f =>
            f.type === filterType
              ? {
                  ...f,
                  value:
                    multiSelectDraftArg && multiSelectDraftArg[filterType]
                      ? multiSelectDraftArg[filterType]
                      : []
                }
              : f
          )
          setFilters(newFilters)
          setOpenFilter(null)
          if (onApplyFilters) onApplyFilters(newFilters)
        } else if (
          (filterType === 'Attendee Email' || filterType === 'Booking UID') &&
          typeof idx === 'number' &&
          attendeeEmailDraftArg
        ) {
          const newFilters = filters.map((f, i) =>
            i === idx
              ? {
                  ...f,
                  value:
                    attendeeEmailDraftArg.idx === idx
                      ? attendeeEmailDraftArg.value
                      : f.value,
                  operator:
                    attendeeEmailDraftArg.idx === idx
                      ? attendeeEmailDraftArg.operator
                      : f.operator
                }
              : f
          )
          setFilters(newFilters as IFilter[])
          setAttendeeEmailDraft({ value: '', operator: 'is', idx: null })
          setOpenFilter(null)
          if (onApplyFilters) onApplyFilters(newFilters as IFilter[])
        }
        break
      }
    }
  }

  const handleAddFilterType = (type: string) => {
    switch (type) {
      case 'Event Type':
      case 'Member':
        setFilters([...filters, { type, value: [], operator: null }])
        break

      case 'Attendee Email':
      case 'Booking UID':
        setFilters([...filters, { type, value: '', operator: 'is' }])
        break

      case 'Date Range':
        if (activeTab === 'Past') {
          // Default to last 7 days for Past tab
          const now = new Date()
          const beforeEnd = new Date(now)
          const afterStart = new Date(now)
          afterStart.setDate(now.getDate() - 6)
          const newFilter: IFilter = {
            type: 'Date Range',
            value: {
              afterStart: afterStart.toISOString(),
              beforeEnd: beforeEnd.toISOString(),
              label: 'Last 7 Days'
            },
            operator: null
          }
          const updatedFilters = [
            ...filters.filter(f => f.type !== 'Date Range'),
            newFilter
          ]
          setFilters(updatedFilters)
          if (onApplyFilters) onApplyFilters(updatedFilters)
        } else {
          // For other tabs, just add the filter with no value, wait for user to select
          const newFilter: IFilter = {
            type: 'Date Range',
            value: {
              afterStart: '',
              beforeEnd: '',
              label: ''
            },
            operator: null
          }
          const updatedFilters = [
            ...filters.filter(f => f.type !== 'Date Range'),
            newFilter
          ]
          setFilters(updatedFilters)
        }
        break

      default:
        break
    }

    setShowFilterTypeDropdown(false)
    setFilterTypeSearch('')
  }

  // Function to handle checkbox change for multi-select filters
  const handleMultiSelectCheckboxChange = useCallback(
    (filterType: string, optValue: string, checked: boolean) => {
      setMultiSelectDraft(draft => {
        let newValue = Array.isArray(draft[filterType])
          ? [...draft[filterType]]
          : []
        if (checked === true) {
          if (!newValue.includes(optValue)) newValue.push(optValue)
        } else if (checked === false) {
          newValue = newValue.filter(v => v !== optValue)
        }
        return {
          ...draft,
          [filterType]: newValue
        }
      })
    },
    []
  )

  // Subcomponent for rendering a single filter chip
  const FilterChip = ({
    filter,
    getSelectedLabels,
    availableEventTypes,
    availableMembers,
    handleOpenFilter,
    children
  }: IFilterChipProps) => {
    const icon = <SlidersHorizontal className='h-4 w-4' />
    const selectedLabels = getSelectedLabels(
      filter,
      availableEventTypes,
      availableMembers
    )
    return (
      <div
        className={`relative flex cursor-pointer items-center gap-2 rounded-xl border border-gray-300 bg-white px-3 py-1.5 hover:bg-[#ECEDEF]`}
        onClick={() => handleOpenFilter(filter.type)}
      >
        {/* Icon and label */}
        <span className='flex items-center gap-1 font-medium text-gray-700'>
          <span className='mr-1 inline-flex items-center justify-center rounded p-1'>
            {icon}
          </span>
          {filter.type}
          {/* Show value for all filter types if appropriate */}
          {(filter.type === 'Event Type' || filter.type === 'Member') &&
            selectedLabels.length > 0 && (
              <span className='ml-1 rounded bg-gray-100 px-2 text-xs text-gray-900'>
                {selectedLabels[0]}
              </span>
            )}
          {(filter.type === 'Event Type' || filter.type === 'Member') &&
            selectedLabels.length > 1 && (
              <span className='rounded bg-gray-100 px-2 text-xs text-gray-900'>
                +{selectedLabels.length - 1}
              </span>
            )}
          {(filter.type === 'Attendee Email' ||
            filter.type === 'Booking UID') && (
            <>
              <span className='ml-1 font-normal text-gray-500'>
                {filter.operator && filter.operator !== 'is'
                  ? String(filter.operator).replace(/^./, c => c.toLowerCase())
                  : 'is'}
              </span>
              {filter.operator !== 'is empty' &&
                filter.operator !== 'not empty' &&
                typeof filter.value === 'string' &&
                filter.value && (
                  <span className='ml-1 rounded bg-gray-100 px-2 text-xs text-gray-900'>
                    {filter.value}
                  </span>
                )}
            </>
          )}
          {filter.type === 'Date Range' &&
            typeof filter.value === 'object' &&
            filter.value !== null &&
            'label' in filter.value && (
              <span className='ml-1 rounded bg-gray-100 px-2 text-xs text-gray-900'>
                {filter.value.label}
              </span>
            )}
        </span>
        {/* Dropdown arrow */}
        <ChevronDown className='ml-1 h-4 w-4 text-gray-500' />
        {/* Dropdown for this filter chip */}
        {children}
      </div>
    )
  }

  useEffect(() => {
    if (openFilter) {
      const filter = filters.find(f => f.type === openFilter)
      if (
        filter &&
        (filter.type === 'Event Type' || filter.type === 'Member')
      ) {
        setMultiSelectDraft(draft => ({
          ...draft,
          [openFilter]: Array.isArray(filter.value) ? filter.value : []
        }))
      }
      if (
        filter &&
        (filter.type === 'Attendee Email' || filter.type === 'Booking UID')
      ) {
        setAttendeeEmailDraft({
          value: filter.value,
          operator: filter.operator,
          idx: filters.findIndex(f => f.type === filter.type)
        })
      }
    }
  }, [openFilter, filters])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as Node
      if (
        showFilterTypeDropdown &&
        filterDropdownRef.current &&
        !filterDropdownRef.current.contains(target) &&
        filterBtnRef.current &&
        !filterBtnRef.current.contains(target)
      ) {
        setShowFilterTypeDropdown(false)
      }
      if (
        openFilter &&
        filterDropdownRef.current &&
        !filterDropdownRef.current.contains(target)
      ) {
        setOpenFilter(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [showFilterTypeDropdown, openFilter])

  useEffect(() => {
    if (openFilter === 'Date Range') {
      const presetLabels = [
        'Today',
        'Last 7 Days',
        'Last 30 Days',
        'Month To Date',
        'Year To Date',
        'Custom Range'
      ]
      const dateRangeFilter = filters.find(f => f.type === 'Date Range')
      if (
        dateRangeFilter &&
        dateRangeFilter.value &&
        dateRangeFilter.value.label &&
        !presetLabels.includes(dateRangeFilter.value.label)
      ) {
        setShowCustomRange(true)
      }
    }
  }, [openFilter, filters])

  return (
    <div
      className='relative mb-3 flex flex-wrap items-center gap-2'
      style={{ position: 'relative' }}
    >
      {/* Show Filters button if no filters selected */}
      {filters.length === 0 ? (
        <span ref={filterBtnRef} style={{ display: 'inline-block' }}>
          <Button
            variant='clear'
            className='flex items-center gap-2 rounded-8 bg-[#ECEDEF] px-2 py-2 text-sm font-medium text-[#5C6167]'
            onClick={handleShowFilterTypeDropdown}
            type='button'
          >
            <SlidersHorizontal className='h-5 w-5' /> Filters
          </Button>
        </span>
      ) : (
        <>
          {/* Render a chip for each filter type */}
          {filters.map((filter, idx) => (
            <FilterChip
              key={filter.type}
              filter={filter}
              getSelectedLabels={getSelectedLabels}
              availableEventTypes={fetchedEventTypes}
              availableMembers={availableMembers}
              handleOpenFilter={handleOpenFilter}
            >
              {openFilter === filter.type && (
                <div
                  className={`absolute left-0 z-[100] mt-2 rounded-xl border border-gray-200 bg-white p-0 shadow-2xl ${
                    activeTab === 'Past' && showCustomRange
                      ? 'w-[580px]'
                      : 'w-96'
                  }`}
                  style={{ top: '110%' }}
                  ref={filterDropdownRef}
                  onClick={e => e.stopPropagation()}
                >
                  {/* Event Type, Member: multi-select dropdown */}
                  {(filter.type === 'Event Type' ||
                    filter.type === 'Member') && (
                    <MultiSelectDropdown
                      filter={filter}
                      multiSelectDraft={multiSelectDraft}
                      handleFilterSearchChange={handleFilterSearchChange}
                      availableEventTypes={fetchedEventTypes}
                      availableMembers={availableMembers}
                      handleMultiSelectCheckboxChange={
                        handleMultiSelectCheckboxChange
                      }
                      handleFilterAction={handleFilterAction}
                      isLoadingEventTypes={
                        filter.type === 'Event Type'
                          ? isLoadingEventTypes
                          : false
                      }
                      eventTypesError={
                        filter.type === 'Event Type' ? eventTypesError : null
                      }
                    />
                  )}
                  {/* Attendee Email: operator + input + apply/clear */}
                  {(filter.type === 'Attendee Email' ||
                    filter.type === 'Booking UID') && (
                    <AttendeeEmailDropdown
                      filter={filter}
                      idx={idx}
                      attendeeEmailDraft={attendeeEmailDraft}
                      setAttendeeEmailDraft={setAttendeeEmailDraftOptimized}
                      handleFilterAction={handleFilterAction}
                    />
                  )}

                  {filter.type === 'Date Range' && (
                    <DateRangeDropdown
                      filter={filter}
                      filters={filters}
                      setFilters={setFilters}
                      setOpenFilter={setOpenFilter}
                      setShowCustomRange={setShowCustomRange}
                      setCustomRange={setCustomRange}
                      setCalendarDisplayMonth={setCalendarDisplayMonth}
                      onApplyFilters={onApplyFilters}
                      activeTab={activeTab || ''}
                      showCustomRange={showCustomRange}
                      customRange={customRange}
                      calendarDisplayMonth={calendarDisplayMonth}
                      disablePrevMonth={disablePrevMonth}
                      disableNextMonth={disableNextMonth}
                    />
                  )}
                </div>
              )}
            </FilterChip>
          ))}
          {/* Plus button to add more filters (now includes Attendees Name, Attendee Email, Booking UID) */}
          {availableFilterTypes.length > 0 && (
            <span ref={filterBtnRef} style={{ display: 'inline-block' }}>
              <Button
                variant='clear'
                className='ml-2 flex items-center justify-center rounded-xl border border-gray-300 bg-white px-3 py-0.5 text-2xl text-gray-700 hover:bg-[#ECEDEF]'
                onClick={handleShowFilterTypeDropdown}
                type='button'
              >
                +
              </Button>
            </span>
          )}
        </>
      )}

      {/* Filter Type Dropdown - show all 3 options if not already selected */}
      {showFilterTypeDropdown && (
        <div
          ref={filterDropdownRef}
          style={{
            position: 'absolute',
            left: filterBtnRef.current?.offsetLeft ?? 0,
            top:
              (filterBtnRef.current?.offsetTop ?? 0) +
              (filterBtnRef.current?.offsetHeight ?? 0) +
              0,
            minWidth: 220,
            maxWidth: '90vw',
            zIndex: 1000
          }}
          className='z-40 mt-2 w-64 max-w-[90vw] rounded-lg border border-gray-200 bg-white p-2 shadow-lg'
        >
          <Input
            id='filter-type-search'
            name='filter-type-search'
            type='text'
            className='mb-2 w-full rounded-full border bg-transparent px-4 py-2 text-sm'
            placeholder='Placeholder'
            value={filterTypeSearch}
            onChange={setFilterTypeSearch}
          />

          <hr className='-mx-2 border-gray-200' />
          <ul className='py-2'>
            {availableFilterTypes
              .filter(type =>
                type.toLowerCase().includes(filterTypeSearch.toLowerCase())
              )
              .map(type => (
                <li
                  key={type}
                  className='cursor-pointer rounded px-2 py-2 text-sm text-gray-700'
                  onClick={() => handleAddFilterType(type)}
                >
                  {type}
                </li>
              ))}
          </ul>
        </div>
      )}

      {/* Clear all filters button (right side) */}
      {filters.length > 0 && (
        <Button
          variant='clear'
          className='ml-4 flex items-center gap-1 border-none bg-transparent text-base font-medium text-gray-500 outline-none hover:text-gray-700'
          onClick={() => {
            setFilters([])
            setCustomRange({ start: null, end: null })
            if (onApplyFilters) onApplyFilters([])
          }}
          type='button'
        >
          <span className='text-xl'>
            <X className='h-4 w-4' />
          </span>{' '}
          Clear
        </Button>
      )}
    </div>
  )
}

export default FilterBar
