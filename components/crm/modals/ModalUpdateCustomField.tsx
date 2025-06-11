'use client'

import React from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'
import {
  UpdateCustomFieldPayload,
  updateCustomFields
} from '@/lib/crm-services'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { customFieldTypeOptions } from '@/utils/constants'
import { Control, FieldValues, useForm, useWatch } from 'react-hook-form'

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

  const nameValue = useWatch({
    control,
    name: 'name'
  })

  const onSubmit = async (data: UpdateCustomFieldForm) => {
    try {
      await updateCustomFields(customFieldId, data)
      onUpdated?.()
      onClose()
    } catch (error) {
      console.error('Error updating field:', error)
    }
  }

  return (
    <Modal title='Edit Custom Field' onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormSelect
          id='type'
          label='Type'
          options={customFieldTypeOptions}
          placeholder='Pick field type'
          name='type'
          disabled
          control={control as unknown as Control<FieldValues>}
          labelClassName='text-sm font-medium text-black'
          className='text-sm mb-4'
          renderSelectedValue = {(option) => (
            <div className="flex items-center gap-2">
              {option.icon && <option.icon className="h-4 w-4 text-gray-500" />}
              <span className='text-sm font-medium text-black'>{option.text}</span>
            </div>
          )}
        />

        <label className='mb-2 block text-sm font-medium text-black'>
          Field Name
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
              'Update'
            )}
          </Button>
        </div>
      </form>
    </Modal>
  )
}





