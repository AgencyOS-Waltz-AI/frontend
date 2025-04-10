'use client'

import React, { useMemo } from 'react'
import { DateRange, RangeKeyDict } from 'react-date-range'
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

interface CalenderWithTImeProps {
  title?: string,
  showDateTimePickerActionBtn?: boolean
}
export default function CalendarWithTime({ title, showDateTimePickerActionBtn = true }: CalenderWithTImeProps) {
  const { crmDispatch, crmState } = useCRM()
  const {
    dateRange = [
      { startDate: new Date(), endDate: new Date(), key: 'selection' }
    ],
    timeFrom,
    timeTo
  } = crmState.datePicker

  const handleSelect = (ranges: RangeKeyDict) => {
    const { selection } = ranges
  
    const newStartDate = selection.startDate
      ? new Date(selection.startDate)
      : new Date()
    const newEndDate = selection.endDate
      ? new Date(selection.endDate)
      : new Date()
  
    const selectedStartTime = moment(timeFrom ?? "12:00 AM", "hh:mm A")
    const selectedEndTime   = moment(timeTo   ?? "12:00 AM", "hh:mm A")
  
    newStartDate.setHours(
      selectedStartTime.hours(),
      selectedStartTime.minutes(),
      0,
      0,
    )

    if (selectedEndTime.hours() === 0 && selectedEndTime.minutes() === 0) {
      newEndDate.setHours(23, 59, 59, 999);
    } else {
      newEndDate.setHours(
        selectedEndTime.hours(),
        selectedEndTime.minutes(),
        0,
        0,
      )
    }
  
    crmDispatch({ type: "SET_DATE_FILTER", payload: true })
    crmDispatch({
      type: "SET_DATE_RANGE",
      payload: { startDate: newStartDate, endDate: newEndDate },
    })
  }

  const handleTimeChange = (value: string | null, isStart: boolean) => {
    if (value) {
      const formattedTime = moment(value, 'hh:mm A').format('hh:mm A')

      crmDispatch({
        type: isStart ? 'SET_TIME_FROM' : 'SET_TIME_TO',
        payload: formattedTime
      })

      const currentDateRange = crmState.datePicker.dateRange[0]

      const newDate = new Date(
        isStart ? currentDateRange.startDate : currentDateRange.endDate
      )
      const selectedTime = moment(value, 'hh:mm A')

      newDate.setHours(selectedTime.hours(), selectedTime.minutes(), 0)

      crmDispatch({
        type: 'SET_DATE_RANGE',
        payload: {
          startDate: isStart ? newDate : currentDateRange.startDate,
          endDate: isStart ? currentDateRange.endDate : newDate
        }
      })
    }
  }

  const formattedDateRange = useMemo(() => {
    try {
      return dateRange?.length > 0 &&
        dateRange?.[0]?.startDate &&
        dateRange?.[0]?.endDate
        ? `${moment(dateRange?.[0]?.startDate).format('MM/DD/YYYY hh:mm A')} - ${moment(
            dateRange?.[0]?.endDate
          ).format('MM/DD/YYYY hh:mm A')}`
        : `${moment(new Date()).format('MM/DD/YYYY hh:mm A')} - ${moment(
            new Date()
          ).format('MM/DD/YYYY hh:mm A')}`
    } catch (error) {
      console.log(error, 'error')
    }
  }, [dateRange])

  return (
    <div className='flex flex-col items-center gap-4 rounded-sm border border-gray-100 bg-white p-2 shadow-md shadow-gray-300'>
      <div className='relative top-2 w-full max-w-md'>
        {/* Input Field */}
        <div className='flex cursor-pointer items-center rounded-lg border border-[#2E6CFF] bg-white px-3 py-2 shadow-sm'>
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
          />
        </div>
      </div>
      <div className='relative rounded-sm border border-gray-100'>
        <DateRange
          onChange={handleSelect}
          moveRangeOnFirstSelection={false}
          ranges={dateRange}
          showMonthAndYearPickers={false}
          showDateDisplay={false}
          locale={enGB || undefined}
          // rangeColors={['transparent']}
          // className='custom-date-range'
        />

        {/* Custom Arrows */}
        <button
          className='z-2 absolute left-2 top-5 bg-white p-1 shadow-none'
          onClick={() =>
            (document.querySelector('.rdrPprevButton') as HTMLElement)?.click()
          }
        >
          <MoveLeft size={18} />
        </button>

        <button
          className='z-2 absolute right-2 top-5 w-10 bg-white p-2 shadow-none'
          onClick={() =>
            (document.querySelector('.rdrNextButton') as HTMLElement)?.click()
          }
        >
          <MoveRight size={18} />
        </button>

        <div className='flex w-full items-center space-x-4 px-2 pb-2'>
          {/* Time Pickers */}
          <div className='flex w-full gap-4 text-sm'>
            <div className='flex w-full flex-col'>
              <label className='font-semibold'>From</label>
              <TimePicker
                key={crmState?.datePicker?.timeFrom}
                className={`${!title ? 'custom-time-picker custom-time-picker-fixes' : 'custom-time-picker'}`}
                value={
                  timeFrom && moment(timeFrom, 'hh:mm A').isValid()
                    ? moment(timeFrom, 'hh:mm A').toDate()
                    : null
                }
                onChange={value => handleTimeChange(value, true)}
                format='hh:mm a'
                disableClock={true}
                clearIcon={null}
                clockIcon={null}
              />
            </div>
            <div className='flex w-full flex-col'>
              <label className='font-semibold'>To</label>
              <TimePicker
                key={crmState?.datePicker?.timeTo}
                className={`${!title ? 'custom-time-picker custom-time-picker-fixes' : 'custom-time-picker'}`}
                value={
                  timeTo && moment(timeTo, 'hh:mm A').isValid()
                    ? moment(timeTo, 'hh:mm A').toDate()
                    : null
                }
                onChange={value => handleTimeChange(value, false)}
                format='hh:mm a'
                disableClock={true}
                clearIcon={null}
                clockIcon={null}
              />
            </div>
          </div>
        </div>
        {showDateTimePickerActionBtn && (
          <div>
            <Button
              onClick={() => {
                crmDispatch({
                  type: 'SET_IS_APPLY_FILTER',
                  payload: !crmState.datePicker.isApplyFilter
                })
              }}
              className="flex h-[40px] items-center justify-center gap-[8px] rounded-[999px] border border-solid border-neutral-100 bg-blue-500 text-white px-4 py-3 hover:bg-blue-500 hover:text-white"
            >
              Apply
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
