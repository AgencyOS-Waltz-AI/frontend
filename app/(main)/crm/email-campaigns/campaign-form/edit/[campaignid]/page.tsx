'use client'
import * as React from 'react'
import { AddCompaignPage } from '@/components/crm/AddCompaignPage'
import { useCRM } from '@/context/crm-context/CRMContext'
import {
  getAgencyTagsList,
  getSingleEmailCampaign,
  updateEmailCampaign
} from '@/lib/crm-services'
import { getAgencyUser } from '@/app/(main)/agency/(auth)/helper'
import ModalCompaignSelectedTags from '@/components/crm/modals/ModalCampaignSelectTags'
import { Tag } from '@/context/crm-context/types'
import { MainLoader } from '@/components/ui/loading_'
import { toast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'
import { EmailCampaignData, TemplateDetail } from '@/utils/interfaces'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import tz from 'dayjs/plugin/timezone'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function TemplatesOverview({ params }: any) {
  const { crmState, crmDispatch } = useCRM()
  const navigate = useRouter()

  const [templateDetail, setTemplateDetail] = React.useState<TemplateDetail>({
    content: null,
    variables: null,
    contentHtml: null,
    isSentAll: false
  })
  const [isCampaginLoaded, setIsCampaginLoaded] = React.useState(false)
  React.useEffect(() => {
    onGetCampaignDetail()
  }, [])
  const [isCampaignStartModal, setIsCampaignStartModal] = React.useState(false)

  const onGetCampaignDetail = async () => {
    try {
      setIsCampaginLoaded(true)
      const currentUser = getAgencyUser()
      if (!currentUser?.agencyUserId?.id) {
        throw new Error('No agency user ID found')
      }

      const response = await getSingleEmailCampaign({
        campaign_id: params.campaignid
      })
      if (response) {
        setTemplateDetail(response)

        const payload = {
          agency_user_id: currentUser?.agencyUserId?.id,
          page: 1,
          items_per_page: 100
        }
        const response2 = await getAgencyTagsList(payload)
        if (response2) {
          crmDispatch({
            type: 'SET_TAGS_LIST',
            payload: {
              tags_list: response2.tags
            }
          })

          const selectedTags =
            response2?.tags.filter((tag: { id: string; name: string }) =>
              response?.targetAudience?.tags?.includes(tag.id)
            ) || []
          const excludeTags =
            response2?.tags?.filter((tag: { id: string; name: string }) =>
              response?.targetAudience?.exclude_tags?.includes(tag.id)
            ) || []

          crmDispatch({
            type: 'SET_CAMPAIGN_INCLUDED_TAGS',
            payload: {
              campaignIncludedTags: selectedTags
            }
          })
          crmDispatch({
            type: 'SET_CAMPAIGN_EXCLUDED_TAGS',
            payload: {
              campaignExcludedTags: excludeTags
            }
          })
        }
        setIsCampaginLoaded(false)
      }
    } catch (error) {
      console.error(error, 'error')
      setIsCampaginLoaded(false)
    }
  }

  const handleCompaign = async (formData: EmailCampaignData) => {
    try {
      // Check if at least one email or tag is selected
      const hasEmails = formData?.send_to_emails?.length > 0
      const hasTags = crmState?.campaignIncludedTags?.length > 0

      if (!hasEmails && !hasTags) {
        toast({
          title: 'Error',
          description: 'Please select at least one email or tag.',
          duration: 5000,
          className: 'border-red-500'
        })
        return
      }

      // Check for identical included/excluded tags
      const identicalTags =
        crmState?.campaignIncludedTags?.length > 0 &&
        crmState?.campaignExcludedTags?.length > 0 &&
        crmState?.campaignIncludedTags?.some((includedTag: Tag) =>
          crmState?.campaignExcludedTags?.some(
            (excludedTag: Tag) => excludedTag?.id === includedTag?.id
          )
        )

      if (identicalTags) {
        toast({
          title: 'Invalid Tag Selection',
          description:
            'The included and excluded tags lists cannot contain the same tag',
          duration: 5000,
          className: 'border-red-500',
          variant: 'destructive'
        })
        return
      }

      setIsCampaignStartModal(true)
      dayjs.extend(tz)
      dayjs.extend(utc)
      const currentUser = getAgencyUser()
      formData = {
        name: formData?.name || 'Test Campaign',
        description: 'This is a test email campaign',
        subject: formData?.subject,
        senderEmail: formData?.senderEmail || 'no-reply@email.wz.tc',
        senderName: formData.senderName,
        variables: {},
        content: templateDetail?.content || {},
        contentHtml: templateDetail?.contentHtml || {},
        scheduled: formData?.scheduled === 'send-now' ? false : true,
        scheduledAt: formData.scheduledAt
          ? dayjs.tz(formData.scheduledAt, dayjs.tz.guess()).utc().format()
          : new Date().toISOString(),
        isSentAll: templateDetail?.isSentAll || false,
        status: 'CREATED',
        numberOfEmailsOpened: 0,
        numberOfLeadsCame: 0,
        numberOfEmailsWhenSending: 0,
        campaignType: 'Email',
        targetAudience: {
          emails: formData.send_to_emails || [],
          exclude_tags:
            crmState?.campaignExcludedTags
              .map((tag: Tag) => tag?.id)
              ?.filter(e => e) || [],
          tags:
            crmState?.campaignIncludedTags
              .map((tag: Tag) => tag?.id)
              ?.filter(e => e) || [],
          exclude_emails: formData.dont_send_to_emails || []
        },
        sentAt: Date.now().toString(),
        ...(crmState?.campaignIncludedTags?.length > 0 && {
          emailCampaignTagId: crmState.campaignIncludedTags[0].id
        }),
        startDate: formData.startDate || new Date().toISOString(),
        trackClick: formData.trackClick || false,
        trackOpen: formData.trackOpen || false,
        agencyUserId: currentUser?.agencyUserId?.id,
        template_id: params.templateId
      }

      const response = await updateEmailCampaign({
        campaign_id: params.campaignid,
        formData: formData
      })
      setIsCampaignStartModal(false)
      if (response) {
        toast({
          title: 'Success',
          description: 'Campaign updated successfully!',
          duration: 4000,
          className: 'border-green-500'
        })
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
        navigate.push(`/crm/email-campaigns`)
      } else {
        toast({
          title: 'Error',
          description: response?.message || 'Failed to update the campaign',
          duration: 5000,
          className: 'border-red-500'
        })
      }

      // console.log('formData', formData)
    } catch (error) {
      console.error('Error adding contact:', {
        error,
        formData,
        timestamp: new Date().toISOString()
      })
      setIsCampaignStartModal(false)
    }
  }

  return (
    <>
      {isCampaginLoaded ? (
        <div className='flex min-h-screen items-center justify-center'>
          <MainLoader />
        </div>
      ) : (
        <AddCompaignPage
          templateDetail={templateDetail}
          onSubmit={handleCompaign}
          edit={true}
          campaignStartModal={isCampaignStartModal}
          setIsCampaignStartModal={setIsCampaignStartModal}
        />
      )}

      {crmState.isShowingCampaignTagModal && (
        <ModalCompaignSelectedTags
          tagsType={
            crmState.isCampaTagTypeModal as
              | 'SET_CAMPAIGN_INCLUDED_TAGS'
              | 'SET_CAMPAIGN_EXCLUDED_TAGS'
          }
          onClose={() => {
            crmDispatch({
              type: 'SET_CAMPAIGN_TAG_MODAL',
              payload: {
                isShowingCampaignTagModal: false,
                isCampaTagTypeModal: 'SET_CAMPAIGN_EXCLUDED_TAGS'
              }
            })
          }}
        />
      )}
    </>
  )
}
