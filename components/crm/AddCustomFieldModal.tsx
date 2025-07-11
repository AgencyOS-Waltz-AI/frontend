import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { useCRM } from '@/context/crm-context/CRMContext'
import { ICustomField } from '@/hooks/business-logic-hooks/useCustomFields'
import { CustomFieldSelector } from './CustomFieldSelector'
interface AddCustomFieldModalProps {
  onClose: () => void
  selectedCustomFields: ICustomField[]
  setSelectedCustomFields: (fields: ICustomField[]) => void
  setAddCustomFieldModal: (addCustomFieldModal: boolean) => void
  setAddedCustomFieldsId?: (fields: string[]) => void
  addedCustomFieldsId?: string[]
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
  setAddedCustomFieldsId,
  isEdit
}: AddCustomFieldModalProps) {
  const { crmState, crmDispatch } = useCRM()
  const [isLoading, setIsLoading] = useState(true)
  const [customFieldCreated, setCustomFieldCreated] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [customFieldToAdd, setCustomFieldToAdd] = useState<any | null>(null)

  useEffect(() => {
    console.log('crmState.custom_fields', crmState.customFields)
    setCustomFieldToAdd(crmState.custom_fields)
    if (customFieldToAdd) {
      setIsLoading(false)
      setCustomFieldCreated(true)
    }
  }, [customFieldCreated, customFieldToAdd, crmState.customFields])

  const handleSubmit = async () => {

    // Now the type annotation matches the actual data structure
    const newCustomFields: ICustomField[] = selectedCustomFields.map(field => ({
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

    if (!isEdit) {
      crmDispatch({
        type: 'SET_CUSTOM_FIELDS',
        payload: {
          custom_fields: newCustomFields || []
        }
      })
    } else {
      // When editing, merge existing fields with new ones, avoiding duplicates
      const existingFieldIds = crmState.custom_fields.map(field => field.id)
      const uniqueNewFields = newCustomFields.filter(
        field => !existingFieldIds.includes(field.id)
      )

      crmDispatch({
        type: 'SET_CUSTOM_FIELDS',
        payload: {
          custom_fields: [...crmState.custom_fields, ...uniqueNewFields]
        }
      })
    }
    // Get all field IDs from the updated custom_fields state
    let allFieldIds: string[] = [];
    
    if (!isEdit) {
      // For new contacts, we only have the newly added fields
      allFieldIds = newCustomFields.filter(field => field.id).map(field => field.id);
    } else {
      // For editing, we need to collect IDs from both existing and new fields
      const existingIds = crmState.custom_fields.map(field => field.id);
      
      // Get IDs from new fields that don't already exist
      const uniqueNewFieldIds = newCustomFields
        .filter(field => field.id && !existingIds.includes(field.id))
        .map(field => field.id);
      
      // Combine both sets of IDs
      allFieldIds = [...existingIds, ...uniqueNewFieldIds];
    }
    
    console.log('All field IDs collected:', allFieldIds);
    
    // If setAddedCustomFieldsId is provided, update it with the collected IDs
    if (setAddedCustomFieldsId) {
      setAddedCustomFieldsId(allFieldIds);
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
