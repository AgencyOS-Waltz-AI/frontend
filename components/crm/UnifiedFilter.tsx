'use client'

import { useEffect, useState } from 'react'
import { Search, Filter, ChevronDown, Trash2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/checkbox'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { useFilter } from '@/context/crm-context/UniFiedFilterContext'
import { FilterTag } from './FilterTag'
import Image from 'next/image'
import {
  getCustomFields,
  getUniFiedFilters,
  setUniFiedFilters
} from '@/lib/crm-services'
import { useLeads } from '@/hooks/business-logic-hooks/useLeads'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useRouter } from 'next/navigation'
import Spinner from '../ui/Spinner'

interface FilterOption {
  id: string
  label: string
  type: 'text' | 'select'
}

// Keep default options that should always be available
const defaultFilterOptions: FilterOption[] = [
  { id: 'firstName', label: 'First Name', type: 'text' },
  { id: 'lastName', label: 'Last Name', type: 'text' },
  { id: 'userEmail', label: 'Email', type: 'text' },
  { id: 'phoneNumber', label: 'Phone Number', type: 'text' }
]

const operatorOptions: {
  value:
    | 'equals'
    | 'not'
    | 'contains'
    | 'not_contains'
    | 'startsWith'
    | 'endsWith'
    | 'is_blank'
  label: string
}[] = [
  { value: 'equals', label: 'Equal To' },
  { value: 'not', label: 'Not Equal To' },
  { value: 'contains', label: 'Contains' },
  { value: 'not', label: 'Does Not Contain' },
  { value: 'startsWith', label: 'Starts With' },
  { value: 'endsWith', label: 'Ends With' },
]

interface AdvancedFilterProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onFiltersApply?: (payload: any) => void
}

