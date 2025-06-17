'use client'
import Button from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/checkbox'
import { Search, Settings, X } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { InputShadcnui } from '@/components/ui/InputShadcnui'
import { CRMFilter } from '../CRMFilter'
import { useCRM } from '@/context/crm-context/CRMContext'
import { Loader2 } from 'lucide-react'
import { useLeads } from '@/hooks/business-logic-hooks/useLeads'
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
}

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
  onBulkDelete
}: TableHeaderProps<T>) => {
  const { crmDispatch } = useCRM()
  const { exportLeads, isExporting } = useLeads()
  // const hasCleared = useRef(false)

  const getData = () => {
    // if (!hasCleared.current) {
    //   console.log('inside if')
    //   localStorage.removeItem('selectedEmails')
    //   hasCleared.current = true
    //   return []
    // }
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return []
      }
      return JSON.parse(localStorage.getItem('selectedEmails') || '[]')
    } catch (e) {
      console.error('Error parsing selected emails:', e)
      return []
    }
  }

  const data = getData()

  const handleExportLeads = async () => {
    try {
      crmDispatch({
        type: 'SET_EXPORT_DATA_STATUS',
        payload: true
      })

      await exportLeads(data)

      crmDispatch({
        type: 'SET_EXPORT_DATA_STATUS',
        payload: false
      })
    } catch (error) {
      console.error('Error exporting leads:', error)

      crmDispatch({
        type: 'SET_EXPORT_DATA_STATUS',
        payload: false
      })
    }
  }

  return (
    <div>
      {title === 'Campaigns' ? (
        <div>
          <CRMFilter title={title} />
        </div>
      ) : title === 'Tags' ? (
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
                setSearchTerm?.(e.target.value)
              }
              className='h-10 rounded-3xl border-[#D3D6DA] pl-10 placeholder-gray-200 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0'
            />
          </div>
          {selectedData?.length > 0 && (
            <div className='flex flex-wrap md:flex-nowrap items-center gap-2.5 md:gap-4 justify-start text-sm'>
              <span className='text-sm font-medium text-[#646363]'>
                {selectedData.length} Selected
              </span>
              <div
                className='flex cursor-pointer items-center space-x-2 text-[#FF5C39]'
                onClick={async () => await onBulkDelete?.(selectedData)}
              >
                <Image
                  src={'/images/trash-alt.svg'}
                  alt='trash'
                  width={20}
                  height={20}
                />
                <div> Delete</div>
              </div>
            </div>
          )}
        </div>
      ) : title === 'Custom Fields' ? (
        <div className='mb-5 flex items-center space-x-4 flex-wrap gap-2'>
          <div className='relative w-64'>
            <Search className='absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400' />
            <InputShadcnui
              type='text'
              name='search'
              id='search-name-input'
              placeholder='Search by field name'
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSearchTerm?.(e.target.value)
              }
              className='h-10 rounded-3xl border-[#D3D6DA] pl-10 placeholder-gray-200 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0'
            />
          </div>
          <div className='relative'>
            <Select value={searchType} onValueChange={setSearchType}>
              <SelectTrigger className='w-[240px] border-[#D3D6DA] focus:ring-0 focus:ring-offset-0 focus:outline-none focus:border-[#D3D6DA]'>
                <SelectValue placeholder='Type' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem key='all' value='all'>
                  Type
                </SelectItem>
                {customFieldTypeOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.text}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className='relative'>
            <Select
              value={searchCreatedMethod}
              onValueChange={setSearchCreatedMethod}
            >
              <SelectTrigger className='w-[240px] border-[#D3D6DA] focus:ring-0 focus:ring-offset-0 focus:outline-none focus:border-[#D3D6DA]'>
                <SelectValue placeholder='Created Method' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem key='all' value='all'>
                  Created Method
                </SelectItem>
                {customFieldCreatedMethodOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.text}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {/* {selectedData?.length > 0 && (
            <div className='flex items-center space-x-4 text-sm'>
              <span className='text-sm font-medium text-[#646363]'>
                {selectedData.length} Selected
              </span>
              <div
                className='flex cursor-pointer items-center space-x-2 text-[#FF5C39]'
                onClick={async () => await onBulkDelete?.(selectedData)}
              >
                <Image
                  src={'/images/trash-alt.svg'}
                  alt='trash'
                  width={20}
                  height={20}
                />
                <div> Delete</div>
              </div>
            </div>
          )} */}
        </div>
      ) : (
        <div>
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

                  <div className='flex gap-2'>
                    <Button
                      onClick={() => {
                        crmDispatch({
                          type: 'SET_CAMPAIGN_INCLUDED_TAGS',
                          payload: {
                            campaignIncludedTags: []
                          }
                        })
                        crmDispatch({
                          type: 'SET_CAMPAIGN_EXCLUDED_TAGS',
                          payload: {
                            campaignExcludedTags: []
                          }
                        })
                        localStorage.setItem('massEmail', 'false')
                        crmDispatch({
                          type: 'SET_IS_COMPAIGN_CREATE_MODAL',
                          payload: true
                        })
                      }}
                      className='flex items-center gap-2 bg-transparent text-sm text-[#5C6167] hover:bg-transparent'
                    >
                      <Image
                        src={'/images/mail-time.svg'}
                        alt='mail-time'
                        width={20}
                        height={20}
                      />
                      Send Email
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <div className='flex gap-2'>
              <Button
                className='flex items-center gap-2 bg-transparent text-sm text-[#5C6167] hover:bg-transparent'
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
                    Export Leads
                  </>
                )}
              </Button>

              <div className='group relative'>
                <Button className='flex items-center gap-2 bg-transparent text-sm text-[#5C6167] hover:bg-transparent'>
                  <Settings className='h-4 w-4' />
                  Manage Columns
                </Button>
                <div className='absolute right-0 mt-0 hidden rounded-md border bg-white p-2 shadow-lg group-hover:block'>
                  {columns
                    .filter(col => {
                      const columnKey =
                        'accessorKey' in col ? col.accessorKey : col.id
                      return columnKey !== 'actions' && columnKey !== 'select' // Prevent hiding select and actions columns
                    })
                    .map(col => {
                      const columnKey = (
                        'accessorKey' in col ? col.accessorKey : col.id
                      )?.toString()
                      return (
                        columnKey && (
                          <label
                            key={columnKey}
                            className='flex cursor-pointer items-center gap-2 p-2 text-xs hover:bg-gray-100'
                          >
                            <Checkbox
                              className='border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
                              checked={!hiddenColumns?.includes(columnKey)}
                              onCheckedChange={() =>
                                toggleColumnVisibility?.(columnKey)
                              }
                            />
                            {typeof col.header === 'function'
                              ? columnKey
                              : col.header}
                          </label>
                        )
                      )
                    })}
                </div>
              </div>
            </div>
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
      )}
    </div>
  )
}
