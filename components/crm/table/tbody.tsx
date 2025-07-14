import React, { useEffect, useState } from 'react'
import { useTable } from '@refinedev/react-table'
import PopoverFilter from './popoverFilter'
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
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Filter, Loader2, Search, SlidersHorizontal } from 'lucide-react'
import { InputShadcnui } from '@/components/ui/InputShadcnui'
import { BaseRecord } from '@refinedev/core'
import CalendarWithTime from '../DateTimePicker'
import { useCRM } from '@/context/crm-context/CRMContext'
import moment from 'moment'
import { getCustomFields, getUniFiedFilters, setUniFiedFilters } from '@/lib/crm-services'
import { useLeads } from '@/hooks/business-logic-hooks/useLeads'
import Image from 'next/image'
import { FilterItem, LeadsMetaData } from '@/context/crm-context/types'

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
  handlePageSorting?: (sort: SortingState) => void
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
  pageMetaData: LeadsMetaData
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
  handlePageSorting,
  setVisibleCount,
  visibleCount,
  setFilterField,
  loadMorePopover,
  pageMetaData,
  tableType = 'leads',
  pageSize
}: TbodyProps<T>) => {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState<boolean>(false)
  const [filteredData, setFilteredData] = useState<T[]>([])
  const [selectedOperator, setSelectedOperator] = useState<string>('')
  const [apiPopoverData, setApiPopoverData] = useState<T[]>([])
  const [popoverPagination, setPopoverPagination] = useState({
    currentPage: 1,
    totalPages: 1
  })
  const [uniqueTagsList, setUniqueTagsList] = useState<string[]>([])
  const [apisearchLoading, setAPISearchLoading] = useState(false)
  const [customFieldsFilters, setCustomFieldsFilters] = useState<FilterItem[]>([]);
  const [searchDebounceTimeout, setSearchDebounceTimeout] =
    useState<NodeJS.Timeout | null>(null)
  const [currentFilterHeader, setCurrentFilterHeader] = useState<{
    id: string
    name: string
  }>({ id: '', name: '' })
  const [visiblePopoverCounts, setVisiblePopoverCounts] = useState<{
    [key: string]: number
  }>({})
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const { crmDispatch, crmState } = useCRM()

  const { fetchLeads } = useLeads()

  const handleTagToggle = (tag: string, index: number) => {
    // Create a unique identifier using both tag name and index
    const tagIdentifier = `${tag}-${index}`

    setSelectedTags(prev => {
      if (prev.includes(tagIdentifier)) {
        return prev.filter(t => t !== tagIdentifier)
      } else {
        return [...prev, tagIdentifier]
      }
    })
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const selectAllTags = (checked: boolean, tags: string[]) => {
    if (checked) {
      // Create unique identifiers for each tag with its index
      const tagIdentifiers = tags
        .filter(tag => typeof tag === 'string')
        .map((tag, index) => `${tag}-${index}`)

      setSelectedTags([...new Set(tagIdentifiers)])
    } else {
      setSelectedTags([])
    }
  }

  const handleApplyFilter = (columnId: string) => {
    const selectedValues =
      columnId === 'tags'
        ? selectedTags.map(tag => tag.split('-')[0]) // Use the selectedTags state for tags column
        : [...apiPopoverData, ...paginatedData]
            ?.filter(item => selectedEmails?.includes(item.userEmail))
            .map(item => item[columnId as keyof T])
            .filter(
              (value, index, self) =>
                value !== undefined &&
                value !== null &&
                self.indexOf(value) === index
            )

    // console.log('Selected filter values for', columnId, ':', selectedValues)

    let newFilter = {}
    if (searchTerms && selectedValues.length === 0) {
      const column = Object.keys(searchTerms)[0]
      const value = searchTerms[column]
      // return

      // Create a new filter item
      newFilter = {
        column,
        operator: 'in',
        value: value !== undefined ? [value] : []
      }
    } else {
      // Create a new filter item
      newFilter = {
        column: columnId,
        operator: 'in',
        value: selectedValues || []
      }
    }

    // Update the leadsFilters in the CRM context
    // First, remove any existing filter for this column
    const updatedFilters = crmState.leadsFilters.filter(
      filter => filter.column !== columnId
    )

    // Then add the new filter
    const finalFilters = [...updatedFilters, newFilter]

    // Dispatch to update filters in the state
    crmDispatch({
      type: 'SET_LEADS_FILTERS',
      payload: finalFilters as FilterItem[]
    })

    // Save filters to backend
    setUniFiedFilters({
      filters: finalFilters as FilterItem[]
    }).catch(error => {
      console.error('Error saving filters:', error)
    })

    // Fetch leads with the updated filters
    fetchLeads(true, true, {
      filters: finalFilters,
      page: 1
    })

    const headerGroup = getHeaderGroups()[0]
    const header = headerGroup.headers.find(h => h.id === columnId)

    if (header) {
      // Set the current header being filtered with both ID and name
      setCurrentFilterHeader({
        id: header.id, // Use header.id directly
        name:
          typeof header.column.columnDef.header === 'function'
            ? header.column.columnDef.header(header.getContext())
            : header.column.columnDef.header
      })
    }

    setApiPopoverData([])
    localStorage.setItem('selectedEmails', JSON.stringify([]))

    // Close the popover
    setOpenPopovers(prev => ({
      ...prev,
      [columnId]: false
    }))
  }

  const { getHeaderGroups, getRowModel } = useTable<T>({
    columns: visibleColumns,
    data: (filteredData.length >= 0 && customFieldsFilters.length !== 0) ? filteredData : paginatedData, // Use filtered data if available
    state: { sorting },
    onSortingChange: updater => {
      if (typeof updater === 'function') {
        const newState = updater(sorting)
        setSorting(newState)
        handlePageSorting?.(newState)
      } else {
        setSorting(updater)
        handlePageSorting?.(updater)
      }
    },
    onColumnFiltersChange: updater => {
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
  const { dateRange } = crmState.datePicker

  const handleClearFilter = () => {
    setFilteredData([]) // Reset filtered data
    setSelectedTags([]) // Clear selected tags

    // Get the current column being filtered
    if (currentFilterHeader.id) {
      // Remove this specific filter from the CRM state
      const updatedFilters = crmState.leadsFilters.filter(
        filter => filter.column !== currentFilterHeader.id
      )

      // Update the filters in the state
      crmDispatch({
        type: 'SET_LEADS_FILTERS',
        payload: updatedFilters
      })

      // Save updated filters to backend
      setUniFiedFilters({
        filters: updatedFilters
      }).catch(error => {
        console.error('Error saving filters:', error)
      })

      // Fetch leads with updated filters
      fetchLeads(true, true, {
        filters: updatedFilters,
        page: 1
      })
    }

    // Clear selected emails
    selectedEmails?.forEach(email => handleEmailToggle?.(email))
  }

  useEffect(() => {
    let selectedRange = ''

    if (dateRange?.[0]?.startDate && dateRange?.[0]?.endDate) {
      selectedRange = `${moment(dateRange[0]?.startDate).format('MM/DD/YYYY hh:mm A')} - 
        ${moment(dateRange[0]?.endDate).format('MM/DD/YYYY hh:mm A')}`
    }

    setFormattedDateRange?.(selectedRange)
  }, [dateRange, setFormattedDateRange])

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

  useEffect(() => {
    if (tableType === 'campaigns' || tableType === 'customFields') {
      return
    }
    const fetchFilteredData = async () => {
      try {
        crmDispatch({
          type: 'SET_TABLE_LOADING',
          payload: true
        })

        // Use the currentFilterHeader name in the payload
        const filterPayload = {
          filters: [
            {
              column: currentFilterHeader.id, // Use the header's display name
              operator: selectedOperator,
              value: filteredData.map(
                item => item[currentFilterHeader.id as keyof T] || ''
              )
            }
          ],
          page: 1
        }

        const response = await getUniFiedFilters(filterPayload)

        if (response?.leads) {
          crmDispatch({
            type: 'SET_LEADS',
            payload: response.leads
          })
          setFilteredData([])
        }
      } catch (error) {
        console.error('Error fetching filtered data:', error)
      } finally {
        crmDispatch({
          type: 'SET_TABLE_LOADING',
          payload: false
        })
      }
    }

    // Only call if we have filtered data and a current header
    if (filteredData.length > 0 && currentFilterHeader.id) {
      fetchFilteredData()
    }
  }, [filteredData, currentFilterHeader, selectedOperator, crmDispatch])

  useEffect(() => {
    if (tableType === 'campaigns') {
      return
    }
    const columnId = currentFilterHeader.id
    const searchTermValue = searchTerms[columnId] ?? ''

    // Only call API if there is a search term, operator, and popover is open
    if (
      openPopovers[columnId] &&
      selectedOperator &&
      searchTermValue.length > 0
    ) {
      if (searchDebounceTimeout) clearTimeout(searchDebounceTimeout)
      const timeout = setTimeout(async () => {
        try {
          const filterPayload = {
            filters: [
              {
                column: columnId,
                operator: selectedOperator,
                value:
                  selectedOperator === 'in' || selectedOperator === 'notIn'
                    ? [searchTermValue]
                    : searchTermValue
              }
            ]
            // pagination: false
          }
          setAPISearchLoading(true)
          const response = await getUniFiedFilters(filterPayload)
          setApiPopoverData(response?.leads || [])
        } catch (error) {
          setApiPopoverData([])
        } finally {
          setAPISearchLoading(false)
        }
      }, 600)
      setSearchDebounceTimeout(timeout)
      return () => clearTimeout(timeout)
    } else {
      // If search is cleared, show local data
      setApiPopoverData([])
    }
  }, [searchTerms, selectedOperator, currentFilterHeader, openPopovers])

  const fetchPopoverData = async (page = 1) => {
    if (tableType === 'campaigns') {
      return
    }
    try {
      const filterPayload = {
        filters: [],
        page: page ?? 1,
        pageSize: 10
      }
      setAPISearchLoading(true)
      const response = await getUniFiedFilters(filterPayload)
      setApiPopoverData(prev => [...prev, ...(response?.leads || [])])

      if (response?.meta) {
        setPopoverPagination({
          currentPage: response.meta.current_page,
          totalPages: response.meta.total_pages
        })
      }
    } catch (error) {
      setApiPopoverData([])
    } finally {
      setAPISearchLoading(false)
    }
  }

  useEffect(() => {
    if (tableType === 'campaigns') return
    if (openPopovers[currentFilterHeader.id]) {
      fetchPopoverData()
    }
  }, [openPopovers])

  // Effect to reflect existing filters in UI when component mounts
  useEffect(() => {
    if (crmState.leadsFilters && crmState.leadsFilters.length > 0) {
      // For each filter, update the currentFilterHeader if the filter column matches one of our visible columns
      const headerGroup = getHeaderGroups()[0]
      crmState.leadsFilters.forEach(filter => {
        const header = headerGroup.headers.find(h => h.id === filter.column)
        if (header) {
          // Mark the filter as active in the UI somehow (optional - you could add visual indicators)
          // console.log('Active filter found for column:', filter.column)
        }
      })
    }
  }, []) // Only run once on mount

  // Find if onShowMore prop is used somewhere in the component
  // If not found, we'll check if any other pagination function exists
  useEffect(() => {
    // This effect is for when pagination controls are used
    // It ensures filters are included in any pagination request
    if (visibleCount !== undefined && setVisibleCount !== undefined) {
      // No need to add additional code here if onShowMore is the main pagination method
      // and we've already modified it
    }
  }, [visibleCount])

  // If there's an onShowMore function in the component props, we need to ensure it's using filters
  // This is usually passed through props, so we can't modify it directly
  // Instead, we can add a wrapper effect to handle pagination with filters

  // useEffect(() => {
  //   // Extract unique tags from popoverData when columnId is 'tags'
  //   if (columnId === 'tags') {
  //     // Create array of all tags from all objects, filtering out falsy values
  //     const allTags = popoverData.flatMap(item =>
  //       Array.isArray(item.tags) ? item.tags.filter(tag => Boolean(tag)) : []
  //     )

  //     // Create a Set to get unique values
  //     const uniqueTags = [...new Set(allTags)]

  //     // Store unique tags in state
  //     setUniqueTagsList(uniqueTags)
  //   }
  // }, [apiPopoverData])

  useEffect(() => {
    // Only run when popoverData changes and we're dealing with the tags column
    if (currentFilterHeader.id === 'tags' && openPopovers['tags']) {
      const allTags = apiPopoverData.flatMap(item =>
        Array.isArray(item.tags) ? item.tags.filter(Boolean) : []
      )
      let uniqueTags: string[] = []
      if (searchTerms.tags) {
        
        const searchValue = String(searchTerms.tags).toLowerCase()

        // Filter tags based on the selected operator
        switch (selectedOperator) {
          case 'equals':
            uniqueTags = [
              ...new Set(
                allTags
                  .map(tag => (typeof tag === 'string' ? tag : ''))
                  .filter(tag => tag && tag.toLowerCase() === searchValue)
              )
            ]
            break

          case 'not':
            uniqueTags = [
              ...new Set(
                allTags
                  .map(tag => (typeof tag === 'string' ? tag : ''))
                  .filter(tag => tag && tag.toLowerCase() !== searchValue)
              )
            ]
            break

          case 'contains':
            uniqueTags = [
              ...new Set(
                allTags
                  .map(tag => (typeof tag === 'string' ? tag : ''))
                  .filter(tag => tag && tag.toLowerCase().includes(searchValue))
              )
            ]
            break

          case 'not_contains':
            uniqueTags = [
              ...new Set(
                allTags
                  .map(tag => (typeof tag === 'string' ? tag : ''))
                  .filter(
                    tag => tag && !tag.toLowerCase().includes(searchValue)
                  )
              )
            ]
            break

          case 'startsWith':
            uniqueTags = [
              ...new Set(
                allTags
                  .map(tag => (typeof tag === 'string' ? tag : ''))
                  .filter(
                    tag => tag && tag.toLowerCase().startsWith(searchValue)
                  )
              )
            ]
            break

          case 'endsWith':
            uniqueTags = [
              ...new Set(
                allTags
                  .map(tag => (typeof tag === 'string' ? tag : ''))
                  .filter(tag => tag && tag.toLowerCase().endsWith(searchValue))
              )
            ]
            break

          case 'in':
            // For 'in' operator, we split the search value by commas and check if tag is in that list
            const valuesToInclude = searchValue.split(',').map(v => v.trim())
            uniqueTags = [
              ...new Set(
                allTags
                  .map(tag => (typeof tag === 'string' ? tag : ''))
                  .filter(
                    tag => tag && valuesToInclude.includes(tag.toLowerCase())
                  )
              )
            ]
            break

          case 'notIn':
            // For 'notIn' operator, we split the search value by commas and check if tag is not in that list
            const valuesToExclude = searchValue.split(',').map(v => v.trim())
            uniqueTags = [
              ...new Set(
                allTags
                  .map(tag => (typeof tag === 'string' ? tag : ''))
                  .filter(
                    tag => tag && !valuesToExclude.includes(tag.toLowerCase())
                  )
              )
            ]
            break

          default:
            // Default to equals if operator is not recognized
            uniqueTags = [
              ...new Set(
                allTags
                  .map(tag => (typeof tag === 'string' ? tag : ''))
                  .filter(tag => tag && tag.toLowerCase() === searchValue)
              )
            ]
        }
      } else {
        uniqueTags = [...new Set(allTags)]
      }
      setUniqueTagsList(uniqueTags)
    }
  }, [apiPopoverData, currentFilterHeader.id, openPopovers])

  if ( tableType === 'customFields' ? crmState.isTableLoading : loading) {
    return (
      <div className='p-4'>
        <div className='overflow-x-auto'>
          <table className='min-w-full divide-y divide-gray-200'>
            <thead>
              <tr>
                {visibleColumns.map(column => (
                  <th
                    key={column.id}
                    scope='col'
                    className='bg-gray-50 px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                  >
                    {typeof column.header === 'function'
                      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        column.header({} as any)
                      : column.header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className='divide-y divide-gray-200 bg-white'>
              {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  {Array.from({ length: visibleColumns.length }).map(
                    (_, cellIndex) => (
                      <td key={cellIndex} className='px-6 py-4'>
                        <div className='h-4 w-3/4 animate-pulse rounded bg-gray-200'></div>
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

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
                        header.column.id !== 'select' &&
                        header.column.id !== 'actions' && (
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
                              <Image
                                src='/images/Filtering.png'
                                alt=''
                                width={24}
                                height={24}
                                onClick={() => {
                                  setCurrentFilterHeader({
                                    id: header.id, // Use header.id directly
                                    name:
                                      typeof header.column.columnDef.header ===
                                      'function'
                                        ? header.column.columnDef.header(
                                            header.getContext()
                                          )
                                        : header.column.columnDef.header
                                  })
                                  setIsDatePickerOpen(!isDatePickerOpen)
                                }}
                                className={`h-4 w-4 cursor-pointer select-none ${
                                  isDatePickerOpen
                                    ? 'fill-[#FE6434] text-[#FE6434]'
                                    : 'text-gray-500 hover:text-black'
                                }`}
                              />
                            </PopoverTrigger>
                            <PopoverContent
                              align='end'
                              className='mt-2 max-h-[350px] w-[315px] translate-x-[45px] overflow-y-auto rounded-xl border-[#DBDEE1] px-0 py-2 shadow-lg'
                              forceMount
                            >
                              <div className='mb-2 px-4'>
                                <Select
                                  value={selectedOperator}
                                  onValueChange={value =>
                                    setSelectedOperator(value)
                                  }
                                >
                                  <SelectTrigger className='h-9 w-full border border-[#DBDEE1] px-4 text-sm focus:outline-none focus:ring-0'>
                                    <SelectValue placeholder='Select operator' />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value='equals'>
                                      Equal
                                    </SelectItem>
                                    <SelectItem value='not'>
                                      Not Equal
                                    </SelectItem>
                                    <SelectItem value='contains'>
                                      Contains
                                    </SelectItem>
                                    <SelectItem value='startsWith'>
                                      Starts With
                                    </SelectItem>
                                    <SelectItem value='endsWith'>
                                      Ends With
                                    </SelectItem>
                                    {/* <SelectItem value='equals'>
                                      Blank
                                    </SelectItem>
                                    <SelectItem value='not'>
                                      Not Blank
                                    </SelectItem> */}
                                    <SelectItem value='in'>In</SelectItem>
                                    <SelectItem value='notIn'>
                                      Not In
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className='relative w-full px-4'>
                                <Search className='absolute left-8 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-300' />
                                <InputShadcnui
                                  type='text'
                                  name='search'
                                  id='search-input'
                                  placeholder='Search'
                                  value={searchTerms[header.column.id] ?? ''}
                                  onChange={e => {
                                    setSearchTerms(prev => ({
                                      ...prev,
                                      [header.column.id]: e.target.value
                                    }))
                                  }}
                                  className='mb-2 h-9 rounded-3xl border-[#DBDEE1] pl-10 placeholder-gray-200 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0'
                                />
                              </div>
                              {/* ...loading logic... */}
                              <div className='px-4'>
                                {/* Popover data logic for generic columns */}
                                {(() => {
                                  const columnId = header.column.id
                                  const searchTerm =
                                    searchTerms[columnId]?.toLowerCase() || ''

                                  const popoverData = apiPopoverData.filter(
                                    item => {
                                      // Only include items where the value exists and is not empty
                                      const value = item[columnId]
                                      // Exclude undefined, null, empty string
                                      if (
                                        value === undefined ||
                                        value === null ||
                                        value === ''
                                      )
                                        return false
                                      // If searching, filter by search term
                                      if (searchTerm) {
                                        return String(value)
                                          .toLowerCase()
                                          .includes(searchTerm)
                                      }
                                      return true
                                    }
                                  )

                                  // For "View more" logic, slice the data (replace 10 with your visibleCount logic if you have it)
                                  const visibleCount =
                                    visiblePopoverCounts[columnId] || 5 // Start with 2 for testing// <-- Replace with your state if you want dynamic "View more"
                                  const visibleOptions = popoverData.slice(
                                    0,
                                    visibleCount
                                  )

                                  // "Select All" logic
                                  const allSelected =
                                    visibleOptions.length > 0 &&
                                    visibleOptions.every(item =>
                                      selectedEmails?.includes(item.userEmail)
                                    )
                                  const someSelected = visibleOptions.some(
                                    item =>
                                      selectedEmails?.includes(item.userEmail)
                                  )
                                  const isIndeterminate =
                                    someSelected && !allSelected

                                  // Handler for "Select All"
                                  const handleSelectAllVisible = (
                                    checked: boolean
                                  ) => {
                                    const visibleEmails = visibleOptions.map(
                                      item => item.userEmail
                                    )
                                    if (checked) {
                                      // Add all visible emails
                                      visibleEmails.forEach(email => {
                                        if (!selectedEmails?.includes(email))
                                          handleEmailToggle?.(email)
                                      })
                                    } else {
                                      // Remove all visible emails
                                      visibleEmails.forEach(email => {
                                        if (selectedEmails?.includes(email))
                                          handleEmailToggle?.(email)
                                      })
                                    }
                                  }

                                  if (
                                    apisearchLoading &&
                                    popoverData.length === 0
                                  ) {
                                    return (
                                      <div className='flex items-center justify-center py-2'>
                                        <span className='flex items-center gap-2 text-xs text-gray-400'>
                                          <Loader2 className='h-4 w-4 animate-spin' />
                                        </span>
                                      </div>
                                    )
                                  }

                                  return (
                                    <>
                                      {popoverData.length > 0 && (
                                        <div className='mb-2 flex items-center space-x-2 py-1'>
                                          <Checkbox
                                            checked={
                                              columnId === 'tags'
                                                ? selectedTags.length > 0 &&
                                                  selectedTags.length ===
                                                    uniqueTagsList.length
                                                : allSelected
                                            }
                                            className={`h-5 w-5 rounded-md border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white ${
                                              isIndeterminate && !allSelected
                                                ? 'bg-[#FE6434]'
                                                : ''
                                            }`}
                                            onCheckedChange={
                                              columnId === 'tags'
                                                ? checked =>
                                                    selectAllTags(
                                                      !!checked,
                                                      uniqueTagsList
                                                    )
                                                : handleSelectAllVisible
                                            }
                                            // className='h-5 w-5 rounded-md border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
                                          />
                                          <span className='text-sm font-bold text-[#212121]'>
                                            Select All
                                          </span>
                                        </div>
                                      )}
                                      {popoverData.length === 0 && (
                                        <div className='flex items-center justify-center py-2'>
                                          <span className='text-xs text-gray-400'>
                                            No data available
                                          </span>
                                        </div>
                                      )}
                                      {columnId === 'tags' && (
                                        <div className='flex items-center space-x-2 rounded-lg px-2 py-2 transition-colors'>
                                          <ul>
                                            {uniqueTagsList.map(
                                              (tag, index) => (
                                                <span
                                                  className='flex items-center gap-2'
                                                  key={index}
                                                >
                                                  <Checkbox
                                                    id={`${tag}-${index}`}
                                                    className='h-5 w-5 rounded-md border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
                                                    checked={selectedTags.includes(
                                                      `${tag}-${index}`
                                                    )}
                                                    onCheckedChange={() =>
                                                      handleTagToggle(
                                                        tag,
                                                        index
                                                      )
                                                    }
                                                  />
                                                  <li>{tag}</li>
                                                </span>
                                              )
                                            )}
                                          </ul>
                                        </div>
                                      )}

                                      {columnId !== 'tags' &&
                                        visibleOptions.map((item, index) => (
                                          <div
                                            key={index}
                                            className='flex items-center space-x-2 rounded-lg px-2 py-2 transition-colors'
                                          >
                                            <Checkbox
                                              className='h-5 w-5 rounded-md border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
                                              checked={selectedEmails?.includes(
                                                item.userEmail
                                              )}
                                              onCheckedChange={() =>
                                                handleEmailToggle?.(
                                                  item.userEmail
                                                )
                                              }
                                            />

                                            <span
                                              className='max-w-[200px] truncate text-sm text-[#212121]'
                                              title={item[columnId] || '-'}
                                            >
                                              {columnId !== 'tags' &&
                                                (item[columnId]?.length > 25
                                                  ? `${item[columnId]?.substring(0, 25)}...`
                                                  : item[columnId] || '-')}
                                            </span>
                                          </div>
                                        ))}

                                      {popoverPagination.currentPage <
                                        popoverPagination.totalPages && (
                                        <div className='mt-2 flex justify-start'>
                                          {apisearchLoading ? (
                                            <div className='flex items-center gap-2 text-sm font-medium text-[#FE6434]'>
                                              <Loader2 className='h-4 w-4 animate-spin' />
                                              Loading...
                                            </div>
                                          ) : (
                                            <button
                                              type='button'
                                              className='text-sm font-medium text-[#FE6434] hover:underline focus:outline-none'
                                              onClick={() => {
                                                const newCount =
                                                  (visiblePopoverCounts[
                                                    columnId
                                                  ] || 10) + 10
                                                setVisiblePopoverCounts(
                                                  prev => ({
                                                    ...prev,
                                                    [columnId]: newCount
                                                  })
                                                )
                                                fetchPopoverData(
                                                  popoverPagination.currentPage +
                                                    1
                                                )
                                              }}
                                            >
                                              View more
                                            </button>
                                          )}
                                        </div>
                                      )}
                                      {/* Footer bar */}
                                      <div className='mt-2 flex items-center justify-between rounded-b-xl border-t border-[#DBDEE1] bg-white px-4 py-3'>
                                        <span className='text-xs font-medium text-[#9BA2AB]'>{`${selectedEmails?.filter(email => visibleOptions.some(item => item.userEmail === email)).length || 0}/${popoverData.length || 0}`}</span>
                                        <button
                                          type='button'
                                          className='px-2 text-sm font-medium text-[#9BA2AB] hover:underline focus:outline-none'
                                          onClick={handleClearFilter}
                                        >
                                          Clear Filter
                                        </button>
                                        <button
                                          type='button'
                                          className='rounded-full bg-[#FE6434] px-6 py-2 text-sm font-semibold text-white shadow hover:bg-[#e65a2c] focus:outline-none'
                                          onClick={() =>
                                            handleApplyFilter(header.column.id)
                                          }
                                        >
                                          Apply
                                        </button>
                                      </div>
                                    </>
                                  )
                                })()}
                              </div>
                            </PopoverContent>
                          </Popover>
                        )}

                      {/* Custom Fields table filter */}
                      {/* {tableType === 'customFields' && (
                        <Popover>
                          <PopoverTrigger asChild>
                            {header.id !== 'select' &&
                              header.id !== 'actions' && (
                                <Image
                                  src='/images/funnel.png'
                                  alt=''
                                  width={24}
                                  height={24}
                                  className={`cursor-pointer ${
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
                                  className='outline-none data-[disabled=true]:opacity-50'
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
                                    className='data-[state=checked]:bg-black-500'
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
                      )} */}

                      {tableType === 'customFields' &&
                        header.id !== 'select' &&
                        header.id !== 'actions' && (
                          <PopoverFilter
                            header={header}
                            openPopovers={openPopovers}
                            setOpenPopovers={setOpenPopovers}
                            setCurrentFilterHeader={setCurrentFilterHeader}
                            isDatePickerOpen={isDatePickerOpen}
                            setIsDatePickerOpen={setIsDatePickerOpen}
                            getHeaderGroups={getHeaderGroups}
                            fetchOptions={payload => {
                              const { filters, ...rest } = payload;
                              return getCustomFields({ ...rest, filters: JSON.stringify(filters) }, setAPISearchLoading);
                            }}
                            setFilteredData={setFilteredData}
                            // You may need to add/adjust props if your custom fields API/context is different!
                            filters={customFieldsFilters}
                            setFilters={setCustomFieldsFilters}
                            setTableLoading={(loading: boolean) => crmDispatch({ type: 'SET_TABLE_LOADING', payload: loading })}
                          />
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
                      <div>
                        {header.column.getCanSort() && (
                          <button
                            onClick={e => {
                              const sortConfig =
                                header.column.getToggleSortingHandler()
                              if (sortConfig) {
                                sortConfig(e)
                              }
                            }}
                            className='flex items-center gap-1 transition-colors hover:text-[#FE6434]'
                          >
                            <span className='inline-block text-xs'>
                              {header.column.getIsSorted() === 'asc' ? (
                                <Image
                                  src='/images/Sorting.png'
                                  alt=''
                                  width={24}
                                  height={24}
                                />
                              ) : header.column.getIsSorted() === 'desc' ? (
                                <Image
                                  src='/images/Sorting.png'
                                  alt=''
                                  width={24}
                                  height={24}
                                />
                              ) : (
                                <Image
                                  src='/images/Sorting.svg'
                                  alt=''
                                  width={24}
                                  height={24}
                                />
                              )}
                            </span>
                          </button>
                        )}
                      </div>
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
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
