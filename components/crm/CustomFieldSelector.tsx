import { useEffect, useMemo, useState, useRef } from 'react'
import { Search, ChevronDown, X, Check, Minus } from 'lucide-react'
import { ICustomField } from '@/hooks/business-logic-hooks/useCustomFields'
import { AddFieldFormData } from '@/context/crm-context/types'
import { useCRM } from '@/context/crm-context/CRMContext'
import {} from './AddCustomFieldModal'

interface CustomFieldSelectorProps {
  selectedFields: ICustomField[]
  onFieldSelect: (fields: ICustomField[]) => void
  fieldsList: ICustomField[]
  isLoading?: boolean
}

export function CustomFieldSelector({
  selectedFields,
  onFieldSelect,
  fieldsList = [],
  isLoading = false
}: CustomFieldSelectorProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const dropdownRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
    width: 0
  })
  const { crmState } = useCRM()

  // Normalize the fieldsList to ensure all fields have consistent properties
  const normalizedFieldsList = useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return fieldsList.map((field: any) => {
      // Create a normalized field with all required properties
      return {
        fieldId: field.fieldId || field.id || '',
        fieldType: field.fieldType || field.type || '',
        fieldName: field.fieldName || field.name || '',
        fieldLabel: field.fieldLabel || field.name || field.fieldName || '',
        fieldPlaceholder: field.fieldPlaceholder || `Enter ${field.fieldName || field.name || ''}`,
        name: field.name || field.fieldName || '',
        type: field.type || field.fieldType || '',
        label: field.label || field.fieldLabel || field.name || field.fieldName || '',
        placeholder: field.placeholder || '',
        description: field.description || '',
        createdMethod: field.createdMethod || 'Custom',
        isActive: field.isActive !== undefined ? field.isActive : true,
        validation: field.validation || { options: [] }
      };
    });
  }, [fieldsList]);
  
  console.log('normalizedFieldsList', normalizedFieldsList);
  
  const filteredFields = useMemo(
    () =>
      normalizedFieldsList?.filter(
        field =>
          field?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          field?.type.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [normalizedFieldsList, searchQuery]
  )

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleFieldSelect = (field: any) => {
    const isSelected = selectedFields.some(f => f.fieldId === field.fieldId)

    if (isSelected) {
      onFieldSelect(selectedFields.filter(f => f.fieldId !== field.fieldId))
    } else {
      onFieldSelect([...selectedFields, field as unknown as ICustomField])
    }
  }

  const handleSelectAll = () => {
    if (selectedFields.length === normalizedFieldsList?.length) {
      onFieldSelect([])
    } else {
      // Cast to ICustomField[] to satisfy TypeScript
      onFieldSelect([...normalizedFieldsList] as unknown as ICustomField[])
    }
  }

  const removeField = (fieldToRemove: ICustomField) => {
    onFieldSelect(
      selectedFields.filter(field => field.fieldId !== fieldToRemove.fieldId)
    )
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setDropdownPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width
      })
    }
  }, [isOpen])

  return (
    <div className='relative'>
      <button
        ref={buttonRef}
        type='button'
        onClick={() => setIsOpen(!isOpen)}
        className='flex min-h-[40px] w-full items-start justify-between rounded-lg border border-[#D3D6DA] bg-white px-3 py-2 text-sm focus:border-[#FE6434] focus:outline-none'
      >
        <div className='flex flex-wrap gap-2'>
          {selectedFields.length === 0 ? (
            <span className='text-gray-500'>Select custom fields</span>
          ) : (
            <>
              {selectedFields?.slice(0, 3)?.map(field => (
                <div
                  key={field.fieldId}
                  className='flex items-center gap-1 rounded-lg bg-[#DBDEE1] px-2 py-1'
                >
                  <span
                    className='max-w-[120px] overflow-hidden text-ellipsis whitespace-nowrap text-xs font-medium text-[#42474D]'
                    title={field?.name}
                  >
                    {field?.name}
                  </span>
                  <button
                    type='button'
                    onClick={e => {
                      e.stopPropagation()
                      removeField(field)
                    }}
                    className='text-[#42474D] hover:text-[#42474D]/90'
                  >
                    <X className='h-3 w-3' />
                  </button>
                </div>
              ))}
              {selectedFields.length > 3 && (
                <div className='flex items-center gap-1 rounded-lg px-2 py-1'>
                  <span className='text-xs font-medium text-blue-600'>...</span>
                </div>
              )}
            </>
          )}
        </div>
        <ChevronDown className='mt-1 h-4 w-4 flex-shrink-0 text-gray-400' />
      </button>

      {isOpen && (
        <div
          ref={dropdownRef}
          className='absolute left-0 z-[9999] mt-1 w-full overflow-visible rounded-lg border border-gray-200 bg-white py-1 shadow-lg'
          style={{
            position: 'fixed',
            top: `${dropdownPosition.top}px`,
            left: `${dropdownPosition.left}px`,
            width: `${dropdownPosition.width}px`
          }}
        >
          {isLoading && crmState.custom_fields.length === 0 ? (
            <div className='px-3 py-2'>
              <div className='w-full text-center text-sm text-gray-500'>
                Loading...
              </div>
            </div>
          ) : (
            <>
              <div className='px-3 py-2'>
                <div className='relative'>
                  <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
                  <input
                    type='text'
                    placeholder='Search by name or type'
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className='w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-[#FE6434] focus:outline-none'
                  />
                </div>
              </div>

              {normalizedFieldsList.length > 0 ? (
                <div className='mt-1 max-h-[145px] overflow-auto'>
                  <button
                    type='button'
                    onClick={handleSelectAll}
                    className='flex w-full items-center px-3 py-2 hover:bg-[#FFF0EB]'
                  >
                    <div
                      className={`mr-2 flex h-4 w-4 items-center justify-center rounded border ${
                        selectedFields.length === normalizedFieldsList.length
                          ? 'border-[#FFF0EB] bg-[#FFF0EB]'
                          : 'border-gray-200'
                      }`}
                    >
                      {selectedFields.length === fieldsList.length && (
                        <div className='bg-[#FE6434] text-white'>
                          <Minus size={14} />
                        </div>
                      )}
                    </div>
                    <span className='text-[#5C6167]-400 text-sm'>
                      Select All
                    </span>
                  </button>

                  {filteredFields?.map(field => (
                    <button
                      key={field.fieldId}
                      type='button'
                      onClick={() => handleFieldSelect(field)}
                      className='flex w-full items-center px-3 py-2 hover:bg-gray-50'
                    >
                      <div
                        className={`mr-2 flex h-4 w-4 items-center justify-center rounded border ${
                          selectedFields.some(f => f.fieldId === field.fieldId)
                            ? 'border-[#FFF0EB] bg-[#FFF0EB]'
                            : 'border-gray-200'
                        }`}
                      >
                        {selectedFields.some(
                          f => f.fieldId === field.fieldId
                        ) && (
                          <div className='bg-[#FE6434] text-white'>
                            <Check size={14} />
                          </div>
                        )}
                      </div>
                      <div className='flex flex-col items-start'>
                        <span className='text-[#5C6167]-400 text-sm'>
                          {field.name}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className='px-3 py-2'>
                  <div className='w-full text-center text-sm text-gray-500'>
                    No custom fields found
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}