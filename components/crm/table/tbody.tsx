import React, { useEffect, useState } from 'react'
import { useTable } from '@refinedev/react-table'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  SortingState
} from '@tanstack/react-table'
import { Checkbox } from '@/components/ui/checkbox'
// import { MainLoader } from '@/components/ui/loading_'
import { Filter, Search, SlidersHorizontal } from 'lucide-react'
import { InputShadcnui } from '@/components/ui/InputShadcnui'
import { BaseRecord } from '@refinedev/core'
import CalendarWithTime from '../DateTimePicker'
// import { saveAs } from 'file-saver'
import { useCRM } from '@/context/crm-context/CRMContext'
import moment from 'moment'
import { InfiniteScrollList } from '@/components/crm/table/InfinteScrollList'

interface TbodyProps<T extends BaseRecord> {
  visibleColumns: ColumnDef<T, unknown>[]
  paginatedData: T[]
  sorting: SortingState
  setSorting: React.Dispatch<React.SetStateAction<SortingState>>
  searchTerm?: string
  setSearchTerm?: (term: string) => void
  isPopoverOpen?: boolean
  setIsPopoverOpen?: (isOpen: boolean) => void
  setFormattedDateRange?: (dateRange: string) => void
  filteredEmails?: string[]
  selectedEmails?: string[]
  handleSelectAll?: (checked: boolean) => void
  handleKeywordSelect?: (keyword: string) => void
  handleEmailToggle?: (email: string) => void
  onShowMore?: () => void
  total?: number
  isLoading?: boolean
  searchLoading?: boolean
  filteredSearchUsers?: T[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setIsPaginationClicked?: any
  isPaginationClicked?: boolean
  setVisibleCount?: React.Dispatch<React.SetStateAction<number>>
  visibleCount?: number
  paginationLoading?: boolean
  loading?: boolean
  showDateTimePickerActionBtn?: boolean
  setFilterField?: (field: string) => void
  loadMorePopover?: boolean
  tableType?: 'leads' | 'tags' | 'campaigns' | 'customFields'
  pageSize?: number
}

export const Tbody = <T extends BaseRecord>({
  visibleColumns,
  paginatedData,
  sorting,
  setSorting,
  searchTerm,
  setSearchTerm,
  isPopoverOpen,
  // setIsPopoverOpen,
  setFormattedDateRange,
  // filteredEmails,
  selectedEmails,
  // handleSelectAll,
  // handleKeywordSelect,
  handleEmailToggle,
  loading,
  showDateTimePickerActionBtn,
  // isLoading,
  onShowMore,
  total,
  searchLoading,
  filteredSearchUsers,
  // setIsPaginationClicked,
  paginationLoading,
  setVisibleCount,
  visibleCount,
  setFilterField,
  loadMorePopover,
  tableType = 'leads',
  pageSize
}: TbodyProps<T>) => {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState<boolean>(false)

  const { getHeaderGroups, getRowModel } = useTable<T>({
    columns: visibleColumns,
    data: paginatedData,
    state: { sorting },
    onSortingChange: setSorting,
    onColumnFiltersChange: updater => {
      // Extract column ID from filter updates
      if (typeof updater === 'function') {
        const newState = updater([])
        if (newState.length > 0) {
          setFilterField?.(newState[0].id)
        }
      } else if (updater.length > 0) {
        setFilterField?.(updater[0].id)
      }
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState: {
      sorting: [{ id: 'email', desc: true }]
    }
  })
  const [openPopovers, setOpenPopovers] = useState<{ [key: string]: boolean }>(
    {}
  )
  const [searchTerms, setSearchTerms] = useState<{ [key: string]: string }>({})
  const [filteredRows, setFilteredRows] = useState<T[]>([])
  const [visibleColumnsState, setVisibleColumnsState] = useState<{
    [key: string]: boolean
  }>({})

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [allColumns, setAllColumns] = useState<any[]>([])
  const { crmState } = useCRM()
  const { dateRange } = crmState.datePicker

  useEffect(() => {
    let selectedRange = ''

    if (dateRange?.[0]?.startDate && dateRange?.[0]?.endDate) {
      selectedRange = `${moment(dateRange[0]?.startDate).format('MM/DD/YYYY hh:mm A')} - 
        ${moment(dateRange[0]?.endDate).format('MM/DD/YYYY hh:mm A')}`
    }

    setFormattedDateRange?.(selectedRange)
  }, [dateRange])

  useEffect(() => {
    const activeColumn = Object.keys(searchTerms).find(key => searchTerms[key])
    if (activeColumn) {
      const term = searchTerms[activeColumn].toLowerCase()
      const filtered = paginatedData.filter(item => {
        const value = String(item[activeColumn as keyof T] ?? '').toLowerCase()
        return value.includes(term)
      })
      setFilteredRows(filtered)
    } else {
      setFilteredRows([])
    }
  }, [searchTerms, paginatedData])

  // Add a useEffect to clear local search terms when searchTerm is cleared externally
  useEffect(() => {
    if (!searchTerm) {
      // Clear local search terms
      setSearchTerms({})

      setOpenPopovers({})
    }
  }, [searchTerm])

  useEffect(() => {
    if (tableType === 'customFields') {
      setAllColumns(
        getHeaderGroups()[0].headers.filter(
          header => header.id !== 'select' && header.id !== 'actions'
        )
      )
    }
  }, [tableType])

  return (
    <div className='w-full rounded-xl'>
      <table className='w-full border-collapse text-left'>
        <thead className='bg-[#F9FAFA] uppercase text-[#9BA2AB]'>
          {getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  className={`${
                    (header.id === 'userEmail' ||
                      header.id === 'select' ||
                      header.id === 'firstName' ||
                      header.id === 'lastName' ||
                      header.id === 'lpSource' ||
                      header.id === 'phoneNumber' ||
                      header.id === 'tags') &&
                    isPopoverOpen
                      ? 'h-12 bg-blue-100 px-4 py-2 text-sm font-normal'
                      : 'h-12 px-4 py-2 text-sm font-normal'
                  } text-ellipsis whitespace-nowrap`}
                >
                  <div className='flex items-center justify-between gap-2'>
                    <span
                      className={`cursor-pointer truncate ${header.column.getCanSort() ? 'hover:text-[#9BA2AB]/90' : ''}`}
                      onClick={() => {
                        if (header.column.getCanSort()) {
                          const currentSort = header.column.getIsSorted()
                          if (currentSort === 'asc') {
                            header.column.toggleSorting(true)
                          } else {
                            header.column.toggleSorting(false)
                          }
                        }
                      }}
                    >
                      {typeof header.column.columnDef.header === 'function'
                        ? flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )
                        : header.column.columnDef.header}
                    </span>

                    <div className='flex items-center space-x-2'>
                      {tableType === 'leads' &&
                        (header.column.id === 'userEmail' ||
                          header.column.id === 'firstName' ||
                          header.column.id === 'lastName' ||
                          header.column.id === 'lpSource' ||
                          header.column.id === 'phoneNumber' ||
                          header.column.id === 'name') && (
                          <Popover
                            open={!!openPopovers[header.column.id]}
                            onOpenChange={open =>
                              setOpenPopovers(prev => ({
                                ...prev,
                                [header.column.id]: open
                              }))
                            }
                          >
                            <PopoverTrigger asChild>
                              <Filter
                                className={`h-4 w-4 cursor-pointer ${
                                  openPopovers[header.column.id]
                                    ? 'fill-[#FE6434] text-[#FE6434]'
                                    : 'text-gray-500 hover:text-black'
                                }`}
                              />
                            </PopoverTrigger>
                            <PopoverContent
                              align='end'
                              className='mt-2 w-[315px] translate-x-[45px] border-[#DBDEE1] px-0 py-2'
                              forceMount
                            >
                              <div className='relative w-full px-4'>
                                <Search className='absolute left-8 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-300' />
                                <InputShadcnui
                                  type='text'
                                  name='search'
                                  id='search-input'
                                  placeholder='Search'
                                  value={searchTerms[header.column.id] ?? ''}
                                  onChange={(
                                    e: React.ChangeEvent<HTMLInputElement>
                                  ) => {
                                    const columnId = header.column.id
                                    const term = e.target.value.trim()
                                    setVisibleCount?.(pageSize || 5)

                                    const updatedSearchTerms = {
                                      ...searchTerms
                                    }
                                    Object.keys(updatedSearchTerms).forEach(
                                      key => {
                                        if (key !== columnId) {
                                          updatedSearchTerms[key] = ''
                                        }
                                      }
                                    )

                                    updatedSearchTerms[columnId] = term
                                    setSearchTerms(updatedSearchTerms)
                                    setSearchTerm?.(term)
                                    setFilterField?.(columnId)
                                  }}
                                  className='mb-2 h-9 rounded-3xl border-[#DBDEE1] pl-10 placeholder-gray-200 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0'
                                />
                              </div>

                              {searchLoading ? (
                                <div className='space-y-2 px-4'>
                                  {[1, 2, 3, 4, 5].map(item => (
                                    <div
                                      key={item}
                                      className='flex items-center space-x-2 py-1'
                                    >
                                      <div className='h-4 w-4 animate-pulse rounded bg-gray-200' />
                                      <div className='h-4 w-48 animate-pulse rounded bg-gray-200' />
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <InfiniteScrollList
                                  hasMore={(visibleCount ?? 0) < (total || 0)}
                                  onLoadMore={() => {
                                    if (
                                      !loadMorePopover &&
                                      (visibleCount ?? 0) < (total || 0)
                                    ) {
                                      setVisibleCount?.(prev => (prev ?? 0) + 5)
                                      onShowMore?.()
                                    }
                                  }}
                                  isInitialLoading={
                                    searchLoading && !loadMorePopover
                                  }
                                >
                                  {searchTerms[header.column.id] && (
                                    <div className='px-4'>
                                      <hr className='mb-4 w-full border-[#DBDEE1]' />
                                      {((filteredSearchUsers &&
                                        filteredSearchUsers?.length > 0) ||
                                        paginatedData.length > 0) && (
                                        <>
                                          <div className='mb-2 flex items-center space-x-2'>
                                            <Checkbox
                                              checked={(searchTerms?.[
                                                header.column.id
                                              ] &&
                                              (filteredSearchUsers?.length ??
                                                0) > 0
                                                ? filteredSearchUsers || []
                                                : paginatedData || []
                                              ).every(item =>
                                                selectedEmails?.includes(
                                                  item.userEmail
                                                )
                                              )}
                                              onCheckedChange={e => {
                                                const isChecked = e as boolean
                                                if (
                                                  searchTerms[header.column.id]
                                                ) {
                                                  const emailsToToggle =
                                                    filteredSearchUsers?.map(
                                                      item => item.userEmail
                                                    ) || []

                                                  emailsToToggle.forEach(
                                                    email => {
                                                      if (
                                                        isChecked !==
                                                        selectedEmails?.includes(
                                                          email
                                                        )
                                                      ) {
                                                        handleEmailToggle?.(
                                                          email
                                                        )
                                                      }
                                                    }
                                                  )
                                                }
                                              }}
                                              className='border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
                                            />
                                            <span className='text-sm'>
                                              Select All
                                            </span>
                                          </div>
                                          {(searchTerms[header.column.id] &&
                                          filteredSearchUsers &&
                                          filteredSearchUsers.length > 0
                                            ? filteredSearchUsers
                                            : []
                                          ).map((item, index) => (
                                            <div
                                              key={index}
                                              className='flex items-center space-x-2 py-1'
                                            >
                                              <Checkbox
                                                className='border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
                                                checked={selectedEmails?.includes(
                                                  item.userEmail
                                                )}
                                                onCheckedChange={() =>
                                                  handleEmailToggle?.(
                                                    item.userEmail
                                                  )
                                                }
                                              />
                                              <span className='text-sm'>
                                                {header.column.id ===
                                                'lpSource' ? (
                                                  item?.tagAndLeads?.[0]
                                                    ?.lpSource || '-'
                                                ) : header.column.id ===
                                                  'name' ? (
                                                  item?.tagAndLeads?.map(
                                                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                                    (tag: any, idx: number) => (
                                                      <span
                                                        key={idx}
                                                        className='whitespace-nowrap rounded-[24px] bg-[#E0F4FF] px-2.5 py-1 text-xs font-semibold text-[#3762D0]'
                                                      >
                                                        {tag?.emailCampaignTag
                                                          ?.name || 'N/A'}
                                                      </span>
                                                    )
                                                  )
                                                ) : (
                                                  <span
                                                    className='max-w-[200px] truncate text-sm text-gray-500'
                                                    title={
                                                      item[
                                                        header.column
                                                          .id as keyof T
                                                      ] || '-'
                                                    }
                                                  >
                                                    {item[
                                                      header.column
                                                        .id as keyof T
                                                    ]?.length > 25
                                                      ? `${item[header.column.id as keyof T]?.substring(0, 25)}...`
                                                      : item[
                                                          header.column
                                                            .id as keyof T
                                                        ] || '-'}
                                                  </span>
                                                )}
                                              </span>
                                            </div>
                                          ))}
                                        </>
                                      )}
                                    </div>
                                  )}
                                </InfiniteScrollList>
                              )}
                            </PopoverContent>
                          </Popover>
                        )}

                      {/* Custom Fields table filter */}
                      {tableType === 'customFields' && (
                        <Popover>
                          <PopoverTrigger asChild>
                            {header.id !== 'select' &&
                              header.id !== 'actions' && (
                                <SlidersHorizontal
                                  className={`h-4 w-4 cursor-pointer ${
                                    openPopovers[header.column.id]
                                      ? 'fill-[#FE6434] text-blue-500'
                                      : 'text-gray-500 hover:text-[#FE6434]'
                                  }`}
                                />
                              )}
                          </PopoverTrigger>
                          <PopoverContent className='w-56 p-2'>
                            <div className='space-y-2'>
                              <div className='mb-2 flex items-center space-x-2 border-b pb-2'>
                                <Checkbox
                                  id='select-all-columns'
                                  checked={Object.values(
                                    visibleColumnsState
                                  ).every(v => v !== false)}
                                  disabled={Object.values(
                                    visibleColumnsState
                                  ).every(v => v !== false)}
                                  onCheckedChange={checked => {
                                    // Only allow checking (not unchecking) when disabled
                                    if (
                                      Object.values(visibleColumnsState).every(
                                        v => v !== false
                                      )
                                    ) {
                                      return
                                    }

                                    // Create new state with all columns set to the same value
                                    const newState: { [key: string]: boolean } =
                                      {}
                                    allColumns.forEach(header => {
                                      newState[header.id] = !!checked
                                    })
                                    setVisibleColumnsState(newState)

                                    // Update visibility for all columns
                                    allColumns.forEach(header => {
                                      const actualColumn =
                                        getHeaderGroups()[0].headers.find(
                                          h => h.id === header.id
                                        )?.column || header.column

                                      actualColumn.toggleVisibility(!!checked)
                                    })
                                  }}
                                  className='data-[disabled=true]:opacity-50'
                                />
                                <label
                                  htmlFor='select-all-columns'
                                  className={`cursor-pointer text-sm font-medium ${
                                    Object.values(visibleColumnsState).every(
                                      v => v !== false
                                    )
                                      ? 'opacity-50'
                                      : ''
                                  }`}
                                >
                                  Select All
                                </label>
                              </div>
                              {(allColumns.length > 0
                                ? allColumns
                                : getHeaderGroups()[0].headers
                              ).map(header => (
                                <div
                                  key={header.id}
                                  className='flex items-center space-x-2'
                                >
                                  <Checkbox
                                    id={`column-${header.id}`}
                                    checked={
                                      visibleColumnsState[header.id] !== false
                                    }
                                    onCheckedChange={checked => {
                                      setVisibleColumnsState(prev => ({
                                        ...prev,
                                        [header.id]: !!checked
                                      }))

                                      // If allColumns is being used, we need to find the actual column
                                      const actualColumn =
                                        getHeaderGroups()[0].headers.find(
                                          h => h.id === header.id
                                        )?.column || header.column

                                      actualColumn.toggleVisibility(!!checked)
                                    }}
                                    className='data-[state=checked]:bg-orange-500'
                                  />
                                  <label
                                    htmlFor={`column-${header.id}`}
                                    className='cursor-pointer text-sm'
                                  >
                                    {header.column.columnDef.header?.toString()}
                                  </label>
                                </div>
                              ))}
                            </div>
                          </PopoverContent>
                        </Popover>
                      )}

                      {header.column.id === 'createdDate' && (
                        <div className='relative'>
                          <div>
                            {' '}
                            <Filter
                              onClick={() =>
                                setIsDatePickerOpen(!isDatePickerOpen)
                              }
                              className={`h-4 w-4 cursor-pointer select-none ${
                                isDatePickerOpen
                                  ? 'fill-[#FE6434] text-[#FE6434]'
                                  : 'text-gray-500 hover:text-black'
                              }`}
                            />
                          </div>
                          {isDatePickerOpen && (
                            <div
                              onMouseLeave={() => {
                                setIsDatePickerOpen(!isDatePickerOpen)
                              }}
                              className='absolute top-5 z-[9999] -translate-x-[80%] transform'
                            >
                              <CalendarWithTime
                                showDateTimePickerActionBtn={
                                  showDateTimePickerActionBtn
                                }
                              />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {loading || paginationLoading || searchLoading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <tr key={index} className='border-t border-[#E3E5E8]'>
                {Array.from({ length: visibleColumns.length }).map(
                  (_, cellIndex) => (
                    <td key={cellIndex} className='px-4 py-3'>
                      <div className='h-4 w-full animate-pulse rounded'></div>
                    </td>
                  )
                )}
              </tr>
            ))
          ) : getRowModel().rows.length > 0 ? (
            getRowModel().rows.map(row => (
              <tr
                key={row.id}
                className='h-12 border-t border-[#E3E5E8] text-sm hover:bg-gray-30'
              >
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className='px-4 py-2 text-[#212121]'>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr className='border-t border-[#E3E5E8]'>
              <td
                colSpan={visibleColumns.length}
                className='py-4 text-center text-gray-500'
              >
                {/* <MainLoader /> */}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
