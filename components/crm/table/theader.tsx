'use client'
import React, { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { ColumnDef } from '@tanstack/react-table'
import { Checkbox } from '@/components/ui/checkbox'
import { CRMFilter } from '../CRMFilter'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useLeads } from '@/hooks/business-logic-hooks/useLeads'
import Button from '@/components/ui/Button'
import { Search, Settings, X, Loader2 } from 'lucide-react'
import { InputShadcnui } from '@/components/ui/InputShadcnui'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import {
  customFieldCreatedMethodOptions,
  customFieldTypeOptions
} from '@/utils/constants'
import { getCustomFields } from '@/lib/crm-services'
import { debounce } from 'lodash'

interface CustomField {
  id: string
  name: string
  className?: string
  tableClassName?: string
}

interface TableHeaderProps<T> {
  selectedData: T[]
  columns: ColumnDef<T, unknown>[]
  toggleColumnVisibility?: (columnKey: string) => void
  hiddenColumns?: string[]
  selectedKeywords?: string[]
  removeKeyword?: (keyword: string) => void
  title: string
  searchTerm?: string
  setSearchTerm?: (term: string) => void
  searchType?: string
  setSearchType?: (type: string) => void
  searchCreatedMethod?: string
  setSearchCreatedMethod?: (createdMethod: string) => void
  onBulkDelete?: (selectedData: T[]) => Promise<void>
  tableType?: string
}

const LOCAL_STORAGE_KEY = 'leads_column_visibility'

