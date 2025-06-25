'use client'

import * as React from 'react'
import { Search, Sparkles, X } from 'lucide-react'
import { InputShadcnui } from '@/components/ui/InputShadcnui'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import TemplateCard from '@/components/crm/cards/templates'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useEmailCampaignTemplates } from '@/hooks/business-logic-hooks/useEmailCampaignTemplate'
import { MainLoader } from '@/components/ui/loading_'
import { TemplateBuildType } from '@/context/crm-context/types'
import { NoAITemplate } from '@/components/crm/NoAITemplate'
import Button from '@/components/ui/Button'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

interface EmailCampaignModalProps {
  open: boolean
  onClose: () => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSelect: (template: any) => void
}

export default function EmailCampaignModal({
  open,
  onClose,
  onSelect
}: EmailCampaignModalProps) {
  const { crmDispatch } = useCRM()
  const router = useRouter()

  const {
    templates,
    setTemplates,
    searchString,
    setSearchString,
    templateType,
    setTemplateType,
    isTemplatesLoaded
  } = useEmailCampaignTemplates()

  const campaign_list = [
    {
      value: TemplateBuildType.SCRATCH,
      name: 'From Scratch'
    },
    {
      value: TemplateBuildType.AI_COPILOT,
      name: 'With Walter AI'
    },
    {
      value: 'all',
      name: 'All'
    }
  ]

  const handleNavigateFromAI = () => {
    crmDispatch({
      type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
      payload: TemplateBuildType.AI_COPILOT
    })
    crmDispatch({ type: 'SET_IS_SHOWING_COPILOT_SIDEBAR', payload: true })
    router.push('/crm/email-campaigns/templates')
    onClose()
  }

  if (!open) return null

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
      <div className='max-h-[90vh] w-[1288px] overflow-y-auto rounded-[16px] bg-white p-6'>
        <div className='flex items-center justify-between'>
          <h2 className='text-2xl font-semibold'>Select template</h2>
          <button
            onClick={onClose}
            className='rounded-full p-2 hover:bg-gray-100'
            type='button'
          >
            <X className='h-5 w-5' />
          </button>
        </div>
        <p className='mt-2 text-gray-600'>
          Select an email template to use as is or create with Walter. You can
          also start from scratch.
        </p>

        <div className='mt-6'>
          <div className='flex items-center gap-3'>
            <div className='relative w-64 md:w-72'>
              <Search className='absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400' />
              <InputShadcnui
                type='text'
                placeholder='Search by template'
                value={searchString}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSearchString?.(e.target.value)
                }
                className='h-10 rounded-3xl border-gray-200 pl-10 placeholder-[#646363] focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0'
              />
            </div>
            <Select
              defaultValue={campaign_list[2].value}
              value={templateType}
              onValueChange={value => {
                setTemplateType(value)
                setTemplates([])
              }}
            >
              <SelectTrigger className='w-[240px]'>
                <SelectValue placeholder='Select campaign type' />
              </SelectTrigger>
              <SelectContent>
                {campaign_list.map(value => (
                  <SelectItem key={value.value} value={value.value}>
                    {value.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              onClick={handleNavigateFromAI}
              className='ml-auto flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#2E6CFF,#5A41E1,#C140D1)] px-6 py-2 font-medium text-white shadow-md transition hover:opacity-90'
            >
              <Sparkles className='h-4 w-4' />
              AI Campaign
            </Button>
          </div>

          {isTemplatesLoaded && (
            <div className='flex min-h-[300px] items-center justify-center'>
              <MainLoader />
            </div>
          )}

          {!isTemplatesLoaded &&
            templates?.length === 0 &&
            templateType === TemplateBuildType.AI_COPILOT && (
              <NoAITemplate onAdd={handleNavigateFromAI} />
            )}

          {!isTemplatesLoaded && (
            <div className='mt-5 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
              {!(isTemplatesLoaded && templates.length === 0) &&
                templateType !== TemplateBuildType.AI_COPILOT && (
                  <div
                    onClick={() => {
                      crmDispatch({
                        type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
                        payload: TemplateBuildType.SCRATCH
                      })
                      router.push('/crm/email-campaigns/templates')
                    }}
                    className='flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-lg border border-[#EDEDED] text-center transition-colors hover:border-blue-400'
                  >
                    <Image
                      src='/images/add-circle.svg'
                      alt='Start From Scratch'
                      className='h-9 w-9'
                      width={9}
                      height={9}
                    />
                    <div className='mt-3 text-sm font-semibold text-[#646363] md:text-base xl:text-lg'>
                      Start From Scratch
                    </div>
                  </div>
                )}

              {templates?.map((template, index) => (
                <div
                  key={index}
                  className='group relative'
                  onClick={() => onSelect(template)}
                >
                  <TemplateCard
                    imageUrl={template?.image || ''}
                    title={template?.name || ''}
                    id={template.id}
                    data={template}
                    setSelectedTemplate={() => onSelect(template)}
                    hideActions={true}
                  />
                  <div className='absolute inset-0 flex items-center justify-center rounded-lg bg-black/5 opacity-0 transition-opacity group-hover:opacity-100'>
                    <div className='flex gap-2'>
                      <Button className='rounded-full bg-[#FE6434] px-4 text-white'>
                        Apply
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
