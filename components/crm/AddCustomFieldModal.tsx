import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { useCRM } from '@/context/crm-context/CRMContext'
import { getAgencyUser } from '@/app/(main)/agency/(auth)/helper'
import {
  getPaginatedCustomFields,
  createCustomFields
} from '@/lib/crm-services'
import { ICustomField } from '@/hooks/business-logic-hooks/useCustomFields'
import { CustomFieldSelector } from './CustomFieldSelector'
import ModalCreateCustomField from './modals/ModalCreateCustomField'
import { CustomField } from '@/context/crm-context/types'

interface AddCustomFieldModalProps {
  onClose: () => void
  selectedCustomFields: ICustomField[]
  setSelectedCustomFields: (fields: ICustomField[]) => void
  setAddCustomFieldModal: (addCustomFieldModal: boolean) => void
  isEdit: boolean
}

export interface CustomFieldCustomType {
  createdMethod: string
  description: string
  fieldId: string
  fieldLabel: string
  fieldName: string
  fieldPlaceholder: string
  fieldType: string
  isActive: boolean
  label: string
  name: string
  placeholder: string
  type: string
}

export function AddCustomFieldModal({
  onClose,
  selectedCustomFields,
  setSelectedCustomFields,
  setAddCustomFieldModal,
  isEdit
}: AddCustomFieldModalProps) {
  const { crmState, crmDispatch } = useCRM()
  const [isLoading, setIsLoading] = useState(true)
  const [customFieldCreated, setCustomFieldCreated] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [customFieldToAdd, setCustomFieldToAdd] = useState<any | null>(null)

  useEffect(() => {
    setCustomFieldToAdd(crmState.custom_fields)
    if (customFieldToAdd) {
      setIsLoading(false)
      setCustomFieldCreated(true)
    }
  }, [customFieldCreated, customFieldToAdd])

  const handleSubmit = async () => {
    console.log('selectedCustomFields', selectedCustomFields)

    // Now the type annotation matches the actual data structure
    const newCustomFields: ICustomField[] = selectedCustomFields.map((field) => ({
      id: field.fieldId || '',
      name: field.name,
      type: field.type,
      createdMethod: field.createdMethod,
      isActive: field.isActive,
      validation: field.validation || {},
      description: field.description,
      // These fields are in ICustomField but not in CustomFieldCustomType
      // We'll add placeholder values for them to satisfy the type
      createdAt: '',
      updatedAt: ''
    }))
    
    if(!isEdit){
      crmDispatch({
        type: 'SET_CUSTOM_FIELDS',
        payload: {
          custom_fields: newCustomFields || []
        }
      })
    }else{
      crmDispatch({
        type: 'SET_CUSTOM_FIELDS',
        payload: {
          custom_fields: [...crmState.custom_fields, ...newCustomFields]
        }
      })
    }
    setAddCustomFieldModal(true)
    onClose()
  }

  return (
    <div className='fixed inset-0 z-40 flex items-end justify-center bg-black/50 md:items-center'>
      <div className='max-h-[90vh] w-full overflow-y-auto rounded-t-[20px] bg-white p-6 md:w-[400px] md:rounded-[20px]'>
        <div className='mb-4 flex items-center justify-between'>
          <h2 className='text-lg font-medium'>Add Custom Field</h2>
          <button
            onClick={onClose}
            className='rounded-full p-1 hover:bg-gray-100'
          >
            <X className='h-4 w-4 text-gray-500' />
          </button>
        </div>

            <div className='mb-4'>
              <label className='mb-1.5 block text-sm font-medium text-[#1D2126]'>
                Select from existing custom fields
              </label>
              <CustomFieldSelector
                selectedFields={selectedCustomFields}
                onFieldSelect={setSelectedCustomFields}
                fieldsList={crmState.customFields as unknown as ICustomField[]}
                isLoading={isLoading}
              />
            </div>
            
            <div className='flex justify-between md:justify-end'>
              <button
                type='button'
                onClick={handleSubmit}
                disabled={crmState?.customFields?.length === 0}
                className='rounded-[50px] bg-[#FE6434] px-4 py-2 text-sm font-medium text-white hover:bg-[#FE6434]/90'
              >
                Add Fields
              </button>
            </div>

      </div>
    </div>
  )
}
