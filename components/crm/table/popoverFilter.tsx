import React from 'react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '@/components/ui/select'
import Image from 'next/image'
import { Checkbox } from '@/components/ui/checkbox'
import { useEffect, useState } from 'react'
import { Loader2, Search } from 'lucide-react'
import { InputShadcnui } from '@/components/ui/InputShadcnui'
import { Header } from '@tanstack/react-table'
import { BaseRecord } from '@refinedev/core'
import { HeaderGroup } from '@tanstack/react-table'
import { FilterItem } from '@/context/crm-context/types'
import {CustomFieldsResponse} from '@/lib/crm-services'

interface FilterPayload {
    filters: Array<{
      column: string
      operator: string
      value: string | string[] | Date[]
    }>
    page: number
    items_per_page: number
  }


interface PopoverFilterProps<T extends BaseRecord>  {
  header: Header<T, unknown>
  openPopovers: Record<string, boolean>
  setOpenPopovers: React.Dispatch<React.SetStateAction<Record<string, boolean>>>
  setCurrentFilterHeader: React.Dispatch<
    React.SetStateAction<{ id: string; name: string }>
  >
  isDatePickerOpen: boolean
  setIsDatePickerOpen: React.Dispatch<React.SetStateAction<boolean>>
  getHeaderGroups: () => HeaderGroup<T>[]
  fetchOptions: (...args: FilterPayload[]) => Promise<CustomFieldsResponse | null>
  setFilteredData: React.Dispatch<React.SetStateAction<T[]>>
  filters: FilterItem[]
  setFilters: React.Dispatch<React.SetStateAction<FilterItem[]>>
  setTableLoading: (loading: boolean) => void
}

