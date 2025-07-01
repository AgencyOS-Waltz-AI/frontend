'use client'
import { ContactProfileDetailPage } from '@/components/crm/ContactProfilePage'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { getSingleLead } from '@/lib/crm-services'
import { useCRM } from '@/context/crm-context/CRMContext'
import { Lead, useLeads } from '@/hooks/business-logic-hooks/useLeads'
import { MainLoader } from '@/components/ui/loading_'

const ContactProfile = () => {
  const params = useParams()
  const { crmDispatch } = useCRM()
  const [isLoading, setIsLoading] = useState(true)
  const [leadData, setLeadData] = useState<Lead | null>(null)
  const id = Array.isArray(params.id) ? params.id[0] : params.id
  const { isLoading: leadLoading } = useLeads()
  const [isInitialLoading, setIsInitialLoading] = useState(true)

  useEffect(() => {
    const fetchLeadData = async () => {
      if (!id) return

      try {
        setIsLoading(true)
        const response = await getSingleLead(id)

        if (response) {
          setLeadData(response)

          crmDispatch({
            type: 'CONTACT_PROFILE_DETAIL_SCREEN_DATA',
            payload: {
              isContatProfileDetail: response
            }
          })
        }
      } catch (error) {
        console.error('Error fetching lead:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLeadData()
  }, [id, crmDispatch])

  useEffect(() => {
    if (!leadLoading) {
      setIsInitialLoading(false)
    }
  }, [leadLoading])

  if (isInitialLoading || isLoading) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <MainLoader />
      </div>
    )
  }

  //   if (isLoading) return <div className='flex h-full min-h-screen max-h-screen items-center justify-center'>
  //   <div className='h-10 w-10 animate-spin rounded-full border-b-2 border-blue-500'></div>
  // </div>
  if (!leadData) return <p>Lead not found</p>

  return <ContactProfileDetailPage id={id} leadData={leadData} />
}

export default ContactProfile
