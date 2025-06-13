'use client'

import React, { useState } from 'react'
import { Control, FieldValues, useForm, useWatch } from 'react-hook-form'
import Button from '@/components/ui/Button'
import { createCustomFields } from '@/lib/crm-services'
import { Loader, X } from 'lucide-react'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { customFieldTypeOptions } from '@/utils/constants'
import { useIsMobile } from '@/hooks/use-mobile'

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
  const { control, handleSubmit, register, formState: { isSubmitting } } = useForm<CreateCustomFieldForm>({
    defaultValues: {
      name: '',
      description: '',
      type: 'String',
      createdMethod: 'Custom',
      isActive: true
    }
  })
  const isMobile = useIsMobile()

  const nameValue = useWatch({ control, name: 'name' })

  const typeValue = useWatch({ control, name: 'type' })
  const [options, setOptions] = useState<string[]>([])
  const [optionInput, setOptionInput] = useState('')
  const [optionError, setOptionError] = useState('')

  const handleAddOption = () => {

    const  trimmed =optionInput.trim()
    if (!trimmed) {
      setOptionError('Option cannot be empty')

      return
    }

    const alreadyExists = options.some(opt => opt.toLowerCase().includes(trimmed.toLowerCase()));
    if (alreadyExists) {
      setOptionError('Option already exists');
      return;
    }
  
    setOptions([...options, trimmed])
    setOptionInput('')
    setOptionError('')
  
  }

  const handleRemoveOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddOption()
    }
  }

  const onSubmit = async (data: CreateCustomFieldForm) => {
    try {      
      if (data.type === 'DropDown' && options.length === 0) {
        setOptionError('Please add at least one option for DropDown type');
        return;
      }

      const payload = {
        name: data.name,
        description: data.description,
        type: data.type,
        created_method: data.createdMethod,
        isActive: data.isActive,
        validation: {
          options: data.type === 'DropDown' ? options : []
        }
      }

      await createCustomFields(payload)
      onCreated?.()
      onClose()
    } catch (error) {
      console.error('Error creating new field:', error)
    }
  }

  return (
    <div className='fixed inset-0 z-[999] flex items-end md:items-center justify-center bg-black bg-opacity-50'>
      <div className='w-full md:max-w-[600px] bg-white rounded-t-2xl md:rounded-2xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto'>
        <div className='flex w-full items-center justify-between mb-6'>
          <h3 className='text-xl font-semibold text-gray-900'>Create New Field</h3>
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
            className='text-sm border border-[#D3D6DA] placeholder:text-[#1D2126] hover:border-[#FE6434] outline:none'
          />

          <label className='mt-2 mb-2 block text-sm font-medium text-[#1D2126]'>
            Name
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