const PopoverFilter = <T extends BaseRecord>({
  header,
  openPopovers,
  setOpenPopovers,
  setCurrentFilterHeader,
  isDatePickerOpen,
  setIsDatePickerOpen,
  getHeaderGroups,
  fetchOptions,
  setFilteredData,
  filters = [],
  setFilters,
  setTableLoading
}: PopoverFilterProps<T>) => {
  const [isViewMore, setIsViewMore] = useState(false)
  const [apiSearchedData, setApiPopoverData] = useState<BaseRecord[]>([])
  const [apisearchLoading, setAPISearchLoading] = useState(false)
  const [selectedValues, setSelectedValues] = useState<BaseRecord[]>([])
  const [page, setPage] = useState(1)


  const [searchTerm, setSearchTerm] = useState<{
    operator: string
    search: string
  }>({
    operator: '',
    search: ''
  })

  const columnId = header.column.id

  const [inputValue, setInputValue] = useState(searchTerm.search || '')

  useEffect(() => {
    if (!searchTerm.operator || !inputValue) {
      setApiPopoverData([])
      return
    }

    setAPISearchLoading(true)
    const timeout = setTimeout(async () => {
      try {
        const filterPayload = {
          filters: [
            {
              column: columnId,
              operator: searchTerm.operator,
              value: inputValue
            }
          ],
          page: 1,
          items_per_page: 5
        }
        const response = await fetchOptions(filterPayload)
        setApiPopoverData(response?.data || [])
        setIsViewMore(
          (response?.meta?.total_pages || 0) > (response?.meta?.current_page || 0)
        )
        setPage(response?.meta?.current_page || 1)
      } catch (error) {
        setApiPopoverData([])
      } finally {
        setAPISearchLoading(false)
      }
    }, 600)

    return () => clearTimeout(timeout)
  }, [inputValue, searchTerm.operator])

  const handleClearFilter = async () => {
    setSelectedValues([])
    setSearchTerm({
      operator: '',
      search: ''
    })
    setInputValue('')
    setApiPopoverData([])

    const updatedFilters = filters.filter(f => f.column !== columnId);
    setFilters(updatedFilters);

    setTableLoading(true)

    const response = await fetchOptions({
      filters: updatedFilters,
      page: 1,
      items_per_page: 5
    })
    setFilteredData((response?.data as unknown) as T[] || []);
    setTableLoading(false)
  }

  const handleApplyFilter = async (columnId: string) => {
    const newFilter = {
      column: columnId,
      operator: 'in',
      value: selectedValues.map(item => item[columnId]) || []
    }

    const updatedFilters = [
        ...filters.filter(f => f.column !== columnId),
        newFilter
      ];
      setFilters(updatedFilters);

      setTableLoading(true)
    const response = await fetchOptions({
        filters: updatedFilters,
        page: 1,
        items_per_page: 5
      })
    setFilteredData((response?.data as unknown) as T[] || []);
    setTableLoading(false)

    const headerGroup = getHeaderGroups()[0]

    const header = headerGroup.headers.find((h) => h.id === columnId)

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

    setOpenPopovers(prev => ({
      ...prev,
      [columnId]: false
    }))
  }

  

  return (
    <Popover
      open={!!openPopovers[columnId]}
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
                typeof header.column.columnDef.header === 'function'
                  ? header.column.columnDef.header(header.getContext())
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
            value={searchTerm.operator}
            onValueChange={value =>
              setSearchTerm(prev => ({ ...prev, operator: value }))
            }
          >
            <SelectTrigger className='h-9 w-full border border-[#DBDEE1] px-4 text-sm focus:outline-none focus:ring-0'>
              <SelectValue placeholder='Select operator' />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value='equals'>Equal</SelectItem>
                <SelectItem value='not'>Not Equal</SelectItem>
                {/* Only show these if columnId is NOT 'type' or 'createdMethod' */}
                {columnId !== 'type' && columnId !== 'createdMethod' && (
                <>
                    <SelectItem value='contains'>Contains</SelectItem>
                    <SelectItem value='startsWith'>Starts With</SelectItem>
                    <SelectItem value='endsWith'>Ends With</SelectItem>
                </>
                )}
                <SelectItem value='in'>In</SelectItem>
                <SelectItem value='notIn'>Not In</SelectItem>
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
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            className='mb-2 h-9 rounded-3xl border-[#DBDEE1] pl-10 placeholder-gray-200 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0'
          />
        </div>
        <div className='px-4'>
          {apiSearchedData.length === 0 && !apisearchLoading && (
            <div className='flex items-center justify-center py-2'>
              <span className='text-xs text-gray-400'>No data available</span>
            </div>
          )}

          {apisearchLoading && (
            <div className='flex items-center justify-center py-2'>
              <span className='flex items-center gap-2 text-xs text-gray-400'>
                <Loader2 className='h-4 w-4 animate-spin' />
              </span>
            </div>
          )}
          {apiSearchedData.map((item, index) => (
            <div
              key={item.id || index}
              className='flex items-center space-x-2 rounded-lg px-2 py-2 transition-colors'
            >
              {columnId !== 'tags' && (
                <Checkbox
                  className='h-5 w-5 rounded-md border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
                  checked={selectedValues?.some(v => v.id === item.id)}
                  onCheckedChange={() =>
                    setSelectedValues(prev => {
                      if (prev.some(v => v.id === item.id)) {
                        return prev.filter(v => v.id !== item.id)
                      } else {
                        return [...prev, item]
                      }
                    })
                  }
                />
              )}

              <span
                className='max-w-[200px] truncate text-sm text-[#212121]'
                title={item?.[columnId] || '-'}
              >
                {columnId !== 'tags' &&
                  (item?.[columnId]?.length > 25
                    ? `${item?.[columnId].substring(0, 25)}...`
                    : item?.[columnId] || '*')}
              </span>
            </div>
          ))}
          {isViewMore && (
            <button
              type='button'
              className='text-sm font-medium text-[#FE6434] hover:underline focus:outline-none'
              onClick={async () => {
                setAPISearchLoading(true)
                try {
                  const filterPayload = {
                    filters: [
                      {
                        column: columnId,
                        operator: searchTerm.operator,
                        value: inputValue
                      }
                    ],
                    page: page + 1,
                    items_per_page: 5
                  }
                  const response = await fetchOptions(filterPayload)
                  setPage(response?.meta?.current_page || 1)
                  setIsViewMore(
                    (response?.meta?.total_pages || 0) > (response?.meta?.current_page || 0)
                  )
                  setApiPopoverData(prev => [
                    ...prev,
                    ...(response?.data || [])
                  ])
                } catch (error) {
                  // handle error
                } finally {
                  setAPISearchLoading(false)
                }
              }}
            >
              View more
            </button>
          )}

          <div className='mt-2 flex items-center justify-between rounded-b-xl border-t border-[#DBDEE1] bg-white px-4 py-3'>
            <span className='text-xs font-medium text-[#9BA2AB]'>{`${selectedValues.length}/${apiSearchedData.length || 0}`}</span>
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
              onClick={() => handleApplyFilter(header.column.id)}
            >
              Apply
            </button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default PopoverFilter
