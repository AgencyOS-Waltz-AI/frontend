import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { FilePlus2, ListCheck, Loader2, Search } from 'lucide-react'
import { AVAILABLE_FIELDS } from '@/constants/data'
import { CustomFieldModal } from '@/components/crm/CustomFieldModal'
import { useState } from 'react'
import { createCustomField, getCustomFields } from '@/lib/crm-services'
import { useImport } from '@/context/crm-context/importContactsContext'
import { useToast } from '@/hooks/use-toast'
import { CustomSelectItem } from '@/components/ui/CustomSelectItem'
import React from 'react'

interface FieldSelectorProps {
  value: string
  onValueChange: (value: string | null) => void
  disabled: boolean
}

export function FieldSelector({
  value,
  onValueChange,
  disabled
}: FieldSelectorProps) {
  const { toast } = useToast()
  const [isCustomFieldModalOpen, setIsCustomFieldModalOpen] = useState(false)
  const { customFields, setCustomFields, isLoading, setIsLoading } = useImport()
 
  const handleCustomFieldSubmit = async (data: { type: string; name: string; description: string, isActive:boolean, created_method:string, validation: Record<string, unknown> }) => {
    try {
      const res = await createCustomField(data, setIsLoading)
      if (!!res) {
        try {
          const response = await getCustomFields({
            page: 1,
            items_per_page: 100,
            sort_order: "asc",
          }, setIsLoading)
          
          if (response?.data) {
            setCustomFields(response.data)
            // Show success toast only after both operations complete
            toast({
              variant: "default",
              title: "Success",
              description: "Custom field created successfully!",
              className: "bg-green-50 border-green-200 text-green-600",
              duration: 3000,
            });
          }
        } catch (error) {
          toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to fetch custom fields. Please try again.",
            className: "bg-red-50 border-red-200 text-red-600",
          });
        }
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to create custom field. Please try again.",
        className: "bg-red-50 border-red-200 text-red-600",
      });
    } 
      
    setIsCustomFieldModalOpen(false)
  }
  return (
    <>
      <Select
        value={value}
        onValueChange={value => onValueChange(value || null)}
        disabled={disabled}
      >
        <SelectTrigger className='w-full focus:outline-none focus:ring-1 focus:ring-primary-500 focus:ring-offset-0'>
          <SelectValue placeholder='Field Map to' />
        </SelectTrigger>
        <SelectContent>
          <div className='flex items-center px-1 pb-2'>
            <div className='flex w-full items-center space-x-2 rounded-full border border-gray-200 px-3 py-2'>
              <Search className='h-4 w-4 text-gray-500' />
              <input
                className='flex w-full rounded-full bg-transparent text-sm outline-none placeholder:text-gray-500 disabled:cursor-not-allowed disabled:opacity-50'
                placeholder='Search...'
              />
            </div>
          </div>

          {AVAILABLE_FIELDS.map(field => (
            <CustomSelectItem
              key={field.id}
              value={field.id}
              className='group hover:bg-primary-50 focus:bg-primary-50'
            >
              <div className='flex items-center gap-2 text-sm'>
                {React.cloneElement(field.icon, {
                  className:
                    'w-4 h-4 text-gray-500 group-hover:text-primary-500 transition-colors duration-150'
                })}
                {field.label}
              </div>
            </CustomSelectItem>
          ))}
          <div className='py-1'>
            <div className='relative'>
              <div className='absolute inset-0 flex items-center'>
                <span className='w-full border-t border-gray-200' />
              </div>
            </div>
          </div>
          <div className='py-2'>
            <div className='pl-2 text-sm font-semibold'>Custom Fields</div>
            <div className='py-2'>
              {isLoading ? (
                <div className='flex items-center justify-center py-4'>
                  <Loader2 className='h-6 w-6 animate-spin text-blue-500' />
                </div>
              ) : (
                /* custom fields */
                customFields.map(field => (
                  <CustomSelectItem
                    key={field.name}
                    value={field.name}
                    className='group hover:bg-primary-50 focus:bg-primary-50'
                  >
                    <div className='flex items-center gap-1 text-sm'>
                      {React.cloneElement(
                        <FilePlus2 className='h-4 w-4 text-gray-500' />,
                        {
                          className:
                            'w-4 h-4 text-gray-500 group-hover:text-primary-500 transition-colors duration-150'
                        }
                      )}

                      {field.name}
                    </div>
                  </CustomSelectItem>
                ))
              )}
            </div>
            <button
              className='mt-1 cursor-pointer pl-2 text-xs font-bold text-primary-500 hover:text-blue-700'
              onClick={e => {
                e.preventDefault()
                setIsCustomFieldModalOpen(true)
              }}
            >
              Create new custom field
            </button>
          </div>
        </SelectContent>
      </Select>

      <CustomFieldModal
        isOpen={isCustomFieldModalOpen}
        onClose={() => setIsCustomFieldModalOpen(false)}
        onSubmit={handleCustomFieldSubmit}
      />
    </>
  )
}
