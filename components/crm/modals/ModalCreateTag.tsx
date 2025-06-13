'use client'

import React, { useEffect, useState } from 'react'
import { Control, FieldValues, useForm, useWatch } from 'react-hook-form'
import Button from '@/components/ui/Button'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { createTagWithLeads, getLeadsByAgencyUser } from '@/lib/crm-services'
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

export default function ModalCreateTag({ onClose, onCreated }: ModalCreateTagProps) {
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

  const [leadOptions, setLeadOptions] = useState<{ value: string; text: string }[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    async function fetchLeads() {
      try {
        const currentUser = getAgencyUserData()
        const agencyUserId = currentUser?.id || ""
        const response = await getLeadsByAgencyUser(agencyUserId)
        if (response && response.leads) {
          // const options = response.leads.map((lead: any) => ({
          const options = response.leads.map((lead: { userEmail?: string; leadsId: string; firstName?: string }) => ({
            value: lead.userEmail|| lead.leadsId,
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
      const currentUser = getAgencyUserData()
      const agencyUserId = currentUser?.id || ""
      
      const payload = {
        name: data.tagName,
        agencyUserId: agencyUserId,
        emails: data.assignedLeads || []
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
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="block text-sm font-medium mb-2 text-[#1D2126]">Tag Name</label>
          <input
            type="text"
            {...register('tagName', { required: true })}
            placeholder="Type tag name here"
            className="mb-4 w-full rounded border border-[#D3D6DA] p-2 placeholder:text-[#9BA2AB] text-sm focus:outline-none focus:ring-1 focus:ring-[#FE6434] focus:border-[#FE6434] hover:border-[#FE6434]"
            disabled={isSubmitting}
          />

          <FormSelect
            id="assign-leads"
            label="Assign to leads"
            options={leadOptions}
            placeholder="Pick leads to assign"
            name="assignedLeads"
            control={control as unknown as Control<FieldValues>}
            isMulti={true}
            selectionStyle="chip"
            labelClassName="text-black text-sm font-medium text-[#1D2126]"
            className='text-sm placeholder:text-[#9BA2AB] text-black focus:outline-none focus:ring-2 focus:ring-[#FE6434] focus:border-[#FE6434] hover:border-[#FE6434]'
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
              type="submit"
              variant={'cta'}
              size={'cta'}
              className="rounded-[50px] bg-[#FE6434] text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white"
              disabled={isSubmitting || !tagNameValue?.trim()}
            >
              {isSubmitting ? <Loader className="animate-spin h-4 w-4" /> : 'Create'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
