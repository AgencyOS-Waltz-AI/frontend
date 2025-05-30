'use client'

import React from 'react'
import { Control, FieldValues, useForm, useWatch } from 'react-hook-form'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { createCustomFields } from '@/lib/crm-services'
import { Loader } from 'lucide-react'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { customFieldTypeOptions } from '@/utils/constants'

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

  const nameValue = useWatch({
    control,
    name: 'name'
  })

  const onSubmit = async (data: CreateCustomFieldForm) => {
    try {      
      const payload = {
        name: data.name,
        description: data.description,
        type: data.type,
        created_method: data.createdMethod,
        isActive: data.isActive,
        validation: {}
      }

      await createCustomFields(payload)
      onCreated?.()
      onClose()
    } catch (error) {
      console.error('Error creating new field:', error)
    }
  }

  return (
    <Modal title='Create New Field' onClose={onClose} className='w-[560px]'>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormSelect
          id='type'
          label='Type'
          options={customFieldTypeOptions}
          placeholder='Pick field type'
          name='type'
          control={control as unknown as Control<FieldValues>}
          labelClassName='text-sm font-medium text-black '
          className='text-sm'
        />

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
          Description
        </label>
        <input
          type='text'
          {...register('description', { required: true })}
          placeholder='Type description here'
          className='mb-4 w-full rounded border p-2 text-sm placeholder:text-neutral-500'
          disabled={isSubmitting}
        />

        <div className='flex flex-row justify-end gap-1'>
          <Button
            type='button'
            variant={'ghost'}
            size={'cta'}
            onClick={onClose}
            className='mt-6 rounded-[40px] border border-[#EDEDED] bg-white text-black duration-100 ease-in-out hover:bg-gray-50'
          >
            Cancel
          </Button>
          <Button
            type='submit'
            variant={'cta'}
            size={'cta'}
            className='float-end mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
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
    </Modal>
  )
}
