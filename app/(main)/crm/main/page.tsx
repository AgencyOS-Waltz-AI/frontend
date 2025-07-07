'use client'

import React, { useEffect, useState, useCallback } from 'react'
import { CRMHeader } from '@/components/crm/CRMHeader'
import { CRMFilter } from '@/components/crm/CRMFilter'
import { CRMMetrics } from '@/components/crm/CRMMetrics'
import { CRMTags } from '@/components/crm/CRMTags'
import { useToast } from '@/hooks/use-toast'
import { NoDataCrm } from '@/components/crm/NoDataCrm'
import UsersPage from '@/components/crm/table/columns/users'
import { AddContactPage } from '@/components/crm/AddContactPage'
import { useCRM } from '@/context/crm-context/CRMContext'
import ModalCreateEmailCampaign from '@/components/crm/modals/ModalCreateEmailCampaign'
import { useLeads } from '@/hooks/business-logic-hooks/useLeads'
import { MainLoader } from '@/components/ui/loading_'
import {
  createLeadForm,
  createLeadFormBulk,
  getFormLeadsStats,
  getUniFiedFilters,
  updateLead
} from '@/lib/crm-services'
import ModalGetCampaignName from '@/components/crm/modals/ModalGetTemplateName'
import { clearSelectedEmails } from '@/utils/utils'
import moment from 'moment'
import { getAgencyUser, getAgencyUserData } from '../../agency/(auth)/helper'
import ModalImportData from '@/components/crm/modals/ModalImportData'
import AlertBanner from '@/components/shared/AlertBanner'
import { Check } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { getAuthenticatedDomainsByAgencyId } from '@/lib/services'
import Loader from '@/components/shared/Loader/Loader'

