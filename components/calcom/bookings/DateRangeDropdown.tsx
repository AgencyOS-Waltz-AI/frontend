import {
  IDateRangeDropdownProps,
  IFilter,
  IPresetDateRangeOption
} from '@/components/calcom/types/booking'
import Button from '@/components/ui/Button'
import dayjs from 'dayjs'
import React, { useCallback, useMemo } from 'react'
import CalendarView from './CalendarView'
import { getPresetDateRanges } from './constant'

const DateRangeDropdown: React.FC<IDateRangeDropdownProps> = ({
  filter,
  filters,
  setFilters,
  setOpenFilter,
  setShowCustomRange,
  setCustomRange,
  setCalendarDisplayMonth,
  onApplyFilters,
  activeTab,
  showCustomRange,
  customRange,
  calendarDisplayMonth,
  disablePrevMonth,
  disableNextMonth
}) => {
  // Handler for preset date range selection
  const handlePresetRangeClick = useCallback(
    (opt: IPresetDateRangeOption) => {
      if (opt.label === 'Custom Range') {
        setShowCustomRange(true)
        setCustomRange({ start: null, end: null })
      } else {
        setShowCustomRange(false)
        const newFilter: IFilter = {
          type: 'Date Range',
          value: opt.getRange(),
          operator: null
        }
        const updated = [
          ...filters.filter(f => f.type !== 'Date Range'),
          newFilter
        ]
        setFilters(updated)
        setOpenFilter(null)
        onApplyFilters?.(updated)
      }
    },
    [
      filters,
      setFilters,
      setOpenFilter,
      setShowCustomRange,
      setCustomRange,
      onApplyFilters
    ]
  )

  // Handler for clearing filters
  const handleClearFilters = useCallback(
    (e?: React.MouseEvent) => {
      if (e) {
        e.stopPropagation()
      }
      const cleared = filters.filter(f => f.type !== 'Date Range')
      setFilters(cleared)
      setOpenFilter(null)
      setShowCustomRange(false)
      setCustomRange({ start: null, end: null })
      setCalendarDisplayMonth(new Date())
      onApplyFilters?.(cleared)
    },
    [
      filters,
      setFilters,
      setOpenFilter,
      setShowCustomRange,
      setCustomRange,
      setCalendarDisplayMonth,
      onApplyFilters
    ]
  )

  // Handler for applying custom range
  const handleApplyCustomRange = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      if (customRange.start && customRange.end) {
        const newRange = {
          afterStart: customRange.start.toISOString(),
          beforeEnd: customRange.end.toISOString(),
          label: `${customRange.start.toLocaleDateString()} - ${customRange.end.toLocaleDateString()}`
        }
        const newFilter: IFilter = {
          type: 'Date Range',
          value: newRange,
          operator: null
        }
        const updated = [
          ...filters.filter(f => f.type !== 'Date Range'),
          newFilter
        ]
        setFilters(updated)
        setOpenFilter(null)
        setShowCustomRange(false)
        setCalendarDisplayMonth(new Date())
        onApplyFilters?.(updated)
      }
    },
    [
      customRange,
      filters,
      setFilters,
      setOpenFilter,
      setShowCustomRange,
      setCalendarDisplayMonth,
      onApplyFilters
    ]
  )

  // Handler for preset range click in custom range sidebar
  const handleSidebarPresetClick = useCallback(
    (opt: IPresetDateRangeOption) => {
      if (opt.label === 'Custom Range') {
        setShowCustomRange(true)
        setCustomRange({ start: null, end: null })
      } else {
        setShowCustomRange(false)
        const newFilter: IFilter = {
          type: 'Date Range',
          value: opt.getRange(),
          operator: null
        }
        const updated = [
          ...filters.filter(f => f.type !== 'Date Range'),
          newFilter
        ]
        setFilters(updated)
        setOpenFilter(null)
        setCalendarDisplayMonth(new Date())
        onApplyFilters?.(updated)
      }
    },
    [
      filters,
      setFilters,
      setOpenFilter,
      setShowCustomRange,
      setCustomRange,
      setCalendarDisplayMonth,
      onApplyFilters
    ]
  )

  // Handler for date selection in calendar
  const handleDateSelect = useCallback(
    (date: dayjs.Dayjs) => {
      if (!customRange.start || (customRange.start && customRange.end)) {
        setCustomRange({ start: date.toDate(), end: null })
      } else if (customRange.start && !customRange.end) {
        const startDayjs = dayjs(customRange.start)
        if (date.isBefore(startDayjs, 'date')) {
          setCustomRange({ start: date.toDate(), end: customRange.start })
        } else if (date.isSame(startDayjs, 'date')) {
          setCustomRange({ start: date.toDate(), end: date.toDate() })
        } else {
          setCustomRange({ start: customRange.start, end: date.toDate() })
        }
      }
    },
    [customRange, setCustomRange]
  )

  // Memoize disabled dates calculation
  const disabledDates = useMemo(() => {
    const today = dayjs().startOf('day')
    const disabled: string[] = []
    const range = 365
    for (let d = 1; d <= range; d++) {
      const dateToDisable =
        activeTab === 'Past' ? today.add(d, 'day') : today.subtract(d, 'day')
      disabled.push(dateToDisable.format('YYYY-MM-DD'))
    }
    return disabled
  }, [activeTab])

  return (
    <div className='w-full'>
      {activeTab === 'Past' && !showCustomRange && (
        <div className='flex flex-col gap-1 px-2'>
          {getPresetDateRanges().map(opt => (
            <Button
              key={opt.label}
              variant='clear'
              className={`text-left ${
                (opt.label === 'Custom Range' && showCustomRange) ||
                (typeof filter.value === 'object' &&
                  filter.value !== null &&
                  'label' in filter.value &&
                  filter.value.label === opt.label &&
                  (!showCustomRange || opt.label !== 'Custom Range'))
                  ? 'bg-gray-100'
                  : ''
              }`}
              onClick={() => handlePresetRangeClick(opt)}
            >
              {opt.label}
            </Button>
          ))}
          <div className='flex w-full border-t border-gray-200 p-2'>
            <Button
              variant='clear'
              className='w-full rounded-full border px-3 py-[6px] text-xs text-gray-700 hover:bg-gray-100 md:px-4 md:py-[7px] md:text-sm'
              onClick={handleClearFilters}
            >
              Clear
            </Button>
          </div>
        </div>
      )}
      {(activeTab !== 'Past' || (activeTab === 'Past' && showCustomRange)) && (
        <div className={`${activeTab === 'Past' ? 'flex gap-4' : ''}`}>
          <div className={activeTab === 'Past' ? 'w-2/3' : 'w-full'}>
            <div className='my-4'>
              <CalendarView
                className='w-full px-0 py-0 sm:px-0 sm:py-0'
                className2='border-none'
                className3='h-4 w-4 sm:h-[40px] sm:w-[40px]'
                selectedDate={dayjs(calendarDisplayMonth)}
                onDateSelect={handleDateSelect}
                onMonthChange={newDate => {
                  setCalendarDisplayMonth(newDate.toDate())
                }}
                disabledDates={disabledDates}
                disablePastDates={activeTab !== 'Past'}
                disablePrevMonth={disablePrevMonth}
                disableNextMonth={disableNextMonth}
                rangeStart={customRange.start || undefined}
                rangeEnd={customRange.end || undefined}
              />
            </div>
            <div className='flex w-full justify-between border-t border-gray-200 p-4 pt-2'>
              <Button
                variant='clear'
                className='flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-3 py-[6px] text-xs text-gray-700 hover:bg-gray-100 md:px-4 md:py-[7px] md:text-sm lg:flex-none'
                type='button'
                onClick={handleClearFilters}
              >
                Clear
              </Button>
              <Button
                variant='clear'
                className='flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-3 py-[6px] text-xs text-primary-700 hover:bg-primary-100 md:px-4 md:py-[7px] md:text-sm lg:flex-none'
                type='button'
                onClick={handleApplyCustomRange}
                disabled={!customRange.start || !customRange.end}
              >
                Apply
              </Button>
            </div>
          </div>
          {activeTab === 'Past' && showCustomRange && (
            <div className='flex w-1/3 flex-col gap-1 border-l px-2'>
              {getPresetDateRanges().map(opt => (
                <Button
                  key={opt.label}
                  variant='clear'
                  className={`text-left ${
                    showCustomRange
                      ? opt.label === 'Custom Range'
                        ? 'bg-gray-100'
                        : ''
                      : typeof filter.value === 'object' &&
                          filter.value !== null &&
                          'label' in filter.value &&
                          filter.value.label === opt.label
                        ? 'bg-gray-100'
                        : ''
                  }`}
                  onClick={() => handleSidebarPresetClick(opt)}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default DateRangeDropdown
