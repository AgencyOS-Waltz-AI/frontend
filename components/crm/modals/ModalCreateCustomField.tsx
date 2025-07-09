'use client'

import React, { useState } from 'react'
import { Control, FieldValues, useForm, useWatch } from 'react-hook-form'
import Button from '@/components/ui/Button'
import { createCustomFields } from '@/lib/crm-services'
import { Loader, X } from 'lucide-react'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { customFieldTypeOptions } from '@/utils/constants'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useToast } from '@/hooks/use-toast'
import { FieldType } from '@/context/crm-context/types'

// Define default system fields that should be checked against
const systemFields = ['firstName', 'lastName', 'userEmail', 'phoneNumber', "source", "tags", "createdAt"]

// Function to normalize field names for comparison (remove spaces, lowercase)
const normalizeFieldName = (name: string): string => {
  return name.toLowerCase().replace(/\s+/g, '')
}

interface CreateCustomFieldForm {
  name: string
  description: string
  type: string
  createdMethod: string
  isActive: boolean
}

interface ModalCreateCustomFieldProps {
  onClose: () => void
  onCreated?: () => Promise<void>
}

export default function ModalCreateCustomField({
  onClose,
  onCreated
}: ModalCreateCustomFieldProps) {
  const {
    control,
    handleSubmit,
    register,
    formState: { isSubmitting }
  } = useForm<CreateCustomFieldForm>({
    defaultValues: {
      name: '',
      description: '',
      type: 'String',
      createdMethod: 'Custom',
      isActive: true
    }
  })

  const nameValue = useWatch({ control, name: 'name' })
  const [optionInput, setOptionInput] = useState('')
  const typeValue = useWatch({ control, name: 'type' })

  const [options, setOptions] = useState<string[]>([])
  const [optionError, setOptionError] = useState('')
  const { crmState, crmDispatch } = useCRM()
  const { toast } = useToast()

  const removeOption = (indexToRemove: number) => {
    setOptions(options.filter((_, index) => index !== indexToRemove))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (optionInput.trim()) {
        setOptions([...options, optionInput.trim()])
        setOptionInput('')
        setOptionError('')
      }
    }
  }

  const onSubmit = async (data: CreateCustomFieldForm) => {
    try {
      
      const trimmedName = data.name.trim()
      const normalizedName = normalizeFieldName(trimmedName)
      
      // Check system fields (case-insensitive and ignoring spaces)
      const isSystemField = systemFields.some(
        field => normalizeFieldName(field) === normalizedName
      )
      
      if (isSystemField) {
        toast({
          title: `"${trimmedName}" is a system field and cannot be duplicated`,
          variant: 'destructive'
        })
        return
      }
      
      // Check existing custom fields (case-insensitive and ignoring spaces)
      const existingCustomField = crmState.customFields?.find(
        field => normalizeFieldName(field?.fieldName || '') === normalizedName
      )
      
      if (existingCustomField) {
        toast({
          title: `A field with name "${trimmedName}" already exists`,
          variant: 'destructive'
        })
        return
      }
      
      // Check dropdown options
      if (data.type === 'DropDown' && options.length === 0) {
        setOptionError('Please add at least one option for DropDown type')
        return
      }

      const payload = {
        name: trimmedName,
        description: data.description,
        type: data.type,
        created_method: data.createdMethod,
        isActive: data.isActive,
        validation: {
          options: data.type === 'DropDown' ? options : []
        }
      }
      
      // return
      await createCustomFields(payload)
      toast({
        title: 'Field created successfully',
        variant: 'success'
      })

      // Add the newly created field to the CRM state
      const newField = {
        fieldId: Date.now().toString(), // Temporary ID until refresh
        fieldType: payload.type as FieldType,
        fieldName: payload.name,
        fieldLabel: payload.name,
        fieldPlaceholder: `Enter ${payload.name}`,
        name: payload.name,
        type: payload.type,
        label: payload.name,
        placeholder: '',
        description: payload.description || '',
        createdMethod: payload.created_method,
        isActive: payload.isActive,
        validation: payload.validation
      };

      // Dispatch to update the state
      crmDispatch({ type: 'ADD_FIELD', payload: newField });

      // Then continue with closing the modal
      onCreated?.();
      onClose();
    } catch (error) {
      console.error('Error creating new field:', error)
    }
  }

  return (
    <div className='fixed inset-0 z-[999] flex items-end justify-center bg-black bg-opacity-50 md:items-center'>
      <div className='max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white p-4 sm:p-6 md:max-w-[600px] md:rounded-2xl'>
        <div className='mb-6 flex w-full items-center justify-between'>
          <h3 className='text-xl font-semibold text-gray-900'>
            Create New Field
          </h3>
          <button
            className='rounded-full p-2 hover:bg-gray-100'
            onClick={onClose}
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FormSelect
            id='type'
            label='Select from field type'
            options={customFieldTypeOptions}
            placeholder='String'
            name='type'
            control={control as unknown as Control<FieldValues>}
            labelClassName='text-sm font-medium text-[#1D2126] '
            className='outline:none border border-[#D3D6DA] text-sm placeholder:text-[#1D2126] hover:border-[#FE6434]'
          />
          <label className='mb-2 mt-2 block text-sm font-medium text-[#1D2126]'>
            Name
          </label>
          <input
            type='text'
            {...register('name', { required: true })}
            placeholder='Type field name here'
            className='mb-4 w-full rounded border border-[#D3D6DA] p-2 text-sm placeholder:text-[#1D2126] hover:border-[#FE6434] focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
            disabled={isSubmitting}
          />

          {typeValue === 'DropDown' && (
            <div className='mt-2'>
              <label className='mb-2 block text-sm font-medium text-[#1D2126]'>
                Options
              </label>
              <div className='relative'>
                <input
                  type='text'
                  value={optionInput}
                  onChange={e => setOptionInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder='Type and press Enter to add options'
                  className='mb-2 w-full rounded border border-[#D3D6DA] p-2 text-sm placeholder:text-[#1D2126] hover:border-[#FE6434] focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
                />
              </div>
              {optionError && (
                <p className='mb-2 text-sm text-red-500'>{optionError}</p>
              )}
              <div className='mb-4 flex flex-wrap gap-2'>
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
            {...register('description', { required: false })}
            placeholder='Type description here'
            rows={4}
            className='mb-4 w-full resize-none rounded border border-[#D3D6DA] p-2 text-sm placeholder:text-[#1D2126] hover:border-[#FE6434] focus:border-[#FE6434] focus:outline-none focus:ring-1 focus:ring-[#FE6434]'
            disabled={isSubmitting}
          />

          <div className='mt-6 flex justify-between gap-3 md:justify-end'>
            <Button
              type='submit'
              variant={'plain'}
              size={'cta'}
              onClick={onClose}
              className='text-gray rounded-[50px] border-none bg-none ease-in-out hover:border-gray-300'
            >
              Cancel
            </Button>
            <Button
              type='submit'
              variant={'orange'}
              size={'cta'}
              className='rounded-[50px] bg-[#FE6434] text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white'
              disabled={isSubmitting || !nameValue?.trim()}
            >
              {isSubmitting ? (
                <Loader className='h-4 w-4 animate-spin' />
              ) : (
                'Create'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