export default function CRMPage() {
  const { crmState, crmDispatch } = useCRM()
  const { toast } = useToast()
  const [isLoading,setIsLoading] = useState(true)
  const [leads,setLeads] = useState([])
  const [agencyUserId, setAgencyUserId] = useState<string>('')
  
  // Use useLayoutEffect to set page type before useEffect hooks run
  // but after component mounts to avoid infinite updates
  React.useLayoutEffect(() => {
    if (crmState?.pageType !== 'leads') {
      crmDispatch({
        type: 'SET_PAGE_TYPE',
        payload: 'leads'
      })
    }
  }, [])


  const {  agencyUserId:userId,fetchLeads } = useLeads()
  console.log('CRM Page Render - Leads:', leads) // Debug log
  const [hasDomain, setHasDomain] = useState(false)
  const router = useRouter()

  const [initialLoad, setInitialLoad] = React.useState(true)
  const [statsLoading, setStatsLoading] = React.useState(false)
  const [selectedFile, setSelectedFile] = React.useState({
    isUploading: false,
    name: '',
    size: 0
  })
  const [stats, setStats] = React.useState({
    totalLeads: 0,
    convertedLeads: '0%',
    completedNotConvertedLeads: '0%',
    tagStats: []
  })
  const hasData = leads.length > 0

  useEffect(() => {
    const checkDomain = async () => {
      const currentUser = getAgencyUser()
      if (currentUser?.success && currentUser.agencyUserId?.agencyId) {
        setAgencyUserId(currentUser.agencyUserId.id)
        const response = await getAuthenticatedDomainsByAgencyId(
          currentUser.agencyUserId.agencyId
        )
        if (response) {
          setHasDomain(response?.success && !!response?.data)
        }
      }
    }
    checkDomain()
  }, [])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleAddContact = async (formData: any) => {
    try {
      const payload = {
        agencyUserId: agencyUserId,
        formData: {
          firstName: formData.firstName || '',
          lastName: formData.lastName || '',
          phoneNumber: formData.phoneNumber || '',
          email: formData.email || '',
          city: formData.city || '',
          companyName: formData.companyName || '',
          country: formData.country || '',
          state: formData.state || '',
          streetAddress: formData.streetAddress || '',
          customFields: formData.fields || [],
          zip: formData.zip || ''
        },
        formName: 'Manual Lead',
        typeOf: 'Lead',
        userEmail: formData.email || '',
        lpSource: 'manual-lead',
        tags:
          formData?.tags?.map((tag: { id: string; name: string }) => ({
            emailCampaignTagId: tag?.id,
            tagName: tag?.name
          })) || []
      }
      const response = await createLeadForm(payload)

      if (response) {
        fetchLeads()
        crmDispatch({ type: 'ADD_CONTACT', payload: formData })
      }
    } catch (error) {
      console.error('Error adding contact:', {
        error,
        formData,
        timestamp: new Date().toISOString()
      })
    }
  }

  const onGetStats = useCallback(async () => {
    setStatsLoading(true)
    try {
      const agencyUser = getAgencyUserData()
      const response = await getFormLeadsStats({
        agency_user_id: agencyUser?.id || '',
        start_date: moment(
          crmState?.datePicker?.dateRange[0]?.startDate
        ).format('YYYY-MM-DDTHH:mm:ss'),
        end_date: moment(crmState?.datePicker?.dateRange[0]?.endDate).format(
          'YYYY-MM-DDTHH:mm:ss'
        ),
        filter_field: crmState?.crm_columns_selected.map(item => item.key),
        filter_type: crmState?.crm_columns_selected[0]?.filter?.toLowerCase(),
        search: crmState?.crm_columns_selected.map(item => item.value)
      })
      if (response) {
        setStatsLoading(false)
        setStats(response)
      } else {
        setStatsLoading(false)
      }
    } catch (error) {
      console.error(error)
      setStatsLoading(false)
    }
  }, [
    crmState?.datePicker.isApplyFilter,
    crmState?.crm_columns_selected?.length
  ])

  useEffect(() => {
    onGetStats()
  }, [
    crmState?.datePicker.isApplyFilter,
    crmState?.crm_columns_selected?.length,
    onGetStats
  ])

  useEffect(() => {
    if (!isLoading) {
      setInitialLoad(false)
    }
  }, [isLoading])

  const onImportContactsHandler = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]
    const input = event.target
    if (file) {
      const validExtensions = /\.(csv|xlsx|xls)$/i // Regular expression for allowed file types
      if (!validExtensions.test(file.name)) {
        console.error(
          'Invalid file type. Please upload a .csv, .xlsx, or .xls file.'
        )
        alert('Invalid file type. Please upload a .csv, .xlsx, or .xls file.')
        input.value = ''
        return
      }

      const reader = new FileReader()
      reader.onload = e => {
        const binaryStr = e.target?.result
        if (typeof binaryStr === 'string') {
          setSelectedFile(prevState => ({
            ...prevState,
            name: file.name,
            size: file.size
          }))
          input.value = ''
        }
      }

      reader.readAsBinaryString(file)
    }
  }

  const onUploadHandle = async (file: File) => {
    console.log('file receieved is as ', file)
    if (!file) return
    try {
      setSelectedFile(prev => ({
        ...prev,
        isUploading: true
      }))
      const formData = new FormData()
      formData.append('file', file)
      const response = await createLeadFormBulk(formData)

      setSelectedFile(prev => ({
        ...prev,
        isUploading: false
      }))

      if (response.message.includes('submissions successfully')) {
        crmDispatch({
          type: 'SET_IMPORT_DATA_MODAL',
          payload: false
        })
        toast({
          title: 'Success',
          description: response.message,
          duration: 3000,
          className: 'border-green-500'
        })
        fetchLeads()
        onGetStats()
      } else if (response.errors) {
        console.log('response.errors is as ', response.errors.error)
        crmDispatch({
          type: 'SET_IMPORT_DATA_MODAL',
          payload: false
        })
        toast({
          title: 'Error',
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          description: response.errors.map((err: any) => err.error).join(', '),
          duration: 3000,
          className: 'border-red-500 text-white bg-red-500 z-[1000]'
        })
      }
    } catch (error) {
      setSelectedFile(prev => ({
        ...prev,
        isUploading: false
      }))
      crmDispatch({
        type: 'SET_IMPORT_DATA_MODAL',
        payload: false
      })
      // toast({
      //   title: 'Error',
      //   description: 'Something went wrong!',
      //   duration: 3000,
      //   className: 'border-red-500'
      // })
      console.error('error while bulk upload:', error)
    }
  }

  const getAllLeads = useCallback(
    async () => {
      setIsLoading(true)
      try {
        const response = await getUniFiedFilters({
          filters:[]
        })
        if (response) {
          setLeads(response.leads || [])
          setIsLoading(false)
        } else {
          setLeads([])
          setIsLoading(false)
        }
      } finally{
        setIsLoading(false)
      }
    },
    []
  )

  useEffect(() => {
    getAllLeads()
  }, [])  


  if (initialLoad) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <MainLoader />
      </div>
    )
  }

  if (crmState?.isAddingContact) {
    return (
      <AddContactPage
        onSubmit={handleAddContact}
        onCancel={() => {
          crmDispatch({ type: 'SET_IS_ADDING_CONTACT', payload: false })
        }}
      />
    )
  }

  if (!hasData && !isLoading && !statsLoading) {
    return (
      <div className='p-6'>
        {!hasDomain && (
          <AlertBanner
            message='Email features are inactive. Set up your domain to start sending.'
            buttonText='Set Up Email Domain'
            buttonLink='/settings/workspace??tab=email_configuration'
          />
        )}

        <CRMHeader
          onSendEmail={() => {
            clearSelectedEmails()
            crmDispatch({
              type: 'SET_CAMPAIGN_INCLUDED_TAGS',
              payload: {
                campaignIncludedTags: []
              }
            })
            crmDispatch({
              type: 'SET_CAMPAIGN_EXCLUDED_TAGS',
              payload: {
                campaignExcludedTags: []
              }
            })
            localStorage.setItem('massEmail', 'false')
            crmDispatch({ type: 'SET_IS_COMPAIGN_CREATE_MODAL', payload: true })
          }}
          onAddContact={() =>
            crmDispatch({ type: 'SET_IS_ADDING_CONTACT', payload: true })
          }
          onImportContacts={onImportContactsHandler}
        />

        {!hasDomain ? (
          <div className='flex min-h-[60vh] flex-col items-center justify-center py-10'>
            <Check size={64} strokeWidth={4} className='mb-2 text-[#BFC5CC]' />
            <div className='mt-6 text-center text-2xl font-bold text-[#181C32]'>
              Complete Your Setup
            </div>
            <div className='mt-2 max-w-md text-center text-base text-[#5E6278]'>
              You&rsquo;re one step away. Configure your agency&rsquo;s email to
              start sending campaigns.
            </div>
            <a
              href='/settings?tab=email_configuration'
              className='mt-6 inline-block rounded-full bg-[#FE6434] px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#FE6434]/90'
            >
              Configure Email Now
            </a>
          </div>
        ) : (
          <>
            <CRMFilter title='CRM' />
            <NoDataCrm
              onAddContact={() =>
                crmDispatch({ type: 'SET_IS_ADDING_CONTACT', payload: true })
              }
            />

            {crmState.isCompaignCreateModal && (
              <ModalCreateEmailCampaign
                onClose={() =>
                  crmDispatch({
                    type: 'SET_IS_COMPAIGN_CREATE_MODAL',
                    payload: false
                  })
                }
              />
            )}
            {crmState.isShowingTemplateNameModal && (
              <ModalGetCampaignName
                onClose={() =>
                  crmDispatch({
                    type: 'SET_IS_SHOWING_TEMPLATE_NAME_MODAL',
                    payload: false
                  })
                }
              />
            )}
            {crmState.isImportDataModal && (
              <ModalImportData
                onClose={() => {
                  crmDispatch({
                    type: 'SET_IMPORT_DATA_MODAL',
                    payload: false
                  })
                }}
                isUploading={selectedFile.isUploading}
                title='Import Contacts'
                onReceiveFile={(file: File) => onUploadHandle(file)}
              />
            )}
          </>
        )}
      </div>
    )
  }


  return (
    <div className='p-6'>
      {!hasDomain && (
        <AlertBanner
          message='Email features are inactive. Set up your domain to start sending.'
          buttonText='Set Up Email Domain'
          buttonLink='/settings/workspace??tab=email_configuration'
        />
      )}

      <CRMHeader
        onSendEmail={() => {
          clearSelectedEmails()
          crmDispatch({
            type: 'SET_CAMPAIGN_INCLUDED_TAGS',
            payload: {
              campaignIncludedTags: []
            }
          })
          crmDispatch({
            type: 'SET_CAMPAIGN_EXCLUDED_TAGS',
            payload: {
              campaignExcludedTags: []
            }
          })
          localStorage.setItem('massEmail', 'false')
          crmDispatch({ type: 'SET_IS_COMPAIGN_CREATE_MODAL', payload: true })
        }}
        onAddContact={() =>
          crmDispatch({ type: 'SET_IS_ADDING_CONTACT', payload: true })
        }
        onImportContacts={onImportContactsHandler}
      />
      <CRMFilter title='CRM' />

      {isLoading || statsLoading ? (
        <div className='flex min-h-[500px] w-full items-center justify-center'>
          <Loader />
        </div>
      ) : (
        <>
          <div className='mt-6'>
            <CRMMetrics stats={stats} />
          </div>
          <CRMTags tagStats={stats?.tagStats} loading={statsLoading} />
          <UsersPage />
        </>
      )}

      {/* {crmState.isCompaignTypeModal &&
        <ModalCompaignType
          onClose={() =>
            crmDispatch({ type: 'SET_COMPAIGN_TYPE_MODAL', payload: false })
          }
          handleSubmit={handleCompaignType}
        />
      } */}

      {crmState.isCompaignCreateModal && (
        <ModalCreateEmailCampaign
          onClose={() =>
            crmDispatch({
              type: 'SET_IS_COMPAIGN_CREATE_MODAL',
              payload: false
            })
          }
        />
      )}
      {crmState.isShowingTemplateNameModal && (
        <ModalGetCampaignName
          onClose={() =>
            crmDispatch({
              type: 'SET_IS_SHOWING_TEMPLATE_NAME_MODAL',
              payload: false
            })
          }
        />
      )}
      {crmState.isImportDataModal && (
        <ModalImportData
          onClose={() => {
            crmDispatch({
              type: 'SET_IMPORT_DATA_MODAL',
              payload: false
            })
          }}
          isUploading={selectedFile.isUploading}
          title='Import Contacts'
          onReceiveFile={(file: File) => onUploadHandle(file)}
        />
      )}
    </div>
  )
}
