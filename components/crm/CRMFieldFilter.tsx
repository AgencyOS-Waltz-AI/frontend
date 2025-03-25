import { Search } from 'lucide-react'
import React, { useCallback, useState } from 'react'
import { InputShadcnui } from '../ui/InputShadcnui'
import { Checkbox } from '../ui/checkbox'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../ui/select'
import { useCRM } from '@/context/crm-context/CRMContext'
import { filedFilterOptions } from '@/utils/constants'

interface CRMFieldFilterProps {
  isPopoverOpen?: boolean
  setIsPopoverOpen?: (open: boolean) => void
  filteredFields?: { name: string; key: string }[]
  filterElement?: React.ReactNode
}

export const CRMFieldFilter = ({
  setIsPopoverOpen,
  filteredFields,
  filterElement
}: CRMFieldFilterProps) => {
  const { crmState, crmDispatch } = useCRM()
  const [filterColumns, setFilterColumns] = useState<string>('')

  const handleOpenChange = (open: boolean) => {
    setIsPopoverOpen?.(open)
  }

  const filteredColumnList = filteredFields?.filter(
    field =>
      field.name.toLowerCase().includes(filterColumns.toLowerCase()) ||
      field.key.toLowerCase().includes(filterColumns.toLowerCase())
  )

  const toggleColumnVisibility = useCallback(
    (columnKey: { name: string; key: string }) => {
      const { temp_column_selected, crm_columns_selected, selected_columns } =
        crmState
      const tempColumnExists = Object.hasOwn(
        temp_column_selected,
        columnKey.name
      )

      const updatedTempColumns = tempColumnExists
        ? Object.fromEntries(
            Object.entries(temp_column_selected).filter(
              ([key]) => key !== columnKey.name
            )
          )
        : {
            ...temp_column_selected,
            [columnKey.name]: {
              column: columnKey.name,
              value: '',
              filter: '',
              key: columnKey.key
            }
          }

      crmDispatch({
        type: 'TEMP_CRM_FILTERS',
        payload: { temp_column_selected: updatedTempColumns }
      })

      if (!crm_columns_selected.some(item => item.column === columnKey.name))
        return

      crmDispatch({
        type: 'CRM_FILTERS',
        payload: {
          crm_columns_selected: crm_columns_selected.filter(
            item => item.column !== columnKey.name
          ),
          selected_columns: selected_columns.includes(columnKey.key)
            ? selected_columns.filter(col => col !== columnKey.key)
            : [...selected_columns, columnKey.key]
        }
      })
    },
    [crmState, crmDispatch]
  )

  const handleFilterChange = (columnKey: string, filter: string) => {
    crmDispatch({
      type: 'TEMP_CRM_FILTERS',
      payload: {
        temp_column_selected: {
          ...crmState.temp_column_selected,
          [columnKey]: { ...crmState.temp_column_selected[columnKey], filter }
        }
      }
    })
  }

  const handleValueChange = (columnKey: string, value: string) => {
    crmDispatch({
      type: 'TEMP_CRM_FILTERS',
      payload: {
        temp_column_selected: {
          ...crmState.temp_column_selected,
          [columnKey]: { ...crmState.temp_column_selected[columnKey], value }
        }
      }
    })
  }

  const onApplyFilter = (columnKey: { key: string; name: string }) => {
    crmDispatch({
      type: 'CRM_FILTERS',
      payload: {
        crm_columns_selected: crmState.crm_columns_selected.some(
          item => item.column === columnKey.name
        )
          ? crmState.crm_columns_selected.map(item =>
              item.column === columnKey.name
                ? crmState.temp_column_selected[columnKey.name]
                : item
            )
          : [
              ...crmState.crm_columns_selected,
              crmState.temp_column_selected[columnKey?.name]
            ],
        selected_columns: crmState.selected_columns
      }
    })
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

  const isApplyButtonDisabled = (columnKey: { name: string }) => {
    const selected = crmState.temp_column_selected[columnKey.name]

    return (
      !selected?.column?.trim() ||
      !selected?.value?.trim() ||
      !selected?.filter?.trim()
    )
  }

  const getApplyButtonClass = (columnKey: { name: string }) => {
    return `flex h-[35px] items-center justify-center gap-2 rounded-full px-4 py-3 text-white transition-all duration-200 
      ${
        isApplyButtonDisabled(columnKey)
          ? 'bg-gray-400 cursor-not-allowed'
          : 'bg-[#2E6CFF] hover:bg-[#4169E1] active:scale-95'
      }`
  }

  return (
    <Popover onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>{filterElement}</PopoverTrigger>
      <PopoverContent align='start' className='w-[315px] px-0 py-2' forceMount>
        <div className='flex items-center justify-between px-4 py-2'>
          <div className='flex items-center space-x-2 font-semibold text-[#010101]'>
            <div>Filters </div>
            {crmState?.crm_columns_selected?.length > 0 && (
              <span className='text-sm font-medium text-gray-500'>
                {crmState?.selected_columns?.length} Selected
              </span>
            )}
          </div>
          {crmState?.crm_columns_selected?.length > 0 && (
            <div
              onClick={handleRemoveAllKeyword}
              className='cursor-pointer text-sm font-semibold text-[#2E6CFF]'
            >
              Clear all
            </div>
          )}
        </div>
        <hr className='mb-2 w-full border-gray-200' />
        <div className='relative w-full px-3'>
          <Search className='absolute left-8 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-300' />
          <InputShadcnui
            type='text'
            name='search'
            id='search-input'
            placeholder='Search'
            value={filterColumns}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setFilterColumns?.(e.target.value)
            }
            onKeyDown={e => {
              if (e.key === 'Enter' && filterColumns?.trim()) {
                setFilterColumns(filterColumns)
              }
            }}
            className='mb-2 h-9 rounded-3xl border-gray-200 pl-10 placeholder-gray-200 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0'
          />
        </div>

        <div>
          <hr className='mb-4 w-full border-gray-200' />
          <div className='max-h-80 space-y-3 overflow-y-auto px-4'>
            {filteredColumnList?.map(
              (columnKey: { name: string; key: string }) => {
                return (
                  <div key={columnKey.key} className='flex flex-col space-y-2'>
                    <div className='flex select-none items-center space-x-2 text-[#010101]'>
                      <Checkbox
                        className='border-gray-300 data-[state=checked]:bg-[#2E6CFF] data-[state=checked]:text-white'
                        checked={
                          crmState?.temp_column_selected?.[columnKey.name]
                            ?.column?.length > 0
                        }
                        onCheckedChange={() =>
                          toggleColumnVisibility?.(columnKey)
                        }
                      />
                      <span
                        onClick={() => toggleColumnVisibility?.(columnKey)}
                        className='cursor-pointer text-sm'
                      >
                        {columnKey.name}
                      </span>
                    </div>
                    {crmState?.temp_column_selected?.[columnKey.name]?.column ==
                      columnKey.name && (
                      <div className='space-y-2'>
                        <Select
                          value={
                            crmState.temp_column_selected[columnKey.name].filter
                          }
                          onValueChange={value =>
                            handleFilterChange(columnKey.name, value)
                          }
                        >
                          <SelectTrigger className='w-full outline-none focus:outline-none focus:ring-0 focus:ring-offset-0'>
                            <SelectValue placeholder='Select filter' />
                          </SelectTrigger>
                          <SelectContent>
                            {filedFilterOptions?.map(option => (
                              <SelectItem key={option.type} value={option.type}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        <InputShadcnui
                          type='text'
                          name='search'
                          id='search-input'
                          placeholder='Enter name'
                          value={
                            crmState.temp_column_selected[columnKey?.name]
                              ?.value
                          }
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleValueChange(columnKey.name, e.target.value)
                          }
                          className='mb-2 h-10 border-gray-200 placeholder-gray-200 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0'
                        />

                        <button
                          disabled={isApplyButtonDisabled(columnKey)}
                          onClick={() => onApplyFilter(columnKey)}
                          className={getApplyButtonClass(columnKey)}
                        >
                          Apply
                        </button>

                        <hr className='mt-2 w-full border-gray-200' />
                      </div>
                    )}
                  </div>
                )
              }
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
