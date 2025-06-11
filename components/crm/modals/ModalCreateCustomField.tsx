'use client'

import React, { useState } from 'react'
import { Control, FieldValues, useForm, useWatch } from 'react-hook-form'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { createCustomFields } from '@/lib/crm-services'
import { Loader } from 'lucide-react'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { customFieldTypeOptions } from '@/utils/constants'
import { X } from 'lucide-react'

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
    <Modal title='Create New Custom Field' onClose={onClose} className='w-[560px]'>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label className='mb-2 block text-sm font-medium text-black'>
          Select from field type
        </label>
        <FormSelect
          id='type'
          label=''
          options={customFieldTypeOptions}
          placeholder='Dropdown'
          name='type'
          control={control as unknown as Control<FieldValues>}
          labelClassName='text-sm font-medium text-black '
          className='text-sm mb-4'
          renderSelectedValue = {(option) => (
            <div className="flex items-center gap-2">
              {option.icon && <option.icon className="h-4 w-4 text-gray-500" />}
              <span className='text-sm font-medium text-black'>{option.text}</span>
            </div>
          )}
        />

        {typeValue === 'DropDown' && (
          <>
          <div className='bg-[#F4F5F6] p-2 rounded-lg '>
            <div className='mb-2 text-[16px] text-gray-500 '>
              Please include options that will appear in the dropdown list when users make a selection
            </div>
            <div className='flex gap-2 mb-2'>
              <input
                type='text'
                value={optionInput || ''}
                onChange={(e) => setOptionInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder='Option name'
                className='w-full rounded border p-2 text-sm placeholder:text-neutral-500'
                disabled={isSubmitting}
              />
              <button
                type='button'
                onClick={handleAddOption}
                className=' rounded-[40px] bg-[#2E6CFF] px-5 py-2 text-white hover:bg-blue-600 font-medium text-sm'
              >
                Add
              </button>
            </div>
          
            {optionError && <p className="text-sm text-red-500 mt-1">{optionError}</p>}
            {options.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {options.map((opt, idx) => (
                    <div
                      key={idx}
                      className="bg-[#F4F5F6] flex items-center border border-blue-400  rounded-lg pl-2  px-1 py-1 text-sm text-blue-700 font-medium shadow-sm gap-2 justify-end-safe"
                    >
                      
                      <span >{opt}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveOption(idx)}
                        className="text-black-400 hover:text-blue-700 focus:outline-none justify-end-safe"
                      >
                      <X className='h-4 w-4 justify-end' />
                      </button>
                      </div>
                  
                  ))}
                </div>
              
            )}
          </div>
          </>
        )}

        <label className='mt-2 mb-2 block text-sm font-medium text-black'>
          Name
        </label>
        <input
          type='text'
          {...register('name', { required: true })}
          placeholder='Type field name here'
          className='mb-4 w-full rounded border p-2 text-sm placeholder:text-neutral-500'
          disabled={isSubmitting}
        />

        <label className='mb-2 block text-sm font-medium text-black'>
          Description (optional)
        </label>
        <input
          type='text'
          {...register('description', { required: true })}
          placeholder='Describe your field'
          className='mb-4 w-full rounded border p-2 text-sm placeholder:text-neutral-500'
          disabled={isSubmitting}
        />

        <div className='flex flex-row justify-end gap-2 mt-6'>
          <Button
            type='button'
            variant={'ghost'}
            size={'cta'}
            onClick={onClose}
            className='rounded-[40px] border border-[#EDEDED] bg-white text-black duration-100 ease-in-out hover:bg-gray-50 px-8 py-2 text-base font-medium'
          >
            Cancel
          </Button>
          <Button
            type='submit'
            variant={'cta'}
            size={'cta'}
            className='bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white rounded-[40px] px-8 py-2 text-base font-medium'
            disabled={isSubmitting || !nameValue?.trim() || (typeValue === 'DropDown' && options.length === 0)}
          >
            {isSubmitting ? (
              <Loader className='h-4 w-4 animate-spin' />
            ) : (
              'Create'
            )}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
