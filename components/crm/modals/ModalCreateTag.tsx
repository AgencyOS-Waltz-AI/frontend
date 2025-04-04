'use client'

import React, { useEffect, useState } from 'react'
import { Control, FieldValues, useForm, useWatch } from 'react-hook-form'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { createTagWithLeads, getLeadsByAgencyUser } from '@/lib/crm-services'
import { getCurrentUser } from '@/app/(main)/agency/(auth)/actions'
import { Loader } from 'lucide-react'

interface CreateTagForm {
  tagName: string
  agencyUserId: string
  assignedLeads: string[]
}

interface ModalCreateTagProps {
  onClose: () => void
  onCreated?: () => Promise<void>
}

export default function ModalCreateTag({
  onClose,
  onCreated
}: ModalCreateTagProps) {
  const { control, handleSubmit, register } = useForm<CreateTagForm>({
    defaultValues: {
      tagName: '',
      assignedLeads: []
    }
  })

  const tagNameValue = useWatch({
    control,
    name: 'tagName'
  })

  const [leadOptions, setLeadOptions] = useState<
    { value: string; text: string }[]
  >([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    async function fetchLeads() {
      try {
        const currentUser = await getCurrentUser()
        const agencyUserId =
          currentUser?.data?.AgencyUser?.id ||
          '3d0b971c-fcf9-49a1-b90a-66cf092ac189'

        const response = await getLeadsByAgencyUser(agencyUserId)
        if (response && response.leads) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const options = response.leads.map((lead: any) => ({
            value: lead.userEmail || lead.leadsId,
            text: lead.userEmail || lead.firstName || lead.leadsId
          }))

          setLeadOptions(options)
        }
      } catch (error) {
        console.error('Error fetching leads:', error)
      }
    }

    fetchLeads()
  }, [])

  const onSubmit = async (data: CreateTagForm) => {
    try {
      setIsSubmitting(true)

      const currentUser = await getCurrentUser()
      const agencyUserId =
        currentUser?.data?.AgencyUser?.id ||
        '3d0b971c-fcf9-49a1-b90a-66cf092ac189'

      const payload = {
        name: data.tagName,
        agencyUserId: agencyUserId,
        emails: data.assignedLeads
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
    <Modal title='Create New Tag' onClose={onClose} className='w-[560px]'>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label className='mb-2 block text-sm font-medium text-black'>
          Tag Name
        </label>
        <input
          type='text'
          {...register('tagName', { required: true })}
          placeholder='Type tag name here'
          className='mb-4 w-full rounded border p-2 text-sm placeholder:text-neutral-500'
          disabled={isSubmitting}
        />

        <FormSelect
          id='assign-leads'
          label='Assign to leads'
          options={leadOptions}
          placeholder='Pick leads to assign'
          name='assignedLeads'
          control={control as unknown as Control<FieldValues>}
          isMulti={true}
          selectionStyle='chip'
          labelClassName='text-black text-sm font-medium'
          className='text-sm'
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
