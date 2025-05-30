'use client'

import * as React from 'react'
import { useState } from 'react'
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'

interface EmailCampaignModalProps {
  open: boolean
  onClose: () => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSelect: (template: any) => void
}

export default function EmailCampaignModal({ open, onClose, onSelect }: EmailCampaignModalProps) {
  const { crmState, crmDispatch } = useCRM()
  const [id, setId] = useState<string>('')

  const {
    templates,
    setTemplates,
    searchString,
    setSearchString,
    templateType,
    setTemplateType,
    currentPage,
    setCurrentPage,
    totalPages,
    isTemplatesLoaded
  } = useEmailCampaignTemplates()
  console.log('templates: ', templates)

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
      value: "all",
      name: 'All'
    }
  ]

  const handleNavigateFromAI = () => {
    crmDispatch({
      type: 'SET_IS_SHOWING_TEMPLATE_NAME_MODAL',
      payload: true
    })
    crmDispatch({
      type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
      payload: TemplateBuildType.AI_COPILOT
    })
    crmDispatch({ type: 'SET_IS_SHOWING_COPILOT_SIDEBAR', payload: true })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[80vw] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-semibold">Select template</DialogTitle>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="text-gray-600 mt-2">
            Select an email template to use as is or create with Walter. You can also start from scratch.
          </p>
        </DialogHeader>

        <div className="mt-6">
          <div className="flex items-center gap-3">
            <div className="relative w-64 md:w-72">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <InputShadcnui
                type="text"
                placeholder="Search by template"
                value={searchString}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchString?.(e.target.value)}
                className="h-10 rounded-3xl border-gray-200 pl-10 placeholder-[#646363] focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0"
              />
            </div>
            <Select
              defaultValue={campaign_list[2].value}
              value={templateType}
              onValueChange={value => {
                setTemplateType(value)
                setTemplates([])
                setCurrentPage(1)
              }}
            >
              <SelectTrigger className="w-[240px]">
                <SelectValue placeholder="Select campaign type" />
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
              className="flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#2E6CFF,#5A41E1,#C140D1)] px-6 py-2 font-medium text-white shadow-md transition hover:opacity-90 ml-auto"
            >
              <Sparkles className="h-4 w-4" />
              AI Campaign
            </Button>
          </div>

          {isTemplatesLoaded && currentPage === 1 && (
            <div className="flex min-h-[300px] items-center justify-center">
              <MainLoader />
            </div>
          )}

          {!isTemplatesLoaded && templates.length === 0 && templateType === TemplateBuildType.AI_COPILOT && (
            <NoAITemplate onAdd={handleNavigateFromAI} />
          )}

          <div className="mt-5 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {!(isTemplatesLoaded && templates.length === 0) && templateType !== TemplateBuildType.AI_COPILOT && (
              <div
                onClick={() => {
                  crmDispatch({
                    type: 'SET_IS_SHOWING_COPILOT_SIDEBAR',
                    payload: false
                  })
                  crmDispatch({
                    type: 'SET_IS_SHOWING_TEMPLATE_NAME_MODAL',
                    payload: true
                  })
                  crmDispatch({
                    type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
                    payload: TemplateBuildType.SCRATCH
                  })
                }}
                className="flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-lg border border-[#EDEDED] text-center hover:border-blue-400 transition-colors"
              >
                <img
                  src="/images/add-circle.svg"
                  alt="Start From Scratch"
                  className="h-9 w-9"
                />
                <div className="text-sm font-semibold text-[#646363] md:text-base xl:text-lg mt-3">
                  Start From Scratch
                </div>
              </div>
            )}

            {templates?.map((template, index) => (
              <div 
                key={index}
                className="relative group"
                onClick={() => onSelect(template)}
              >
                <TemplateCard
                  imageUrl={template?.image || ''}
                  title={template?.name || ''}
                  id={template.id}
                  setId={setId}
                  data={template}
                  setSelectedTemplate={() => onSelect(template)}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/5 rounded-lg">
                  <div className="flex gap-2">
                    <Button className="rounded-full px-4">Preview</Button>
                    <Button className="rounded-full px-4 bg-blue-600 text-white">Apply</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {totalPages > currentPage && (
            <div className="mt-10 flex items-center justify-center">
              <Button
                disabled={isTemplatesLoaded}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="flex h-[40px] items-center justify-center gap-[8px] rounded-[48px] bg-[#2E6CFF] px-4 py-3 text-white hover:bg-[#2E6CFF]/90"
              >
                Load More
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}