export default function UnifiedFilter({
  onFiltersApply
}: AdvancedFilterProps = {}) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const { crmState, crmDispatch } = useCRM()
  const { fetchLeads, leads } = useLeads()
  const [openFilterId, setOpenFilterId] = useState<string | null>(null)
  const [filterOptions, setFilterOptions] =
    useState<FilterOption[]>(defaultFilterOptions)
  const [isLoadingFields, setIsLoadingFields] = useState(true)
  const [inputValue, setInputValue] = useState<string>('')
  const [applyLoading, setApplyLoading] = useState(false)
  const [inputValues, setInputValues] = useState<{ [key: string]: string }>({})
  const router = useRouter()

  const {
    activeFilters,
    selectedFilters,
    addFilter,
    removeFilter,
    updateFilterOperator,
    updateFilterValue,
    clearAllFilters,
    getFilterPayload
  } = useFilter()

  // Fetch custom fields on component mount
  useEffect(() => {
    const fetchCustomFields = async () => {
      try {
        setIsLoadingFields(true)
        const customFields = await getCustomFields(
          {
            page: 1,
            items_per_page: 100,
            sort_order: 'asc'
          },
          () => {} // Empty loading handler since we're managing loading state ourselves
        )

        const customFilterOptions: FilterOption[] =
          customFields?.data?.map(field => ({
            id: field.name,
            label: field.name,
            type: field.type === 'select' ? 'select' : 'text'
          })) ?? []

        // Combine default options with custom fields
        setFilterOptions([...defaultFilterOptions, ...customFilterOptions])
      } catch (error) {
        console.error('Error fetching custom fields:', error)
        // Fallback to default options if API fails
        setFilterOptions(defaultFilterOptions)
      } finally {
        setIsLoadingFields(false)
      }
    }

    fetchCustomFields()
  }, [])

  const filteredOptions = filterOptions.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // const handleFilterToggle = (filterId: string, label: string) => {
  //   if (selectedFilters.includes(filterId)) {
  //     removeFilter(filterId)
  //   } else {
  //     addFilter(filterId, label)
  //   }
  // }

  const handleFilterToggle = (filterId: string, label: string) => {
    if (selectedFilters.includes(filterId)) {
      removeFilter(filterId)
      setOpenFilterId(null)
      setInputValues(prev => {
        const newVals = { ...prev }
        delete newVals[filterId]
        return newVals
      })
    } else {
      addFilter(filterId, label)
      setOpenFilterId(filterId)
      const filter = activeFilters.find(f => f.id === filterId)
      setInputValues(prev => ({
        ...prev,
        [filterId]: filter?.value || ''
      }))
    }
  }


  const handleApply = async () => {
    try {
      setApplyLoading(true)

      const currentFilters = crmState.leadsFilters || []
      const filtersPaylod = getFilterPayload()
      const payload = {filters: [...filtersPaylod?.filters, ...currentFilters.filter(filter => filter.column !== filtersPaylod?.filters[0]?.column)],page:1}

      crmDispatch({ type: 'SET_FILTER_LOADING', payload: true })
      setUniFiedFilters(payload)
      crmDispatch({
        type: 'SET_LEADS_FILTERS',
        payload: payload.filters || []
      });
      await fetchLeads(true,true,payload)
      
      onFiltersApply?.(payload)
      setIsOpen(false)
    } catch (err) {
      console.error('Error applying filters:', err)
    } finally {
      crmDispatch({ type: 'SET_FILTER_LOADING', payload: false })
      setApplyLoading(false)
    }
  }

  const handleClearAll = async () => {
    try {
      crmDispatch({
        type: 'SET_FILTER_LOADING',
        payload: true
      })

      clearAllFilters()
      crmDispatch({
        type: 'SET_LEADS_FILTERS',
        payload: []
      });
      await fetchLeads(true,true,{filters:[],page:1}) 
    } catch (err) {
      console.error('Error clearing filters:', err)
    } finally {
      crmDispatch({
        type: 'SET_FILTER_LOADING',
        payload: false
      })
    }
  }

  const getOperatorLabel = (operator: string) => {
    const found = operatorOptions.find(op => op.value === operator)
    return found ? found.label : 'Equal To'
  }

  const getPlaceholderText = (filterId: string) => {
    switch (filterId) {
      case 'firstName':
      case 'lastName':
        return 'Enter name'
      case 'email':
        return 'Enter email'
      case 'phoneNumber':
        return 'Enter phone number'
      default:
        return 'Enter value'
    }
  }

  // const appliedFilters = activeFilters.filter(
  //   filter => filter.value && filter.value.trim() !== ''
  // )

  const appliedFilters = crmState.leadsFilters.filter(
    filter =>
      (typeof filter.value === 'string' && filter.value.trim() !== '') ||
      (Array.isArray(filter.value) && filter.value.length > 0)
  )
  const visibleFilters = appliedFilters.slice(0, 3)
  const hasMoreFilters = appliedFilters.length > 3

  return (
    <div className='flex flex-wrap items-center gap-x-4'>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <button className='flex items-center gap-1 rounded-full bg-primary-500 px-3 py-2 h-[40px] text-sm text-white transition-colors sm:gap-2 sm:px-4 sm:text-base'>
            <Image src='/images/filter.svg' alt='' width={16} height={16} className='sm:h-6 sm:w-6' />
            <span className='whitespace-nowrap'>Filter</span>
          </button>
        </PopoverTrigger>
        <PopoverContent className='mt-2 w-96 p-0' align='start'>
          <div>
            <div className='mb-4 flex items-center justify-between px-4 pt-3'>
              <div className='flex items-center gap-2'>
                <h3 className='text-lg font-semibold'>Filters</h3>
                {selectedFilters.length > 0 && (
                  <span className='text-sm text-gray-500'>
                    {selectedFilters.length} Selected
                  </span>
                )}
              </div>

              {selectedFilters.length > 0 && (
                <Button
                  variant='plain'
                  size='sm'
                  onClick={clearAllFilters}
                  className='h-auto border-0 p-0 text-primary-500'
                >
                  Clear All
                </Button>
              )}
            </div>

            <hr className='border-gray-100' />

            <div className='relative mb-4 mt-3 px-[15px]'>
              <Search
                className='pointer-events-none absolute left-6 top-1/2 z-10 h-5 w-5 -translate-y-1/2 transform text-gray-400' // Added z-10 and pointer-events-none
              />
              <Input
                type='text'
                name='filter-search'
                id='filter-search'
                placeholder='Search by filter'
                value={searchTerm}
                onChange={value => setSearchTerm(value)}
                className='rounded-full bg-white py-[10px] pl-9 outline outline-1 outline-gray-200' // Changed outline-gray-30 to outline-gray-200
              />
            </div>
            <hr className='border-gray-100' />

            {isLoadingFields ? (
              <div className='flex items-center justify-center py-4'>
                <div className='h-6 w-6 animate-spin rounded-full border-2 border-primary-500 border-t-transparent'></div>
              </div>
            ) : (
              <div className='max-h-80 space-y-3 overflow-y-auto px-1 py-3'>
                {filteredOptions.map(option => {
                  const isSelected = selectedFilters.includes(option.id)
                  const activeFilter = activeFilters.find(
                    f => f.id === option.id
                  )
                  const isOpen = openFilterId === option.id

                  return (
                    <div key={option.id} className='space-y-3 px-3'>
                      <div className='flex items-center space-x-2'>
                        <Checkbox
                          id={option.id}
                          checked={isSelected}
                          onCheckedChange={() =>
                            handleFilterToggle(option.id, option.label)
                          }
                          className='border-none bg-gray-100 data-[state=checked]:border-primary-500 data-[state=checked]:bg-primary-500'
                        />
                        <Label
                          htmlFor={option.id}
                          text={option.label}
                          className='m-0 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
                        />
                      </div>

                      {/* Only show input fields and Apply button for the open filter */}
                      {isSelected && activeFilter && isOpen && (
                        <div className='mt-3 space-y-2'>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <button className='flex w-full items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 transition-colors'>
                                {getOperatorLabel(activeFilter.operator)}
                                <ChevronDown className='h-4 w-4' />
                              </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className='w-full min-w-[200px]'>
                              {operatorOptions.map(op => (
                                <DropdownMenuItem
                                  className='w-96 px-2'
                                  key={op.value}
                                  onClick={() =>
                                    updateFilterOperator(option.id, op.value)
                                  }
                                >
                                  {op.label}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>

                          <Input
                            variant='plain'
                            type='text'
                            name={`filter-${option.id}`}
                            id={`filter-${option.id}`}
                            placeholder={getPlaceholderText(option.id)}
                            value={activeFilter?.value || ''}
                            onChange={val => updateFilterValue(option.id, val)}
                            className='rounded-[7px] border border-gray-200 bg-white py-[11px]'
                          />
                          {/* Apply button stays here */}
                          <div className='mt-2'>
                            <Button
                              onClick={handleApply}
                              className='flex items-center justify-center rounded-full bg-primary-600 px-5 py-2 text-white'
                              disabled={applyLoading}
                            >
                              {applyLoading ? (
                                <div className='h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent'></div>
                              ) : (
                                'Apply'
                              )}
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </PopoverContent>
      </Popover>

      {/* Filter Tags */}
      <div className='flex flex-wrap items-center gap-2'>
        {visibleFilters.filter(filter => filter.column !== 'createdAt').map(filter => (
            <FilterTag
            key={filter.column}
            filterId={filter.column}
            label={filter.column}
            operator={filter.operator as
            | "equals"
            | "not"
            | "contains"
            | "not_contains"
            | "startsWith"
            | "endsWith"
            | "is_blank"}
            value={
              Array.isArray(filter.value)
                ? filter.value.join(', ')
                : filter.value?.toString() ?? ''
            }
          />
        ))}
        {hasMoreFilters && (
          <div className='text-sm text-gray-500'>
            +{appliedFilters.length - 3} more
          </div>
        )}
      </div>

      {/* Clear All Button */}
      {appliedFilters.length > 0 && (
        <Button
          variant='plain'
          size='sm'
          onClick={handleClearAll}
          className='flex items-center gap-2 text-primary-500 border-none outline-none '
        >
          <Trash2 className='h-4 w-4' />
          Clear All
        </Button>
      )}
    </div>
  )
}