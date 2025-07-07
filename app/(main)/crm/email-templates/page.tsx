'use client'
import * as React from 'react'
import Button from '@/components/ui/Button'
import { useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import { InputShadcnui } from '@/components/ui/InputShadcnui'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import TemplateCard from '@/components/crm/cards/templates'
import Link from 'next/link'
import Image from 'next/image'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useEmailCampaignTemplates } from '@/hooks/business-logic-hooks/useEmailCampaignTemplate'
import ModalGetTemplateName from '@/components/crm/modals/ModalGetTemplateName'
import { MainLoader } from '@/components/ui/loading_'
import ModalDelete from '@/components/crm/modals/ModalDelete'
import ModalRename from '@/components/crm/modals/ModalRename'
import { TemplateBuildType } from '@/context/crm-context/types'
import { NoAITemplate } from '@/components/crm/NoAITemplate'

interface UpdateTemplatePayload {
    agencyUserId: string
    name?: string
    subject?: string
    variables?: Record<string, unknown>
    content?: string | Record<string, unknown>
    type?: 'SCRATCH'
}

interface Template {
    id: string
    name: string
    subject: string
    type: string
    createdAt: string
    updatedAt: string
    agencyUserId?: string
    content?: Record<string, unknown>
    variables?: Record<string, unknown>
    image?: string // Ensure image field exists or add a placeholder
}

export default function TemplatesOverview() {
    const { crmState, crmDispatch } = useCRM()

    const [id, setId] = useState<string>('')
    const [selectedTemplate, setSelectedTemplate] =
        useState<UpdateTemplatePayload>()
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
        isTemplatesLoaded,
        onDeleteTemplate,
        onRenameTemplate
    }: {
        templates: Template[]
        setTemplates: React.Dispatch<React.SetStateAction<Template[]>>
        searchString: string
        setSearchString: React.Dispatch<React.SetStateAction<string>>
        templateType: string
        setTemplateType: React.Dispatch<React.SetStateAction<string>>
        currentPage: number
        setCurrentPage: React.Dispatch<React.SetStateAction<number>>
        pageSize: number
        setPageSize: React.Dispatch<React.SetStateAction<number>>
        totalPages: number
        isTemplatesLoaded: boolean
        onDeleteTemplate: (id: number | string | undefined) => Promise<void>
        onRenameTemplate: (
            id: number | string,
            formData: {
                agencyUserId: string
                name?: string
                subject?: string
                variables?: Record<string, unknown>
                content?: string | Record<string, unknown>
                type?: 'SCRATCH'
            }
        ) => Promise<void>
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
        <>
            {crmState.isShowingTemplateDeleteModal && (
                <ModalDelete
                    onClose={() =>
                        crmDispatch({
                            type: 'SET_IS_SHOWING_TEMPLATE_DELETE_MODAL',
                            payload: false
                        })
                    }
                    handleSubmit={() => {
                        onDeleteTemplate(id)
                    }}
                    title='Template'
                />
            )}
            {crmState.isShowingTemplateRenameModal && (
                <ModalRename
                    onClose={() =>
                        crmDispatch({
                            type: 'SET_IS_SHOWING_TEMPLATE_RENAME_MODAL',
                            payload: false
                        })
                    }
                    handleSubmit={value => {
                        onRenameTemplate(id, {
                            agencyUserId: selectedTemplate?.agencyUserId || '',
                            content: selectedTemplate?.content,
                            variables: selectedTemplate?.variables,
                            type: selectedTemplate?.type,
                            name: value
                        })
                    }}
                    title='Template'
                    label='Template Name'
                    name={id}
                    placeholder='Template Name'
                />
            )}
            <div className='w-full px-[30px] py-8'>
                <div className='flex flex-col md:flex-row md:items-center md:justify-between border-b border-ui-semiGray pb-8 gap-4'>
                    <div className='flex items-center space-x-2 justify-between w-full'>
                        <div>
                            <p className='text-2xl font-semibold'>Email Templates</p>
                            <p className='font-inter font-normal text-[14px] leading-[22px] text-[#5C6167]'>Create, manage, and organize email templates to streamline your campaigns, journeys and engage your audience effectively. </p>
                        </div>
                        <div className='mt-0.5 rounded-md px-3 py-0.5 text-sm text-[#002E66] lg:rounded-xl lg:text-sm'>
                            <Button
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
                                        type: 'FROM_TEMPLATE_PAGE',
                                        payload: true
                                    })
                                    crmDispatch({
                                        type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
                                        payload: TemplateBuildType.SCRATCH
                                    })
                                }}
                                variant='orange'
                                className='flex h-[40px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[48px] bg-[#FE6434] px-4 py-3 text-white hover:bg-[#FE6434]/90'
                            >
                                Create Template
                            </Button>
                        </div>
                    </div>
                </div>
                <div>
                    <div>
                        <div className='mt-6 flex items-center gap-3'>
                            <div className='relative w-64 md:w-72'>
                                <Search className='absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400' />
                                <InputShadcnui
                                    type='text'
                                    name='search'
                                    id='search-input'
                                    placeholder='Search by template'
                                    value={searchString}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                        setSearchString?.(e.target.value)
                                    }}
                                    className='h-10 rounded-3xl border-[#D3D6DA] pl-10 placeholder-[#646363] focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0'
                                />
                            </div>
                        </div>

                        {isTemplatesLoaded && currentPage === 1 && (
                            <div className='flex min-h-screen items-center justify-center'>
                                <MainLoader />
                            </div>
                        )}

                        {!isTemplatesLoaded && templates.length === 0 && templateType === TemplateBuildType.AI_COPILOT &&
                            <NoAITemplate onAdd={handleNavigateFromAI} />
                        }

                        <div className='mt-5 grid gap-5 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5'>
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
                                        localStorage.setItem("fromTempalatePage", "true")
                                    }}
                                    className='flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-lg border border-[#EDEDED] text-center'
                                >
                                    <Image
                                        src='/images/add-circle.svg'
                                        alt='Waltz AI'
                                        className='h-9 w-9'
                                        width={9}
                                        height={9}
                                        style={{ filter: "invert(45%) sepia(99%) saturate(1639%) hue-rotate(346deg) brightness(101%) contrast(101%)" }}
                                    />

                                    <div className='text-sm font-semibold text-[#646363] md:text-base xl:text-lg'>
                                        Start From Scratch
                                    </div>
                                </div>
                            )}

                            {templates?.map((item, index) => (
                                <TemplateCard
                                    key={index}
                                    imageUrl={item?.image || ''}
                                    title={item?.name || ''}
                                    id={item.id}
                                    setId={setId}
                                    setSelectedTemplate={setSelectedTemplate}
                                    data={item}
                                    templatePage={true}
                                />
                            ))}
                        </div>

                        {totalPages > currentPage && (
                            <div className='mt-10 flex items-center justify-center'>
                                <Button
                                    disabled={isTemplatesLoaded}
                                    onClick={() => {
                                        setCurrentPage(currentPage + 1)
                                    }}
                                    className='flex h-[40px] items-center justify-center gap-[8px] rounded-[48px] bg-[#FE6434] px-4 py-3 text-white hover:bg-[#FE6434]/90'
                                >
                                    Load More
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {crmState.isShowingTemplateNameModal && (
                <ModalGetTemplateName
                    title="Template Name"
                    onClose={() => {
                        crmDispatch({
                            type: 'SET_IS_SHOWING_TEMPLATE_NAME_MODAL',
                            payload: false
                        })
                    }}
                />
            )}
        </>
    )
}
