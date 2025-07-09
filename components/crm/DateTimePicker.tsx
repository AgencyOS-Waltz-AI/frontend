'use client'

import React, { useMemo, useState } from 'react'
import { DateRange, Range, RangeKeyDict } from 'react-date-range'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import TimePicker from 'react-time-picker'
import 'react-time-picker/dist/TimePicker.css'
import 'react-clock/dist/Clock.css'
import { MoveLeft, MoveRight } from 'lucide-react'
import moment from 'moment'
import Image from 'next/image'
import { useCRM } from '@/context/crm-context/CRMContext'
import { enGB } from 'date-fns/locale'
import Button from '@/components/ui/Button'
import { useLeads } from '@/hooks/business-logic-hooks/useLeads'

interface CalendarWithTimeProps {
  title?: string
  showDateTimePickerActionBtn?: boolean
}

export default function CalendarWithTime({
  title,
  showDateTimePickerActionBtn = true
}: CalendarWithTimeProps) {
  const { crmDispatch, crmState } = useCRM()
  const { fetchLeads } = useLeads()

  const [localDateRange, setLocalDateRange] = useState<Range[]>([
    {
      startDate: crmState.datePicker.dateRange[0]?.startDate ?? new Date(),
      endDate: crmState.datePicker.dateRange[0]?.endDate ?? new Date(),
      key: 'selection'
    }
  ])
  const [localTimeFrom, setLocalTimeFrom] = useState(
    crmState.datePicker.timeFrom
  )
  const [localTimeTo, setLocalTimeTo] = useState(crmState.datePicker.timeTo)
  const [isLoading, setIsLoading] = useState(false)

  const handleSelect = (ranges: RangeKeyDict) => {
    const { selection } = ranges
    setLocalDateRange([selection])
  }

  const handleTimeChange = (value: string | null, isStart: boolean) => {
    if (value) {
      const formattedTime = moment(value, 'hh:mm A').format('hh:mm A')
      if (isStart) {
        setLocalTimeFrom(formattedTime)
      } else {
        setLocalTimeTo(formattedTime)
      }
    }
  }

  const handleApply = async () => {
    setIsLoading(true)

    // console.log(localDateRange, 'localDateRange')

    const newStartDate = localDateRange[0]?.startDate
      ? new Date(localDateRange[0].startDate)
      : new Date()
    const newEndDate = localDateRange[0]?.endDate
      ? new Date(localDateRange[0].endDate)
      : new Date()

    const selectedStartTime = moment(localTimeFrom ?? '12:00 AM', 'hh:mm A')
    const selectedEndTime = moment(localTimeTo ?? '12:00 AM', 'hh:mm A')

    newStartDate.setHours(
      selectedStartTime.hours(),
      selectedStartTime.minutes(),
      0,
      0
    )

    if (selectedEndTime.hours() === 0 && selectedEndTime.minutes() === 0) {
      newEndDate.setHours(23, 59, 59, 999)
    } else {
      newEndDate.setHours(
        selectedEndTime.hours(),
        selectedEndTime.minutes(),
        0,
        0
      )
    }

    setTimeout(async () => {
      crmDispatch({ type: 'SET_DATE_FILTER', payload: true })
      crmDispatch({
        type: 'SET_DATE_RANGE',
        payload: { startDate: newStartDate, endDate: newEndDate }
      })
      crmDispatch({ type: 'SET_TIME_FROM', payload: localTimeFrom })
      crmDispatch({ type: 'SET_TIME_TO', payload: localTimeTo })
      crmDispatch({
        type: 'SET_IS_APPLY_FILTER',
        payload: !crmState.datePicker.isApplyFilter
      })

      const currentFilters = crmState.leadsFilters || []

      const newFilter = {
        column: 'createdAt',
        operator: 'between',
        value: [newStartDate, newEndDate]
      }

      const payload = [
        ...currentFilters.filter(filter => filter.column !== newFilter.column),
        newFilter
      ]

      crmDispatch({
        type: 'SET_LEADS_FILTERS',
        payload: payload
      })

      await fetchLeads(true, true, payload)

      setIsLoading(false)
    }, 1500)
  }

  const formattedDateRange = useMemo(() => {
    try {
      return localDateRange?.[0]?.startDate && localDateRange?.[0]?.endDate
        ? `${moment(localDateRange[0].startDate).format('MM/DD/YYYY hh:mm A')} - ${moment(
            localDateRange[0].endDate
          ).format('MM/DD/YYYY hh:mm A')}`
        : `${moment(new Date()).format('MM/DD/YYYY hh:mm A')} - ${moment(
            new Date()
          ).format('MM/DD/YYYY hh:mm A')}`
    } catch (error) {
      console.error(error)
      return ''
    }
  }, [localDateRange])

  return (
    <div className='flex flex-col items-center gap-4 rounded-sm border border-gray-100 bg-white p-2 shadow-md shadow-gray-300'>
      <div className='relative top-2 w-full max-w-md'>
        <div className='flex cursor-pointer items-center rounded-lg border border-[#D3D6DA] bg-white px-3 py-2 text-[#1D2126] shadow-sm'>
          <input
            type='text'
            readOnly
            value={formattedDateRange}
            className='w-full cursor-pointer bg-transparent text-xs focus:outline-none'
          />
          <Image
            src={`/images/calendar.svg`}
            alt={` Icon`}
            width={20}
            height={20}
            style={{
              filter:
                'brightness(0) saturate(100%) invert(36%) sepia(9%) saturate(636%) hue-rotate(182deg) brightness(94%) contrast(87%)'
            }}
          />
        </div>
      </div>

      <div className='relative rounded-sm border border-gray-100'>
        <DateRange
          onChange={handleSelect}
          moveRangeOnFirstSelection={false}
          ranges={localDateRange}
          showMonthAndYearPickers={false}
          showDateDisplay={false}
          locale={enGB}
          rangeColors={['#FE6434']}
          // className='custom-date-range'
        />

        {/* Custom Navigation */}
        <button
          className='z-2 absolute left-2 top-5 bg-white p-1 shadow-none'
          onClick={() =>
            (document.querySelector('.rdrPprevButton') as HTMLElement)?.click()
          }
        >
          <MoveLeft size={18} color='#5C6167' />
        </button>
        <button
          className='z-2 absolute right-2 top-5 w-10 bg-white p-2 shadow-none'
          onClick={() =>
            (document.querySelector('.rdrNextButton') as HTMLElement)?.click()
          }
        >
          <MoveRight size={18} color='#5C6167' />
        </button>

        <div className='flex w-full items-center space-x-4 px-2 pb-2'>
          <div className='flex w-full gap-4 text-sm'>
            <div className='flex w-full flex-col'>
              <label className='font-semibold text-[#1D2126]'>From</label>
              <TimePicker
                key={localTimeFrom}
                className={`${!title ? 'custom-time-picker custom-time-picker-fixes' : 'custom-time-picker'}`}
                value={
                  localTimeFrom && moment(localTimeFrom, 'hh:mm A').isValid()
                    ? moment(localTimeFrom, 'hh:mm A').toDate()
                    : null
                }
                onChange={value => handleTimeChange(value, true)}
                format='hh:mm a'
                disableClock
                clearIcon={null}
                clockIcon={null}
              />
            </div>
            <div className='flex w-full flex-col'>
              <label className='font-semibold text-[#1D2126]'>To</label>
              <TimePicker
                key={localTimeTo}
                className={`${!title ? 'custom-time-picker custom-time-picker-fixes' : 'custom-time-picker'}`}
                value={
                  localTimeTo && moment(localTimeTo, 'hh:mm A').isValid()
                    ? moment(localTimeTo, 'hh:mm A').toDate()
                    : null
                }
                onChange={value => handleTimeChange(value, false)}
                format='hh:mm a'
                disableClock
                clearIcon={null}
                clockIcon={null}
              />
            </div>
          </div>
        </div>

        {showDateTimePickerActionBtn && (
          <div>
            <Button
              onClick={handleApply}
              disabled={isLoading}
              variant={'orange'}
              className='flex h-[40px] items-center justify-center gap-[8px] rounded-[999px] border border-solid border-neutral-100 bg-[#FE6434] px-4 py-3 text-white hover:bg-[#FE6434]/90 hover:text-white'
            >
              {isLoading ? 'Applying...' : 'Apply'}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
