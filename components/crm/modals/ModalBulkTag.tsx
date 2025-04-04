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
  const [tagOptions, setTagOptions] = useState<{ value: string; text: string }[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [isLeadsModalOpen, setIsLeadsModalOpen] = useState(false)

  const [action, setAction] = useState<'include' | 'exclude'>('include')
  const { toast } = useToast()

  useEffect(() => {
    async function fetchTags() {
      try {
        const currentUser = await getCurrentUser()
        const agencyUserId =
          currentUser?.data?.AgencyUser?.id || '3d0b971c-fcf9-49a1-b90a-66cf092ac189'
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

      if(isSuccess) { onBulkAction?.() }
      
      toast({
        title: isSuccess ? 'Success!' : 'Error!',
        description: response?.message,
        variant: isSuccess ? 'default' : 'destructive',
        duration: 5000,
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
      title="Bulk tag contacts"
      onClose={onClose}
      headerClassName="mb-4"
      className="w-[560px]"
    >
      <form onSubmit={onSubmit}>
        <div className="bg-white rounded-2xl flex flex-col gap-4">
          <p className="text-[#646363] text-sm font-medium leading-tight mb-2">
            Easily organize and target your audience by creating and applying tags to your contacts.
            This helps streamline your marketing efforts and ensures more personalized communication.
          </p>

          <div className="space-y-2 w-full">
            <label className="text-sm text-gray-900">Select Tag(s)</label>
            <FormSelect
              id="bulk-tag-select"
              name="assignedTags"
              control={control as unknown as Control<FieldValues>}
              options={tagOptions}
              placeholder="Select from list below"
              isMulti={true}
              selectionStyle="chip"
              labelClassName="text-sm font-medium text-gray-900"
              className='text-sm'
            />
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-[#363636] text-sm font-semibold leading-normal">
              Selected leads (emails)
            </p>
            <div className="relative w-full min-h-[48px] px-4 bg-white rounded-lg border outline-1 outline-offset-[-1px] outline-[#ededed] flex items-center flex-wrap gap-2 py-2">
              {selectedLeads.map((lead, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center rounded-full bg-[#E0F4FF] px-3 py-1 text-xs font-semibold text-[#3762D0]"
                >
                  {lead.email}
                  <X
                    className="ml-2 h-3 w-3 text-[#3762D0] cursor-pointer"
                    onClick={() => removeLead(lead.email)}
                  />
                </span>
              ))}
              <input
                type="text"
                value={emailInput}
                onChange={e => setEmailInput(e.target.value)}
                onKeyDown={handleEmailKeyDown}
                onPaste={handleEmailPaste}
                placeholder="denis@waltz-ai"
                className="flex-grow bg-white outline-none p-1 min-w-[100px] text-sm"
                disabled={isSubmitting}
              />
            </div>
            <Button
              variant="cta"
              size="cta"
              className="text-sm font-medium h-10 px-6 py-3 inline-flex justify-center items-center rounded-[40px] border outline-1 outline-offset-[-1px] outline-[#ededed] mr-auto bg-white text-[#646363] duration-100 ease-in-out hover:bg-ui-blue hover:text-white"
              onClick={handleOpenLeadsModal}
              disabled={isSubmitting}
            >
              Select From Leads Table
            </Button>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-[#363636] text-sm font-semibold leading-normal">
              Select action
            </p>
            <RadioGroup value={action} onValueChange={(val) => setAction(val as 'include' | 'exclude')}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="include" id="option-one" />
                <label className='text-sm' htmlFor="option-one">Tag selected leads</label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="exclude" id="option-two" />
                <label className='text-sm' htmlFor="option-two">Tag everyone except selected leads</label>
              </div>
            </RadioGroup>
          </div>

          <Button
            type="submit"
            variant="cta"
            size="cta"
            className="font-medium px-[25.5px] py-[14px] rounded-[32px] ml-auto mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white"
            disabled={isSubmitting || selectedTags.length === 0 || selectedLeads.length === 0}
          >
            {isSubmitting ? <Loader className="animate-spin h-4 w-4" /> : 'Apply Tag'}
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
