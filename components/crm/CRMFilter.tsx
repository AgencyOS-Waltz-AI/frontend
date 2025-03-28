'use client'

import React, { useEffect, useState } from 'react'
import { AlignLeft, ChevronDown, Sparkles, Trash2, X } from 'lucide-react'
import { CRMFieldFilter } from './CRMFieldFilter'
import { useCRM } from '@/context/crm-context/CRMContext'
import CalendarWithTime from './DateTimePicker'
import moment from 'moment'
import { useRouter } from 'next/navigation'

interface CrmFilterProps {
  title?: string
}
export function CRMFilter({ title }: CrmFilterProps) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)
  const [formattedDateRange, setFormattedDateRange] = useState('')
  const navigate = useRouter()

  const [isFilterPopoverOpen, setIsFilterPopoverOpen] =
    React.useState<boolean>(false)
  const { crmState, crmDispatch } = useCRM()
  const { dateRange } = crmState.datePicker

  const handleRemoveKeywordFilter = (key: string, column: string) => {
    crmDispatch({
      type: 'CRM_FILTERS',
      payload: {
        crm_columns_selected: crmState.crm_columns_selected.filter(
          item => item?.key !== key
        ),
        selected_columns: crmState.selected_columns.filter(item => item !== key)
      }
    })
    crmDispatch({
      type: 'TEMP_CRM_FILTERS',
      payload: {
        temp_column_selected: Object.fromEntries(
          Object.entries(crmState.temp_column_selected || {}).filter(
            ([key]) => key !== column
          )
        )
      }
    })
  }

  const handleNavigateFromAI = () => {
    crmDispatch({ type: 'SET_IS_SHOWING_COPILOT_SIDEBAR', payload: true })
    navigate.push('/crm/builder')
  }

  const handleRemoveAllKeyword = () => {
    crmDispatch({
      type: 'CRM_FILTERS',
      payload: {
        crm_columns_selected: [],
        selected_columns: []
      }
    })
    crmDispatch({
      type: 'TEMP_CRM_FILTERS',
      payload: { temp_column_selected: {} }
    })
  }

  useEffect(() => {
    if (dateRange?.[0]?.startDate && dateRange?.[0]?.endDate) {
      setFormattedDateRange(
        `${moment(dateRange[0]?.startDate).format('MM/DD/YYYY hh:mm A')} - 
         ${moment(dateRange[0]?.endDate).format('MM/DD/YYYY hh:mm A')}`
      )
    } else {
      setFormattedDateRange('Select Date Range') // Handle empty case
    }
  }, [dateRange])

  // console.log(crmState?.crm_columns_selected, 'crmState?.crm_columns_selected')
  return (
    <>
      <div className='flex items-start justify-between pb-2 pt-4'>
        <div className='flex gap-3'>
          <CRMFieldFilter
            isPopoverOpen={isFilterPopoverOpen}
            setIsPopoverOpen={value => {
              setIsFilterPopoverOpen(value)
              setIsDatePickerOpen(false)
            }}
            filteredFields={
              title === 'Campaigns'
                ? [
                    {
                      name: 'Campaign Name',
                      key: 'campaignName'
                    },
                    {
                      name: 'Tag Name',
                      key: 'tagName'
                    },
                    {
                      name: 'Status',
                      key: 'status'
                    },
                    {
                      name: 'Start date',
                      key: 'startDate'
                    },
                    // {
                    //   name: 'Number of emails sending',
                    //   key: 'numberOfEmailsWhenSending'
                    // },
                    // {
                    //   name: 'Number of emails opened',
                    //   key: 'numberOfEmailsOpened'
                    // }
                  ]
                : [
                    {
                      name: 'First Name',
                      key: 'firstName'
                    },
                    {
                      name: 'Last Name',
                      key: 'lastName'
                    },
                    {
                      name: 'Email',
                      key: 'userEmail'
                    },
                    {
                      name: 'Phone',
                      key: 'phoneNumber'
                    },
                    {
                      name: 'Name',
                      key: 'name'
                    },
                    {
                      name: 'Type',
                      key: 'typeOf'
                    }
                  ]
            }
            filterElement={
              <button className='flex h-[40px] items-center justify-center gap-[8px] rounded-[48px] bg-[#2E6CFF] px-4 py-3 text-white hover:bg-[#4169E1]/90'>
                <AlignLeft className='h-4 w-4' />
                Filter
              </button>
            }
          />
          <div
            className={`${isDatePickerOpen ? 'relative' : ''}`}
            onMouseLeave={() => {
              if (!isFilterPopoverOpen) {
                setIsDatePickerOpen(!isDatePickerOpen)
              }
            }}
          >
            <div
              onMouseEnter={() => {
                if (!isFilterPopoverOpen) {
                  setIsDatePickerOpen(!isDatePickerOpen)
                }
              }}
              className='flex h-[40px] items-center justify-between gap-[8px] rounded-lg border border-solid border-neutral-100 bg-[#EAF0FF] px-4 py-3 text-xs font-normal md:min-w-[300px] lg:min-w-[360px] lg:text-sm'
            >
              <span>{formattedDateRange}</span>
              <ChevronDown className='h-4 w-4' />
            </div>
            {isDatePickerOpen && (
              <div
                onMouseLeave={() => {
                  if (!isFilterPopoverOpen) {
                    setIsDatePickerOpen(!isDatePickerOpen)
                  }
                }}
                className='z-2 absolute top-10'
              >
                <CalendarWithTime title={title} />
              </div>
            )}
          </div>
          {crmState?.crm_columns_selected?.length > 0 && (
            <div
              className={`${crmState.crm_columns_selected.length > 2 ? 'hidden items-baseline space-x-4 lg:flex' : 'flex items-center space-x-4'}`}
            >
              <div className='grid grid-cols-2 gap-2'>
                {crmState.crm_columns_selected
                  .slice(0, 2)
                  ?.map((item, index) => (
                    <div
                      key={index}
                      className='flex items-center justify-between rounded-md bg-[#EAF0FF] px-2 py-2 text-sm'
                    >
                      <div>
                        {' '}
                        {item?.column} :{' '}
                        <span className='text-[#3762D0]'>{item?.value}</span>
                      </div>

                      <div
                        onClick={() =>
                          handleRemoveKeywordFilter(item.key, item.column)
                        }
                        className='cursor-pointer text-blue-500'
                      >
                        <X size={20} />
                      </div>
                    </div>
                  ))}
              </div>
              <div
                onClick={handleRemoveAllKeyword}
                className='flex cursor-pointer items-center space-x-1 text-sm text-[#646363]'
              >
                <Trash2 size={18} />
                <div>Clear All</div>
              </div>
            </div>
          )}
        </div>

        {title !== 'Campaigns' && (
          <button
            onClick={handleNavigateFromAI}
            className='flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#2E6CFF,#5A41E1,#C140D1)] px-6 py-2.5 font-medium text-white shadow-md transition hover:opacity-90 md:px-4 md:py-2 md:text-xs lg:text-lg'
          >
            <Sparkles className='h-5 w-5' />
            Ask Walter
          </button>
        )}
      </div>
      <div className='hidden gap-3 lg:flex'>
        {crmState?.crm_columns_selected?.slice(2).map((item, index) => (
          <div
            key={index + 2}
            className='flex items-center justify-between rounded-md bg-[#EAF0FF] px-2 py-2 text-sm'
          >
            <div>
              {item?.column} :{' '}
              <span className='text-[#3762D0]'>{item?.value}</span>
            </div>
            <div
              onClick={() => handleRemoveKeywordFilter(item.key, item.column)}
              className='cursor-pointer text-blue-500'
            >
              <X size={20} />
            </div>
          </div>
        ))}
      </div>
      {crmState?.crm_columns_selected?.length > 0 && (
        <div
          className={`${crmState?.crm_columns_selected?.length >= 2 ? 'flex items-baseline space-x-4 lg:hidden' : 'flex items-center space-x-4'}`}
        >
          {/* <div
              className={`${crmState.crm_columns_selected.length > 1 ? 'grid grid-cols-2 gap-2' : ''}`}
            > */}
          <div className='flex flex-wrap gap-2'>
            {crmState?.crm_columns_selected?.length > 2
              ? crmState.crm_columns_selected?.map((item, index) => (
                  <div
                    key={index}
                    className='flex items-center justify-between rounded-md bg-[#EAF0FF] px-2 py-2 text-sm'
                  >
                    <div>
                      {' '}
                      {item?.column} :{' '}
                      <span className='text-[#3762D0]'>{item?.value}</span>
                    </div>

                    <div
                      onClick={() =>
                        handleRemoveKeywordFilter(item.key, item.column)
                      }
                      className='cursor-pointer text-blue-500'
                    >
                      <X size={20} />
                    </div>
                  </div>
                ))
              : crmState.crm_columns_selected
                  .slice(2, 0)
                  ?.map((item, index) => (
                    <div
                      key={index}
                      className='flex items-center justify-between rounded-md bg-[#EAF0FF] px-2 py-2 text-sm'
                    >
                      <div>
                        {' '}
                        {item?.column} :{' '}
                        <span className='text-[#3762D0]'>{item?.value}</span>
                      </div>

                      <div
                        onClick={() =>
                          handleRemoveKeywordFilter(item.key, item.column)
                        }
                        className='cursor-pointer text-blue-500'
                      >
                        <X size={20} />
                      </div>
                    </div>
                  ))}
          </div>
          {crmState?.crm_columns_selected?.length >= 2 && (
            <div
              onClick={handleRemoveAllKeyword}
              className='flex cursor-pointer items-center space-x-1 whitespace-nowrap text-sm text-[#646363]'
            >
              <Trash2 size={18} />
              <div>Clear All</div>
            </div>
          )}
        </div>
      )}
    </>
  )
}
