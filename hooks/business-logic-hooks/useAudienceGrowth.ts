import { getAgencyUser } from '@/app/(main)/agency/(auth)/actions'
import { useCRM } from '@/context/crm-context/CRMContext'
import { getAudienceGrowth } from '@/lib/crm-services'
import moment from 'moment'
import { useCallback, useEffect, useState } from 'react'

interface AudienceData {
  total_count: number
  growth_percentage: number
  audience_counts: Array<{
    date: string
    count: number
  }>
}

export const useAudienceGrowth = () => {
  const [audienceData, setAudienceData] = useState<AudienceData | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [agencyUserId, setAgencyUserId] = useState<string>('')
  const { crmState } = useCRM()

  const fetchAudienceGrowth = useCallback(async () => {
    try {
      const currentUser = await getAgencyUser()
      if (!currentUser?.agencyUserId?.id) {
        throw new Error('No agency user ID found')
      }
      setAgencyUserId(currentUser.agencyUserId.id)
      setIsLoading(true)

      // Format dates properly for the API
      const startDate = crmState?.datePicker?.dateRange[0]?.startDate
      const endDate = crmState?.datePicker?.dateRange[0]?.endDate

      const response = await getAudienceGrowth({
        agency_user_id: currentUser.agencyUserId.id,
        start_date: startDate
          ? moment(startDate).format('YYYY-MM-DDT00:00:00')
          : undefined,
        end_date: endDate
          ? moment(endDate).format('YYYY-MM-DDT00:00:00')
          : undefined
      })

      setAudienceData(response)
    } catch (error) {
      console.error('Error fetching audience growth:', error)
      setAudienceData(null)
    } finally {
      setIsLoading(false)
    }
  }, [/*crmState?.datePicker?.dateRange*/ crmState?.datePicker.isApplyFilter])

  useEffect(() => {
    fetchAudienceGrowth()
  }, [fetchAudienceGrowth])

  return {
    audienceData,
    isLoading,
    agencyUserId
  }
}
