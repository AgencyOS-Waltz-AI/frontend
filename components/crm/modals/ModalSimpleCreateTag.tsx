'use client'

import React, { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { createTagWithLeads } from '@/lib/crm-services'
import { Loader, X } from 'lucide-react'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'

interface CreateTagForm {
  tagName: string
  agencyUserId: string
  assignedLeads: string[]
}

interface ModalCreateTagProps {
  onClose: () => void
  onCreated?: () => Promise<void>
}

export default function ModalSimpleCreateTag({
  onClose,
  onCreated
}: ModalCreateTagProps) {
  const { control, handleSubmit, register } = useForm<CreateTagForm>({
    defaultValues: {
      tagName: ''
    }
  })

  const tagNameValue = useWatch({
    control,
    name: 'tagName'
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = async (data: CreateTagForm) => {
    try {
      setIsSubmitting(true)

      const agencyUser = getAgencyUserData()
      const agencyUserId = agencyUser?.id

      const payload = {
        name: data.tagName,
        agencyUserId: agencyUserId,
        emails: []
      }

      await createTagWithLeads(payload)
      onCreated?.()
      onClose()
    } catch (error) {
      console.error('Error creating tag with leads:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='fixed inset-0 z-[999] flex items-end md:items-center justify-center bg-black bg-opacity-50'>
      <div className='w-full md:max-w-[600px] bg-white rounded-t-2xl md:rounded-2xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto'>
        <div className='flex w-full items-center justify-between mb-6'>
          <h3 className='text-xl font-semibold text-gray-900'>Create New Tag</h3>
          <button 
            className='rounded-full p-2 hover:bg-gray-100'
            onClick={onClose}
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>
        
        <form
          onSubmit={e => {
            e.stopPropagation()
            handleSubmit(onSubmit)(e)
          }}
        >
          <label className='mb-2 block text-sm font-medium text-[#1D2126]'>
            Tag Name
          </label>
          <input
            type='text'
            {...register('tagName', { required: true })}
            placeholder='Type tag name here'
            className='mb-4 w-full rounded border border-[#D3D6DA] p-2 placeholder:text-[#9BA2AB] focus:border-[#FE6434] focus:outline-none'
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
              disabled={isSubmitting || !tagNameValue?.trim()}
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