export const TableHeader = <T,>({
  searchTerm,
  setSearchTerm,
  searchType,
  setSearchType,
  searchCreatedMethod,
  setSearchCreatedMethod,
  selectedData,
  columns,
  toggleColumnVisibility,
  hiddenColumns,
  selectedKeywords = [],
  removeKeyword,
  title,
  onBulkDelete,
  tableType
}: TableHeaderProps<T>) => {
  const { crmDispatch, crmState } = useCRM()
  const { exportLeads, isExporting } = useLeads()

  const [columnSearchTerm, setColumnSearchTerm] = useState('')
  const [customFields, setCustomFields] = useState<CustomField[]>([])
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [isActionRunning, setIsActionRunning] = useState(false)
  const [isLoadingCustomFields, setIsLoadingCustomFields] = useState(true) // Add this state
  const [columnVisibility, setColumnVisibility] = useState<
    Record<string, boolean>
  >({})
  const popupRef = useRef<HTMLDivElement>(null)

  const getData = () => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return []
      return JSON.parse(localStorage.getItem('selectedEmails') || '[]')
    } catch (e) {
      console.error('Error parsing selected emails:', e)
      return []
    }
  }

  const data = getData()

  // console.log('data==>', data)

  const handleExportLeads = async () => {
    try {
      crmDispatch({ type: 'SET_EXPORT_DATA_STATUS', payload: true })
      await exportLeads(data)
      crmDispatch({ type: 'SET_EXPORT_DATA_STATUS', payload: false })
    } catch (error) {
      console.error('Error exporting leads:', error)
      crmDispatch({ type: 'SET_EXPORT_DATA_STATUS', payload: false })
    }
  }

  useEffect(() => {
    if (tableType === 'campaigns') {
      return
    }
    const fetchCustomFields = async () => {
      setIsLoadingCustomFields(true)
      try {
        const response = await getCustomFields(
          { page: 1, items_per_page: 100, sort_order: 'asc' },
          () => {}
        )
        if (response?.data) {
          setCustomFields(response.data)
          // Initialize custom fields as hidden by default
          const initialVisibility = response.data.reduce(
            (acc, field) => ({
              ...acc,
              [field.name]: false
            }),
            {}
          )

          // Load saved visibility settings from localStorage
          const saved = localStorage.getItem(LOCAL_STORAGE_KEY)
          const savedVisibility = saved ? JSON.parse(saved) : {}

          // Merge saved settings with default settings, ensuring custom fields start hidden if not saved
          const mergedVisibility = {
            ...initialVisibility,
            ...savedVisibility
          }

          setColumnVisibility(mergedVisibility)

          // Update global state
          crmDispatch({
            type: 'SET_COLUMN_VISIBILITY',
            payload: mergedVisibility
          })

          // Hide columns that should be hidden
          Object.entries(mergedVisibility).forEach(([key, visible]) => {
            if (!visible) toggleColumnVisibility?.(key)
          })
        }
      } catch (error) {
        console.error('Error fetching custom fields:', error)
      } finally {
        setIsLoadingCustomFields(false)
      }
    }
    if (tableType !== 'tags') fetchCustomFields()
  }, [toggleColumnVisibility, crmDispatch, tableType])

  const handleToggleColumn = (columnKey: string) => {
    const updated = {
      ...columnVisibility,
      [columnKey]: !columnVisibility[columnKey]
    }

    setColumnVisibility(updated)
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
    toggleColumnVisibility?.(columnKey)

    crmDispatch({
      type: 'SET_COLUMN_VISIBILITY',
      payload: updated
    })
  }

  const debounceTagSearch = useCallback(
    debounce((search: string) => {
      setSearchTerm?.(search)
    }, 300),
    []
  )

  const filteredColumns = columns.filter(col => {
    const columnKey = 'accessorKey' in col ? col.accessorKey : col.id
    return columnKey !== 'actions' && columnKey !== 'select'
  })

  const filteredDefaultColumns = filteredColumns.filter(col => {
    const columnKey = (
      'accessorKey' in col ? col.accessorKey : col.id
    )?.toString()
    const columnName =
      typeof col.header === 'function' ? columnKey : col.header?.toString()

    const isCustomField = customFields.some(field => field.name === columnName)

    return (
      !isCustomField &&
      columnName?.toLowerCase().includes(columnSearchTerm.toLowerCase())
    )
  })

  const filteredCustomFields = customFields.filter(field =>
    field.name?.toLowerCase().includes(columnSearchTerm.toLowerCase())
  )

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        setIsPopupOpen(false)
      }
    }

    if (isPopupOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isPopupOpen])

  if (title === 'Tags') {
    return (
      <div className='mb-5 flex items-center space-x-4'>
        <div className='relative w-64'>
          <Search className='absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400' />
          <InputShadcnui
            type='text'
            name='search'
            id='search-input'
            placeholder='Search by tag'
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              debounceTagSearch?.(e.target.value)
            }
            className='h-10 rounded-3xl border-gray-200 pl-10 placeholder-gray-200 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0'
          />
        </div>
        {selectedData?.length > 0 && (
          <div className='flex items-center space-x-4 text-sm'>
            <span className='text-sm font-medium text-[#646363]'>
              {selectedData.length} Selected
            </span>
            {isActionRunning ? (
              <div className='flex items-center space-x-2 text-[#FF5C39]'>
                <Loader2 className='h-4 w-4 animate-spin' />
                <span>Deleting {selectedData.length} tags</span>
              </div>
            ) : (
              <div
                className='flex cursor-pointer items-center space-x-2 text-[#FF5C39]'
                title='Delete selected tags'
                onClick={async () => {
                  setIsActionRunning(true)
                  await onBulkDelete?.(selectedData)
                  setIsActionRunning(false)
                }}
              >
                <Image
                  src={'/images/trash-alt.svg'}
                  alt='trash'
                  width={20}
                  height={20}
                />
                <div> Delete</div>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      {/* Your existing CRMFilter / Tag / Custom Field UI skipped for brevity */}

      <div className='flex items-center justify-between pb-5'>
        <div className='flex items-center justify-between space-x-4'>
          <span className='mb-0.5 text-2xl font-semibold text-black'>
            {title}
          </span>
          {data?.length > 0 && (
            <div className='flex items-center space-x-4'>
              <span className='text-sm font-medium text-[#1D2126]'>
                {data.length} Selected
              </span>
              <Button
                onClick={() => {
                  crmDispatch({
                    type: 'SET_IS_COMPAIGN_CREATE_MODAL',
                    payload: true
                  })
                  localStorage.setItem('massEmail', 'false')
                }}
                className='flex h-[40px] items-center gap-2 bg-transparent text-sm text-[#5C6167] hover:bg-transparent'
              >
                <Image
                  src={'/images/mail-time.svg'}
                  alt='mail-time'
                  width={20}
                  height={20}
                />
                Send Email
                {/* <span className='hidden sm:inline'>Send Email</span> */}
              </Button>
            </div>
          )}
        </div>
        {tableType === 'leads' && (
          <div className='flex gap-2'>
            <Button
              className='flex h-[40px] items-center gap-2 bg-transparent text-sm text-[#5C6167] hover:bg-transparent'
              onClick={handleExportLeads}
              disabled={isExporting}
            >
              {isExporting ? (
                <>
                  <Loader2 className='h-4 w-4 animate-spin' />
                  Exporting...
                </>
              ) : (
                <>
                  <Image
                    src={'/images/document-download.svg'}
                    alt='download'
                    width={20}
                    height={20}
                  />
                  <span className='hidden sm:inline'>Export Leads</span>
                </>
              )}
            </Button>
            {/* <div className='group relative'> */}
            <div className='group relative' ref={popupRef}>
              <Button
                className='flex h-[40px] items-center gap-2 bg-transparent text-sm text-[#5C6167] hover:bg-transparent'
                // onMouseEnter={() => setIsPopupOpen(true)}
                onClick={() => setIsPopupOpen(!isPopupOpen)}
              >
                <Settings className='h-4 w-4' />
                <span className='hidden sm:inline'>Manage Columns</span>
              </Button>
              <div
                className={`absolute right-0 z-50 mt-2 max-h-[400px] min-w-[300px] overflow-y-auto rounded-lg border border-gray-200 bg-white p-3 shadow-lg ${isPopupOpen ? 'block' : 'hidden'}`}
                // onMouseEnter={() => setIsPopupOpen(true)}
                // onMouseLeave={() => setIsPopupOpen(false)}
              >
                {/* Search */}
                <div className='mb-4'>
                  <div className='relative'>
                    <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
                    <input
                      type='text'
                      placeholder='Search'
                      value={columnSearchTerm}
                      onChange={e => setColumnSearchTerm(e.target.value)}
                      className='w-full rounded-[25px] border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm outline-none focus:border-gray-300'
                    />
                  </div>
                </div>
                <hr className='-mx-3 my-2 w-[calc(100%+24px)] border-t border-gray-200' />
                {/* Default Columns */}
                <div className='mb-4'>
                  <h3 className='mb-3 text-base font-semibold text-gray-900'>
                    Default Columns
                  </h3>
                  <div className='space-y-2'>
                    {filteredDefaultColumns.map(col => {
                      const columnKey = (
                        'accessorKey' in col ? col.accessorKey : col.id
                      )?.toString()
                      if (!columnKey) return null
                      const isChecked =
                        columnVisibility[columnKey] !== undefined
                          ? columnVisibility[columnKey]
                          : true

                      return (
                        <label
                          key={columnKey}
                          className='flex cursor-pointer items-center gap-3 rounded-md px-1 py-1.5 hover:bg-gray-50'
                        >
                          <Checkbox
                            checked={isChecked}
                            onCheckedChange={() =>
                              handleToggleColumn(columnKey)
                            }
                            className='h-[18px] w-[18px] rounded-[4px] border-[#FF5C39] data-[state=checked]:bg-[#FF5C39]'
                          />
                          <span className='text-sm'>
                            {typeof col.header === 'function'
                              ? columnKey
                              : col.header}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </div>
                {/* Custom Fields */}
                <div>
                  <h3 className='mb-3 text-base font-semibold text-gray-900'>
                    Custom
                  </h3>
                  <div className='space-y-2'>
                    {isLoadingCustomFields ? (
                      // Loading State
                      <div className='flex items-center space-x-3 px-1 py-4'>
                        <div className='animate-spin'>
                          <Loader2 className='h-4 w-4 text-gray-400' />
                        </div>
                        <span className='text-sm text-gray-500'>
                          Loading custom fields...
                        </span>
                      </div>
                    ) : (
                      filteredCustomFields.map(field => {
                        const isChecked =
                          columnVisibility[field.name] !== undefined
                            ? columnVisibility[field.name]
                            : false

                        return (
                          <label
                            key={field.id}
                            className='flex cursor-pointer items-center gap-3 rounded-md px-1 py-1.5 hover:bg-gray-50'
                          >
                            <Checkbox
                              checked={isChecked}
                              onCheckedChange={() =>
                                handleToggleColumn(field.name)
                              }
                              className='h-[18px] w-[18px] rounded-[4px] border-gray-200 bg-gray-100 data-[state=checked]:bg-[#FF5C39]'
                            />
                            <span className='text-sm text-gray-700'>
                              {field.name}
                            </span>
                          </label>
                        )
                      })
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {selectedKeywords?.length > 0 && (
        <div className='flex flex-wrap gap-2 pb-4'>
          {selectedKeywords.map(keyword => (
            <div
              key={keyword}
              className='flex items-center gap-1 rounded-lg bg-[#EAF0FF] px-2 py-1 text-sm'
            >
              email: {keyword}
              <X
                className='h-4 w-4 cursor-pointer text-blue-500'
                onClick={() => removeKeyword?.(keyword)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
