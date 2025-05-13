'use client'

import React, { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { createTagWithLeads } from '@/lib/crm-services'
import { getCurrentUser } from '@/app/(main)/agency/(auth)/actions'
import { Loader } from 'lucide-react'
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
    <Modal title='Create New Tag' onClose={onClose}>
      <form
        onSubmit={e => {
          e.stopPropagation()
          handleSubmit(onSubmit)(e)
        }}
      >
        <label className='mb-2 block text-sm font-medium text-black'>
          Tag Name
        </label>
        <input
          type='text'
          {...register('tagName', { required: true })}
          placeholder='Type tag name here'
          className='mb-4 w-full rounded border p-2 placeholder:text-neutral-500'
          disabled={isSubmitting}
        />

        <Button
          type='submit'
          variant={'cta'}
          size={'cta'}
          className='float-end mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          disabled={isSubmitting || !tagNameValue?.trim()}
        >
          {isSubmitting ? (
            <Loader className='h-4 w-4 animate-spin' />
          ) : (
            'Create'
          )}
        </Button>
      </form>
    </Modal>
  )
}
