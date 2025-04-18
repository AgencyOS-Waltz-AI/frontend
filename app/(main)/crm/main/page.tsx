'use client'

import React, { useEffect } from 'react'
import { CRMHeader } from '@/components/crm/CRMHeader'
import { CRMFilter } from '@/components/crm/CRMFilter'
import { CRMMetrics } from '@/components/crm/CRMMetrics'
import { CRMTags } from '@/components/crm/CRMTags'

import { NoDataCrm } from '@/components/crm/NoDataCrm'
import UsersPage from '@/components/crm/table/columns/users'
import { AddContactPage } from '@/components/crm/AddContactPage'
import { useCRM } from '@/context/crm-context/CRMContext'
import ModalCreateEmailCampaign from '@/components/crm/modals/ModalCreateEmailCampaign'
import { useLeads } from '@/hooks/business-logic-hooks/useLeads'
import { createLeadForm, getFormLeadsStats } from '@/lib/crm-services'
import ModalGetCampaignName from '@/components/crm/modals/ModalGetTemplateName'
import { clearSelectedEmails } from '@/utils/utils'
import moment from 'moment'
import { getAgencyUser } from '../../agency/(auth)/actions'

export default function CRMPage() {
  const { crmState, crmDispatch } = useCRM()
  const { leads, agencyUserId, isLoading } = useLeads()
  const [initialLoad, setInitialLoad] = React.useState(true)
  const [statsLoading, setStatsLoading] = React.useState(false)
  const [stats, setStats] = React.useState({
    totalLeads: 0,
    convertedLeads: '0%',
    completedNotConvertedLeads: '0%',
    tagStats: []
  })
  const hasData = leads.length > 0

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleAddContact = async (formData: any) => {
    // console.log('formData', formData)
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
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        tags: formData?.tags?.map((tag: any) => ({
          emailCampaignTagId: tag?.id,
          tagName: tag?.name
        })) || []
      }
      const response = await createLeadForm(payload)

      if (response) {
        crmDispatch({ type: 'ADD_CONTACT', payload: formData })
      }
      // console.log('formData', formData)
    } catch (error) {
      console.error('Error adding contact:', {
        error,
        formData,
        timestamp: new Date().toISOString()
      })
    }
  }

  useEffect(() => {
    const onGetStats = async () => {
    try {
        setStatsLoading(true)
        const currentUser = await getAgencyUser()
        const response = await getFormLeadsStats({
          agency_user_id: currentUser?.agencyUserId?.id || '',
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
        console.log(error)
        setStatsLoading(false)
      }
    }
    onGetStats()
  }, [
    crmState?.datePicker.isApplyFilter,
    crmState?.crm_columns_selected?.length
  ])

  React.useEffect(() => {
    if (!isLoading) {
      setInitialLoad(false)
    }
  }, [isLoading])

  if (initialLoad) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <div className='h-32 w-32 animate-spin rounded-full border-b-2 border-t-2 border-blue-500'></div>
      </div>
    )
  }

  if (crmState?.isAddingContact) {
    return (
      <AddContactPage
        onSubmit={handleAddContact}
        onCancel={() =>
          crmDispatch({ type: 'SET_IS_ADDING_CONTACT', payload: false })
        }
      />
    )
  }

  if (!hasData && !isLoading && !statsLoading) {
    return (
      <div className='p-6'>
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
        />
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
      </div>
    )
  }

  return (
    <div className='p-6'>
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
      />
      <CRMFilter title='CRM' />

      {isLoading || statsLoading ? (
        <div className='flex justify-center items-center w-full min-h-[500px]'>
          <div className='h-16 w-16 animate-spin rounded-full border-b-2 border-t-2 border-blue-500'></div>
        </div>
      ) : (
        <>
          <div className='mt-6'>
            <CRMMetrics stats={stats}/>
          </div>
          <CRMTags 
            tagStats={stats?.tagStats}
            loading={statsLoading}
          />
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
    </div>
  )
}
