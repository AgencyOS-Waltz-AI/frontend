import { getAgencyUser } from '@/app/(main)/agency/(auth)/helper'
import {
  deleteCampaign,
  getEmailCampaigns,
  updateEmailCampaign
} from '@/lib/crm-services'
import { EmailCampaignData } from '@/utils/interfaces'
import { SortingState } from '@tanstack/react-table'
import { useCallback, useEffect, useState } from 'react'
import { useToast } from '@/hooks/use-toast'
import { useCRM } from '@/context/crm-context/CRMContext'
import moment from 'moment'

export const useEmailCampaigns = (fetchAll: boolean = false) => {
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [totalResults, setTotalResults] = useState<number>(5)
  const [totalPages, setTotalPages] = useState<number>(1)
  const [sortOrder, setSortOrder] = useState<SortingState>([
    {
      desc: true,
      id: 'createdAt'
    }
  ])
  const [emailCampaigns, setEmailCampaigns] = useState<EmailCampaignData[]>([])
  const [isCampaignLoaded, setIsCampaignLoaded] = useState(false)
  const { toast } = useToast()
  const { crmState, crmDispatch } = useCRM()
  const fetchEmailCampaign = useCallback(async () => {
    try {
      setIsCampaignLoaded(true)
      const currentUser = await getAgencyUser()
      const payload = {
        agency_user_id: currentUser?.agencyUserId?.id || '',
        page: currentPage,
        items_per_page: fetchAll ? 60 : pageSize,
        sort_by: sortOrder[0]?.id || '',
        sort_order: sortOrder[0]?.desc ? 'desc' : 'asc',
        start_date: crmState.isIntitalDateFilter
          ? moment(crmState?.datePicker?.dateRange[0]?.startDate).format(
              'YYYY-MM-DDTHH:mm:ss'
            )
          : '',
        end_date: crmState.isIntitalDateFilter
          ? moment(crmState?.datePicker?.dateRange[0]?.endDate).format(
              'YYYY-MM-DDTHH:mm:ss'
            )
          : '',
        filter_field: crmState?.crm_columns_selected.map(item => item.key),
        filter_type: crmState?.crm_columns_selected[0]?.filter?.toLowerCase(),
        search: crmState?.crm_columns_selected.map(item => item.value)
      }

      const response = await getEmailCampaigns(payload)
      setIsCampaignLoaded(false)
      if(response?.event_logs && response?.campaigns){
        response?.campaigns.forEach((campaign: EmailCampaignData) => {
          /* eslint-disable @typescript-eslint/no-explicit-any */
          campaign.event_logs = response?.event_logs.filter((event: any) => event.campaignId === campaign.id)
        })
      }
      setEmailCampaigns(response?.campaigns)
      setTotalResults(response?.totalCount)
      setTotalPages(
        Math.ceil(response?.totalCount / pageSize)
      )
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setIsCampaignLoaded(false)
      console.error(`Error fetching leads: ${error.message}`)
    }
  }, [
    pageSize,
    currentPage,
    sortOrder[0]?.desc,
    crmState?.datePicker?.dateRange,
    crmState?.crm_columns_selected
  ])

  const onDeleteCampaign = async (
    id: number | string | undefined
  ): Promise<void> => {
    if (!id) {
      console.error('Invalid campaign ID')
      return
    }
    try {
      const payload: { campaign_id: number | string } = { campaign_id: id }
      const response = await deleteCampaign(payload)

      if (response) {
        toast({
          variant: 'success',
          description: 'Campaign deleted successfully',
          duration: 5000
        })
        setEmailCampaigns(prevCampaigns =>
          prevCampaigns.filter(campaign => campaign.id !== id)
        )
        crmDispatch({
          type: 'SET_IS_SHOWING_CAMPAIGN_DELETE_MODAL',
          payload: false
        })
      }
    } catch (error) {
      console.error('Error deleting campaign:', error)
    }
  }

  const onRenameCampaign = async (
    id: number | string | undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    formData: any
  ): Promise<void> => {
    try {
      const response = await updateEmailCampaign({
        campaign_id: id,
        formData: formData
      })

      if (response) {
        setEmailCampaigns(prevCampaigns =>
          prevCampaigns.map(campaign => {
            if (campaign.id === id) {
              return {
                ...campaign,
                name: formData?.name
              }
            }
            return campaign
          })
        )
        toast({
          variant: 'success',
          description: 'Campaign renamed successfully',
          duration: 5000
        })
        crmDispatch({
          type: 'SET_IS_SHOWING_CAMPAIGN_RENAME_MODAL',
          payload: false
        })
        // console.log('Campaign renamed successfully')
      }
    } catch (error) {
      console.error('Error renamed campaign:', error)
    }
  }

  useEffect(() => {
    fetchEmailCampaign()
  }, [
    currentPage,
    pageSize,
    sortOrder[0]?.desc,
    crmState?.datePicker?.dateRange,
    crmState?.crm_columns_selected
  ])

  return {
    onDeleteCampaign,
    onRenameCampaign,
    emailCampaigns,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    setSortOrder,
    sortOrder,
    isCampaignLoaded,
    totalResults
  }
}
