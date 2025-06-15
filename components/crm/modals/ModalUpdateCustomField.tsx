

'use client'
import { useCRM } from '@/context/crm-context/CRMContext'
import React from 'react'
import Button from '@/components/ui/Button'
import { Loader, X } from 'lucide-react'
import {
  UpdateCustomFieldPayload,
  updateCustomFields
} from '@/lib/crm-services'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { customFieldTypeOptions } from '@/utils/constants'
import { Control, FieldValues, useForm, useWatch } from 'react-hook-form'
import { FieldType } from '@/context/crm-context/types'


interface UpdateCustomFieldForm {
  name: string
  description: string
  type: string
  createdMethod: string
  isActive: boolean
}

interface ModalUpdateCustomFieldProps {
  onClose: () => void
  customFieldId: string
  initialValue: UpdateCustomFieldPayload
  onUpdated?: () => Promise<void>
}

export default function ModalUpdateCustomField({
  onClose,
  customFieldId,
  initialValue,
  onUpdated
}: ModalUpdateCustomFieldProps) {
  const { control, handleSubmit, register, formState: { isSubmitting } } = useForm<UpdateCustomFieldForm>({
    defaultValues: {
      name: initialValue.name,
      description: initialValue.description,
      type: initialValue.type,
      createdMethod: 'Custom',
      isActive: true
    }
  })

  const { crmDispatch } = useCRM()  // Add this line

  const nameValue = useWatch({
    control,
    name: 'name'
  })

  const onSubmit = async (data: UpdateCustomFieldForm) => {
    try {
      await updateCustomFields(customFieldId, data)
      crmDispatch({
        type: "UPDATE_FIELD",
        payload: {
          oldFieldName: initialValue.name || '',
          updatedField: {
            fieldId: customFieldId,
            fieldType: data.type as FieldType,
            fieldName: data.name,
            fieldLabel: data.name,
            fieldPlaceholder: `Enter ${data.name}`,
            description: data.description,
            createdMethod: data.createdMethod,
            isActive: data.isActive,
            validation: {}
          }
        }
      })
      onUpdated?.()
      onClose()
    } catch (error) {
      console.error('Error updating field:', error)
    }
  }

  return (
    <div className='fixed inset-0 z-[999] flex items-end md:items-center justify-center bg-black bg-opacity-50'>
      <div className='w-full md:max-w-[600px] bg-white rounded-t-2xl md:rounded-2xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto'>
        <div className='flex w-full items-center justify-between mb-6'>
          <h3 className='text-xl font-semibold text-gray-900'>Edit Custom Field</h3>
          <button 
            className='rounded-full p-2 hover:bg-gray-100'
            onClick={onClose}
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>
        
        <form onSubmit={(e) => {
  e.preventDefault()
  e.stopPropagation()
  handleSubmit(onSubmit)(e)
}}>
          <FormSelect
            id='type'
            label='Select from field type'
            options={customFieldTypeOptions}
            placeholder='Pick field type'
            name='type'
            disabled
            control={control as unknown as Control<FieldValues>}
            labelClassName='text-sm font-medium text-[#1D2126] '
            className='text-sm border border-[#D3D6DA] placeholder:text-[#1D2126] hover:border-[#FE6434] outline:none'
          />

          <label className='mt-2 mb-2 block text-sm font-medium text-[#1D2126]'>
            Field Name
          </label>
          <input
            type='text'
            {...register('name', { required: true })}
            placeholder='Type field name here'
            className='mb-4 w-full rounded border border-[#D3D6DA] p-2 text-sm placeholder:text-[#1D2126] focus:outline-none focus:ring-1 focus:ring-[#FE6434] focus:border-[#FE6434] hover:border-[#FE6434]'
            disabled={isSubmitting}
          />

          <label className='mb-2 block text-sm font-medium text-[#1D2126]'>
            Description
          </label>
          <input
            type='text'
            {...register('description', { required: true })}
            placeholder='Type description here'
            className='mb-4 w-full rounded border border-[#D3D6DA] p-2 text-sm placeholder:text-[#1D2126] focus:outline-none focus:ring-1 focus:ring-[#FE6434] focus:border-[#FE6434] hover:border-[#FE6434]'
            disabled={isSubmitting}
          />

          <div className='flex justify-between md:justify-end mt-6'>
            <button
              type='button'
              onClick={onClose}
              className='md:hidden rounded-[50px] border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50'
            >
              Cancel
            </button>
            <Button
              type='button'
              variant={'orange'}
              size={'cta'}
              className='rounded-[50px] bg-[#FE6434] text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white'
              disabled={isSubmitting || !nameValue?.trim()}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                handleSubmit(onSubmit)(e)
              }}
            >
              {isSubmitting ? (
                <Loader className='h-4 w-4 animate-spin' />
              ) : (
                'Update'
              )}
            </Button>
          </div>
          </form>
        </div>
      </div>
  )
}





