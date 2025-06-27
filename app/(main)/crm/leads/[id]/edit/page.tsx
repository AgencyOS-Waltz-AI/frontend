'use client'

import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { AddContactPage } from '@/components/crm/AddContactPage'
import { useCRM } from '@/context/crm-context/CRMContext'
import { getSingleLead, updateLead } from '@/lib/crm-services'
import { Lead, useLeads } from '@/hooks/business-logic-hooks/useLeads'
import { useToast } from '@/hooks/use-toast'
import { getAgencyUser } from '@/app/(main)/agency/(auth)/helper'
import { MainLoader } from '@/components/ui/loading_'

export default function EditContactPage() {
  const params = useParams()
  const router = useRouter()
  const { crmDispatch, crmState } = useCRM()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(true)
  const [leadData, setLeadData] = useState<Lead | null>(null)
  const [agencyUserId, setAgencyUserId] = useState<string>('')
  const id = Array.isArray(params.id) ? params.id[0] : params.id
  const { isLoading: leadLoading } = useLeads()
  const [isInitialLoading, setIsInitialLoading] = useState(true)


  useEffect(() => {
    const fetchData = async () => {
      try {
        const currentUser = getAgencyUser()
        if (currentUser?.success && currentUser?.agencyUserId?.id) {
          setAgencyUserId(currentUser.agencyUserId.id)
        }

        const response = await getSingleLead(id)
        if (response) {
          const leadData = response
    
          crmDispatch({
            type: 'SET_CUSTOM_FIELDS',
            payload: { custom_fields: leadData.tagAndLeads[0].formData.customFields }
          })
 
         
          const latestTagAndLead = leadData.tagAndLeads?.sort(
             // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (a: any, b: any) =>
              new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          )[0]

          const formData = latestTagAndLead?.formData || {}

          const getLatestVersion = (fieldName: string) => {
            const versions = Object.keys(formData)
              .filter(key => key.startsWith(`old_${fieldName}_v`))
              .sort((a, b) => {
                const versionA = parseInt(a.split('_v')[1])
                const versionB = parseInt(b.split('_v')[1])
                return versionB - versionA
              })

            if (versions.length > 0) {
              return formData[versions[0]]
            }

            return formData[fieldName]
          }

          const phoneNumber = formData.phoneNumber || ''
          const [areaCode, ...numberParts] = phoneNumber.split('-')

          const formattedPhoneNumber = numberParts.join('-')

          const data = {
            leadsId: leadData.leadsId || '',
            agencyId: leadData.agencyId || '',
            typeOf: leadData.typeOf || 'Lead',
            completedNoConversion: leadData.completedNoConversion || false,
            createdAt: leadData.createdAt || new Date().toISOString(),
            userEmail: leadData.userEmail || '',
            firstName: leadData.firstName || '',
            lastName: leadData.lastName || '',
            phoneNumber: formattedPhoneNumber || '',
            areaCode: areaCode || '',
            companyName: formData.companyName || '',
            zip: formData.zip || '',
            country: formData.country || '',
            state: formData.state || '',
            city: formData.city || '',
            streetAddress: formData.streetAddress || '',
            fields: formData.customFields || [],
            tagAndLeads: leadData.tagAndLeads || [],
            leadToTag: leadData.leadToTag || []
          }

          setLeadData(data)

        
          const tags = leadData.tagAndLeads
            /* eslint-disable @typescript-eslint/no-explicit-any */
            .filter((tag: any) => tag.emailCampaignTag)
            .map((tag: any) => ({
              id: tag.emailCampaignTag.id,
              name: tag.emailCampaignTag.name
            }))

          crmDispatch({
            type: 'SET_SELECTED_TAGS',
            payload: { selectedTags: tags }
          })
        } else {
          console.error('No lead data found')
          toast({
            title: 'Error',
            description: 'No lead data found',
            variant: 'destructive'
          })
        }
      } catch (error) {
        console.error('Error fetching lead data:', error)
        toast({
          title: 'Error',
          description: 'Failed to fetch lead data',
          variant: 'destructive'
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [id, crmDispatch, toast])

  useEffect(() => {
    if (!leadLoading) {
      setIsInitialLoading(false)
    }
  }, [leadLoading])

  if (isInitialLoading) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <MainLoader />
      </div>
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleUpdateContact = async (formData: any) => {
    try {
      const payload = {
        agencyUserId: agencyUserId,
        typeOf: 'Lead',
        userEmail: formData.email,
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
        tags:
          formData?.tags?.map((tag: { id: string; name: string }) => ({
            emailCampaignTagId: tag?.id,
            tagName: tag?.name
          })) || []
      }

      const response = await updateLead(id, payload)
      if (response) {
        toast({
          title: 'Success',
          description: 'Contact updated successfully',
          variant: 'default'
        })
        router.push(`/crm/leads/${id}`)
      }
    } catch (error) {
      console.error('Error updating contact:', error)
      toast({
        title: 'Error',
        description: 'Failed to update contact',
        variant: 'destructive'
      })
    }
  }

  if (isLoading) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <div className='h-32 w-32 animate-spin rounded-full border-b-2 border-t-2 border-blue-500'></div>
      </div>
    )
  }

  if (!leadData) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <div className='text-lg text-gray-600'>Lead not found</div>
      </div>
    )
  }

  let phoneNumber = leadData.phoneNumber || ''
  let areaCode = leadData.areaCode || ''
  if (phoneNumber.includes('-')) {
    ;[areaCode, phoneNumber] = phoneNumber.split('-')
  }

  const formData = {
    email: leadData.userEmail || '',
    firstName: leadData.firstName || '',
    lastName: leadData.lastName || '',
    phoneNumber: leadData.phoneNumber || '',
    companyName: leadData.companyName || '',
    zip: leadData.zip || '',
    country: leadData.country || '',
    state: leadData.state || '',
    city: leadData.city || '',
    streetAddress: leadData.streetAddress || '',
    areaCode: areaCode,
    
    tags:
      leadData.tagAndLeads
        /* eslint-disable @typescript-eslint/no-explicit-any */
        .filter((tag: any) => tag.emailCampaignTag)
        .map((tag: any) => ({
          id: tag.emailCampaignTag.id,
          name: tag.emailCampaignTag.name
        })) || []
  }

  return (
    <AddContactPage
      onSubmit={handleUpdateContact}
      onCancel={() => router.push(`/crm/leads/${id}`)}
      initialData={formData}
      isEdit={true}
      customFields={leadData.tagAndLeads[0].formData.customFields}

    />
  )
}
