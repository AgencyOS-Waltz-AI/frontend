'use client'

import React, { useState, useEffect } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader, X } from 'lucide-react'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Control, FieldValues, useForm, useWatch } from 'react-hook-form'
import { getTagsByAgencyUser } from '@/lib/crm-services'
import { getCurrentUser } from '@/app/(main)/agency/(auth)/actions'
import FormSelect from '@/components/ui/Forms/FormSelect'
import ModalLeadsTable from './ModalLeadsTable'
import { bulkAssignTagsToLeads } from '@/lib/crm-services'
import { useToast } from '@/hooks/use-toast'
// import { is } from 'date-fns/locale'

interface IModalProps {
  onClose: () => void
  onBulkAction?: () => Promise<void>
}

interface BulkTagForm {
  assignedTags: string[]
}

export interface SelectedLead {
  id: string
  email: string
}

export default function ModalBulkTag({ onClose, onBulkAction }: IModalProps) {
  const { control, handleSubmit: formHandleSubmit } = useForm<BulkTagForm>({
    defaultValues: { assignedTags: [] }
  })
  const selectedTags = useWatch({ control, name: 'assignedTags' })

  const [selectedLeads, setSelectedLeads] = useState<SelectedLead[]>([])
  const [emailInput, setEmailInput] = useState('')
  const [tagOptions, setTagOptions] = useState<
    { value: string; text: string }[]
  >([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [isLeadsModalOpen, setIsLeadsModalOpen] = useState(false)

  const [action, setAction] = useState<'include' | 'exclude'>('include')
  const { toast } = useToast()

  useEffect(() => {
    async function fetchTags() {
      try {
        const currentUser = await getCurrentUser()
        const agencyUserId =
          currentUser?.data?.AgencyUser?.id ||
          '3d0b971c-fcf9-49a1-b90a-66cf092ac189'
        const response = await getTagsByAgencyUser(agencyUserId)
        if (response && Array.isArray(response.tags)) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const mappedTags = response.tags.map((tag: any) => ({
            value: tag.id,
            text: tag.name
          }))
          setTagOptions(mappedTags)
        }
      } catch (error) {
        console.error('Error fetching tags for bulk modal:', error)
      }
    }
    fetchTags()
  }, [])

  const emailRegex = /^\S+@\S+\.\S+$/

  const handleEmailKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      const trimmed = emailInput.trim().replace(/,$/, '')
      if (emailRegex.test(trimmed)) {
        addManualLead({ id: trimmed, email: trimmed })
      }
    }
  }

  const handleEmailPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const paste = e.clipboardData.getData('Text')
    const emails = paste
      .split(/,|\s+/)
      .map(email => email.trim())
      .filter(email => emailRegex.test(email))
    emails.forEach(email => addManualLead({ id: email, email }))
  }

  const addManualLead = (lead: SelectedLead) => {
    setSelectedLeads(prev => {
      if (!prev.some(l => l.email === lead.email)) {
        return [...prev, lead]
      }
      return prev
    })
    setEmailInput('')
  }

  const removeLead = (email: string) => {
    setSelectedLeads(prev => prev.filter(lead => lead.email !== email))
  }

  const handleOpenLeadsModal = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    setIsLeadsModalOpen(true)
  }

  const handleLeadsApply = (leads: SelectedLead[]) => {
    setSelectedLeads(prev => {
      const merged = [...prev]
      leads.forEach(lead => {
        if (!merged.some(l => l.id === lead.id)) {
          merged.push(lead)
        }
      })
      return merged
    })
    setIsLeadsModalOpen(false)
  }

  const onSubmit = formHandleSubmit(async formData => {
    setIsSubmitting(true)
    try {
      const payload = {
        tag_ids: formData.assignedTags,
        emails: selectedLeads.map(lead => lead.email),
        action: action
      }
      const response = await bulkAssignTagsToLeads(payload)

      const isSuccess = response?.status === 200

      if (isSuccess) {
        onBulkAction?.()
      }

      toast({
        title: isSuccess ? 'Success!' : 'Error!',
        description: response?.message,
        variant: isSuccess ? 'default' : 'destructive',
        duration: 5000
      })
      onClose()
    } catch (error) {
      console.error('Error during bulk tag assignment:', error)
    } finally {
      setIsSubmitting(false)
    }
  })

  return (
    <Modal
      title='Bulk tag contacts'
      onClose={onClose}
      headerClassName='mb-4'
      className='w-[560px]'
    >
      <form onSubmit={onSubmit}>
        <div className='flex flex-col gap-4 rounded-2xl bg-white'>
          <p className='mb-2 text-sm font-medium leading-tight text-[#646363]'>
            Easily organize and target your audience by creating and applying
            tags to your contacts. This helps streamline your marketing efforts
            and ensures more personalized communication.
          </p>

          <div className='w-full space-y-2'>
            <label className='text-sm text-gray-900'>Select Tag(s)</label>
            <FormSelect
              id='bulk-tag-select'
              name='assignedTags'
              control={control as unknown as Control<FieldValues>}
              options={tagOptions}
              placeholder='Select from list below'
              isMulti={true}
              selectionStyle='chip'
              labelClassName='text-sm font-medium text-gray-900'
              className='text-sm'
            />
          </div>

          <div className='flex flex-col gap-2'>
            <p className='text-sm font-semibold leading-normal text-[#363636]'>
              Selected leads (emails)
            </p>
            <div className='relative flex min-h-[48px] w-full flex-wrap items-center gap-2 rounded-lg border bg-white px-4 py-2 outline-1 outline-offset-[-1px] outline-[#ededed]'>
              {selectedLeads.map((lead, idx) => (
                <span
                  key={idx}
                  className='inline-flex items-center rounded-full bg-[#E0F4FF] px-3 py-1 text-xs font-semibold text-[#3762D0]'
                >
                  {lead.email}
                  <X
                    className='ml-2 h-3 w-3 cursor-pointer text-[#3762D0]'
                    onClick={() => removeLead(lead.email)}
                  />
                </span>
              ))}
              <input
                type='text'
                value={emailInput}
                onChange={e => setEmailInput(e.target.value)}
                onKeyDown={handleEmailKeyDown}
                onPaste={handleEmailPaste}
                placeholder='denis@waltz-ai'
                className='min-w-[100px] flex-grow bg-white p-1 text-sm outline-none'
                disabled={isSubmitting}
              />
            </div>
            <Button
              variant='cta'
              size='cta'
              className='mr-auto inline-flex h-10 items-center justify-center rounded-[40px] border bg-white px-6 py-3 text-sm font-medium text-[#646363] outline-1 outline-offset-[-1px] outline-[#ededed] duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
              onClick={handleOpenLeadsModal}
              disabled={isSubmitting}
            >
              Select From Leads Table
            </Button>
          </div>

          <div className='flex flex-col gap-2'>
            <p className='text-sm font-semibold leading-normal text-[#363636]'>
              Select action
            </p>
            <RadioGroup
              value={action}
              onValueChange={val => setAction(val as 'include' | 'exclude')}
            >
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='include' id='option-one' />
                <label className='text-sm' htmlFor='option-one'>
                  Tag selected leads
                </label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='exclude' id='option-two' />
                <label className='text-sm' htmlFor='option-two'>
                  Tag everyone except selected leads
                </label>
              </div>
            </RadioGroup>
          </div>

          <Button
            type='submit'
            variant='cta'
            size='cta'
            className='ml-auto mt-6 rounded-[32px] bg-[#2E6CFF] px-[25.5px] py-[14px] font-medium text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
            disabled={
              isSubmitting ||
              selectedTags.length === 0 ||
              selectedLeads.length === 0
            }
          >
            {isSubmitting ? (
              <Loader className='h-4 w-4 animate-spin' />
            ) : (
              'Apply Tag'
            )}
          </Button>
        </div>
      </form>

      {isLeadsModalOpen && (
        <ModalLeadsTable
          initialSelectedLeads={selectedLeads}
          onClose={() => setIsLeadsModalOpen(false)}
          onApply={handleLeadsApply}
        />
      )}
    </Modal>
  )
}
