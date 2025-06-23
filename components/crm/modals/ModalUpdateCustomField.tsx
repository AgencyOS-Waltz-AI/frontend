

'use client'
import { useCRM } from '@/context/crm-context/CRMContext'
import React, { useState, KeyboardEvent } from 'react'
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

  
  console.log('Initial value in modal:', initialValue); 
 

  const { crmDispatch } = useCRM()  
  // Add state for managing options
  const [options, setOptions] = useState<string[]>(initialValue.validation?.options || [])
  const [optionInput, setOptionInput] = useState('')
  const [optionError, setOptionError] = useState('')



  const nameValue = useWatch({
    control,
    name: 'name'
  })

  const typeValue = useWatch({
    control,
    name: 'type'
  })


  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (optionInput.trim()) {
        setOptions([...options, optionInput.trim()])
        setOptionInput('')
        setOptionError('')
      }
    }
  }

  const removeOption = (indexToRemove: number) => {
    setOptions(options.filter((_, index) => index !== indexToRemove))
  }

  const onSubmit = async (data: UpdateCustomFieldForm) => {
    try {
            // Add validation for dropdown options
            if (data.type === 'DropDown' && options.length === 0) {
              setOptionError('Please add at least one option for DropDown type')
              return
            }

            const updateData = {
              ...data,
              validation: {
                options: data.type === 'DropDown' ? options : []
              }
            }


      await updateCustomFields(customFieldId, updateData)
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

            {/* Add options section for dropdown type */}
            {typeValue === 'DropDown' && (
            <div className=''>
              <label className='mb-2 block text-sm font-medium text-[#1D2126]'>
                Options
              </label>
              <div className='relative'>
                <input
                  type='text'
                  value={optionInput}
                  onChange={(e) => setOptionInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder='Type and press Enter to add options'
                  className='mb-2 w-full rounded border border-[#D3D6DA] p-2 text-sm placeholder:text-[#1D2126] focus:outline-none focus:ring-1 focus:ring-[#FE6434] focus:border-[#FE6434] hover:border-[#FE6434]'
                />
              </div>
              {optionError && (
                <p className='text-red-500 text-sm mb-2'>{optionError}</p>
              )}
              <div className='flex flex-wrap gap-2 mb-4'>
                {options.map((option, index) => (
                  <div
                    key={index}
                    className='flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-500'
                  >
                    <span>{option}</span>
                    <button
                      type='button'
                      onClick={() => removeOption(index)}
                      className='ml-1 focus:outline-none'
                    >
                      <X className='h-3 w-3 text-primary-500' />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <label className='mb-2 block text-sm font-medium text-[#1D2126]'>
            Description (Optional)
          </label>
          <textarea
 
            {...register('description')}
            rows={4}
            placeholder='Type description here'
            className='mb-4 w-full rounded border border-[#D3D6DA] p-2 text-sm placeholder:text-[#1D2126] focus:outline-none focus:ring-1 focus:ring-[#FE6434] focus:border-[#FE6434] hover:border-[#FE6434]'
            disabled={isSubmitting}
          />

          <div className='flex justify-between md:justify-end mt-6'>
          <Button
              type='submit'
              variant={'plain'}
              size={'cta'}
              onClick={onClose}
              className='rounded-[50px] bg-none border-none hover:border-gray-300 text-gray ease-in-out'
            >
              Cancel
            </Button>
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





