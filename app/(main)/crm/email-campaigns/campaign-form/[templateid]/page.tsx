'use client'
import * as React from 'react'
import { AddCompaignPage } from '@/components/crm/AddCompaignPage'
import { useCRM } from '@/context/crm-context/CRMContext'
import ModalStartCompaign from '@/components/crm/modals/ModalStartCompaign'
import { useRouter } from 'next/navigation'
import ModalSuccessCompaign from '@/components/crm/modals/ModalCompaignSuccess'
import Button from '@/components/ui/Button'
import {
  getAgencyTagsList,
  getSingleEmailCampaignTemplates,
  sendBulkEmails
} from '@/lib/crm-services'
import { getAgencyUser } from '@/app/(main)/agency/(auth)/helper'
import ModalCompaignSelectedTags from '@/components/crm/modals/ModalCampaignSelectTags'
import { Tag } from '@/context/crm-context/types'
import moment from 'moment'
import { clearSelectedEmails, exportEmailHtml } from '@/utils/utils'
import { toast } from '@/hooks/use-toast'
import Link from 'next/link'
import { EmailCampaignData, TemplateDetail } from '@/utils/interfaces'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import tz from 'dayjs/plugin/timezone'
import { useIsMobile } from '@/hooks/use-mobile'
import BackDrop from '@/components/ui/BackDrop'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function TemplatesOverview({ params }: any) {
  const { crmState, crmDispatch } = useCRM()
  const navigate = useRouter()
  const isMobile = useIsMobile()
  const [formData, setFormData] = React.useState<EmailCampaignData>()
  const [__html, setHtml] = React.useState('')
  const [templateDetail, setTemplateDetail] = React.useState<TemplateDetail>({
    content: null,
    variables: null,
    contentHtml: null
  })
  const [isCampaignStartModal, setIsCampaignStartModal] = React.useState(false)
  React.useEffect(() => {
    onGetTemplateDetail()
    onGetTagsList()
  }, [])

  const onGetTagsList = async () => {
    const currentUser = getAgencyUser()
    if (!currentUser?.agencyUserId?.id) {
      throw new Error('No agency user ID found')
    }
    const payload = {
      agency_user_id: currentUser?.agencyUserId?.id,
      page: 1,
      items_per_page: 100
    }
    const response = await getAgencyTagsList(payload)

    if (response) {
      crmDispatch({
        type: 'SET_TAGS_LIST',
        payload: {
          tags_list: response?.tags || []
        }
      })
    }
  }

  const onGetTemplateDetail = async () => {
    const response = await getSingleEmailCampaignTemplates({
      id: params.templateid
    })

    const content =
      response?.content === 'string'
        ? JSON.parse(response?.content)
        : response?.content

    const contentHtml =
      response?.contentHtml === 'string'
        ? JSON.parse(response?.contentHtml)
        : response?.contentHtml

    const html =
      (content?.css &&
        content?.html &&
        exportEmailHtml(JSON.parse(content?.html), JSON.parse(content?.css))) ||
      (contentHtml?.html && JSON.parse(contentHtml?.html))
    setHtml(html)
    setTemplateDetail(response)
  }

  // const handleRequestMoreEmails = async (formData: EmailCampaignData) => {
  //   try {
  //     const currentUser = await getAgencyUser()
  //     const content =
  //       templateDetail?.content === 'string'
  //         ? JSON.parse(templateDetail?.content)
  //         : templateDetail?.content
  //     formData = {
  //       name: formData?.name || 'Test Campaign',
  //       description: 'This is a test email campaign',
  //       subject: formData?.subject,
  //       senderEmail: 'no-reply@email.wz.tc',
  //       senderName: formData.senderName || 'test',
  //       variables: {},
  //       contentHtml: {
  //         html:
  //           content?.html && content?.css
  //             ? exportEmailHtml(
  //               JSON.parse(content?.html),
  //               JSON.parse(content?.css)
  //             )
  //             : {}
  //       },
  //       scheduled: formData?.scheduled === 'send-now' ? false : true,
  //       scheduledAt: formData.scheduledAt || new Date().toISOString(),
  //       isSentAll: localStorage.getItem('massEmail') === 'true' ? true : false,
  //       status: formData.scheduled !== 'send-now' ? 'IN_PROGRESS' : 'SENT',
  //       numberOfEmailsOpened: 0,
  //       numberOfLeadsCame: 0,
  //       numberOfEmailsWhenSending: 0,
  //       campaignType: 'Email',
  //       targetAudience: {
  //         emails: formData.send_to_emails || [],
  //         exclude_tags:
  //           crmState?.campaignExcludedTags
  //             .map((tag: Tag) => tag?.id)
  //             ?.filter(e => e) || [],
  //         tags:
  //           crmState?.campaignIncludedTags
  //             .map((tag: Tag) => tag?.id)
  //             ?.filter(e => e) || [],
  //         exclude_emails: formData.dont_send_to_emails || []
  //       },
  //       sentAt: Date.now().toString(),
  //       emailCampaignTagId: crmState?.tags_list?.[0]?.id || '',
  //       startDate: formData.startDate || new Date().toISOString(),
  //       trackClick: formData.trackClick || false,
  //       trackOpen: formData.trackOpen || false,
  //       agencyUserId: currentUser?.agencyUserId?.id,
  //       template_id: params?.templateid
  //     }

  //     // ✅ Store formData in localStorage for future use
  //     localStorage.setItem('savedCampaignData', JSON.stringify(formData));

  //     navigate.push('/settings?tab=email_configuration')

  //   } catch (error) {
  //     console.log(error)
  //   }
  // }

  // console.log(localStorage.getItem('massEmail'),"massEmail")

  const validateEmailFormat = (email: string): boolean => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return emailRegex.test(email)
  }

  const validateEmailList = (
    emails: string[]
  ): { isValid: boolean; invalidEmails: string[] } => {
    const invalidEmails = emails.filter(email => !validateEmailFormat(email))
    return {
      isValid: invalidEmails.length === 0,
      invalidEmails
    }
  }

  const handleCompaign = async (formData: EmailCampaignData) => {
    try {
      if (formData?.name === '') {
        toast({
          title: 'Error',
          description: 'Please enter the campaign name.',
          duration: 5000,
          className: 'border-red-500'
        })
        return
      }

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

      if (formData?.send_to_emails?.length > 0) {
        const { isValid, invalidEmails } = validateEmailList(
          formData.send_to_emails
        )
        if (!isValid) {
          toast({
            title: 'Invalid Email Format',
            description: `The following emails have invalid formats: ${invalidEmails.join(', ')}`,
            duration: 5000,
            className: 'border-red-500'
          })
          return
        }
      }

      if (formData?.dont_send_to_emails?.length > 0) {
        const { isValid, invalidEmails } = validateEmailList(
          formData.dont_send_to_emails
        )
        if (!isValid) {
          toast({
            title: 'Invalid Email Format',
            description: `The following emails have invalid formats: ${invalidEmails.join(', ')}`,
            duration: 5000,
            className: 'border-red-500'
          })
          return
        }
      }

      const sendToDuplicates = formData?.send_to_emails?.filter(
        (email: string, index: number) =>
          formData.send_to_emails.indexOf(email) !== index
      )
      if (sendToDuplicates?.length > 0) {
        toast({
          title: 'Duplicate Emails',
          description: `The following emails are duplicated: ${sendToDuplicates.join(', ')}`,
          duration: 5000,
          className: 'border-red-500'
        })
        return
      }

      const dontSendToDuplicates = formData?.dont_send_to_emails?.filter(
        (email: string, index: number) =>
          formData.dont_send_to_emails.indexOf(email) !== index
      )
      if (dontSendToDuplicates?.length > 0) {
        toast({
          title: 'Duplicate Emails',
          description: `The following emails are duplicated: ${dontSendToDuplicates.join(', ')}`,
          duration: 5000,
          className: 'border-red-500'
        })
        return
      }

      if (!validateEmailFormat(formData?.senderEmail || '')) {
        toast({
          title: 'Invalid Sender Email',
          description: 'The sender email address has an invalid format.',
          duration: 5000,
          className: 'border-red-500'
        })
        return
      }

      const areListsIdentical =
        formData?.send_to_emails?.length > 0 &&
        formData?.dont_send_to_emails?.length > 0 &&
        formData?.send_to_emails?.length ===
          formData?.dont_send_to_emails?.length &&
        formData?.send_to_emails?.every((email: string) =>
          formData?.dont_send_to_emails?.includes(email)
        )

      if (areListsIdentical) {
        toast({
          title: 'Error',
          description:
            'Conflict: The "Send to" and "Do not send to" lists are identical!',
          duration: 5000,
          className: 'border-red-500'
        })
        return
      }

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
            'The included and excluded tags lists cannot be identical',
          duration: 5000,
          className: 'border-red-500',
          variant: 'destructive' // If using shadcn/ui
        })
        return
      }
      dayjs.extend(tz)
      dayjs.extend(utc)
      const currentUser = getAgencyUser()
      const content =
        templateDetail?.content === 'string'
          ? JSON.parse(templateDetail?.content)
          : templateDetail?.content

      formData = {
        name: formData?.name || 'Test Campaign',
        description: 'This is a test email campaign',
        subject: formData?.subject,
        senderEmail: formData?.senderEmail || 'no-reply@email.wz.tc',
        senderName: formData.senderName || 'test',
        variables: {},
        contentHtml: {
          html:
            content?.html && content?.css
              ? exportEmailHtml(
                  JSON.parse(content?.html),
                  JSON.parse(content?.css)
                )
              : {}
        },
        scheduled: formData?.scheduled === 'send-now' ? false : true,
        scheduledAt: formData.scheduledAt
          ? dayjs.tz(formData.scheduledAt, dayjs.tz.guess()).utc().format()
          : new Date().toISOString(),
        isSentAll: localStorage.getItem('massEmail') === 'true' ? true : false,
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
        template_id: params?.templateid
      }

      setFormData(formData)
      crmDispatch({ type: 'SET_START_COMPAIGN_MODAL', payload: true })
      // console.log('formData', formData)
    } catch (error) {
      console.error('Error adding contact:', {
        error,
        formData,
        timestamp: new Date().toISOString()
      })
    } finally {
      setIsCampaignStartModal(false)
    }
  }

  const ConfirmhandleCompaign = async () => {
    try {
      const response = await sendBulkEmails(formData)
      // console.log('response', response)
      if (response?.campaign_id) {
        crmDispatch({ type: 'SET_START_COMPAIGN_MODAL', payload: false })
        crmDispatch({ type: 'SET_SUCCESS_COMPAIGN_MODAL', payload: true })
        clearSelectedEmails()
        localStorage.setItem('massEmail', 'false')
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
      } else {
        toast({
          title: 'Error',
          description:
            response?.message ===
            'No recipients found after processing target audience'
              ? 'No recipients remain after exclusions. Please modify your "Do Not Send" emails/tags list.'
              : 'Failed to start campaign',
          duration: 5000,
          className: 'border-red-500'
        })
        crmDispatch({ type: 'SET_START_COMPAIGN_MODAL', payload: false })
      }
    } catch (error) {
      crmDispatch({ type: 'SET_START_COMPAIGN_MODAL', payload: false })
      console.error('Error adding contact:', {
        error,
        timestamp: new Date().toISOString()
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
    }
  }

  if (crmState.isDetailCompaignScreen) {
    return (
      <div className='mt-4 flex w-full flex-col justify-between space-x-4 space-y-4 pl-3 pr-10 lg:flex-row lg:space-y-0'>
        <div className='lg:w-1/2'>
          <div className='mb-3 text-xs text-[#E3E5E8] lg:text-sm'>
            <Link href='/crm/main' className='text-sm text-[#5C6167]'>
              CRM
            </Link>{' '}
            |{' '}
            <Link
              href='/crm/email-campaigns'
              className='text-sm text-[#5C6167]'
            >
              Email Campaign
            </Link>{' '}
            | <span className='text-[#FE6434]'>Campaign Name</span>
          </div>
          <div className='rounded-lg border border-[#D3D6DA] p-4'>
            <div className='max-w-min rounded-md bg-[#E5F1FF] px-3 py-0.5 text-xs text-[#002E66] lg:rounded-xl lg:text-sm'>
              Sending
            </div>
            <div className='mt-2 text-2xl font-semibold text-[#1D2126]'>
              {formData?.senderName || 'Waltz Ai'}
            </div>
            <p className='text-sm font-medium text-[#5C6167]'>
              Provide email addresses, which will be using for email marketing
              compaign.
            </p>
            <div className='mt-10 space-y-4'>
              <div className='font-sm flex items-center justify-between text-[#5C6167]'>
                <div>To</div>
                <div className='text-base font-medium text-[#1D2126]'>
                  {formData?.targetAudience?.emails?.length || 2} leads
                </div>
              </div>
              <div className='font-sm flex items-center justify-between text-[#5C6167]'>
                <div>From</div>
                <div className='text-base font-medium text-[#1D2126]'>
                  {formData?.senderEmail || 'no-reply@email.wz.tc'}
                </div>
              </div>
              <div className='font-sm flex items-center justify-between text-[#5C6167]'>
                <div>Subject</div>
                <div className='text-base font-medium text-[#1D2126]'>
                  {formData?.subject || 'New Consumer Sale'}
                </div>
              </div>
              <div className='font-sm flex items-center justify-between text-[#5C6167]'>
                <div>Send Time</div>
                <div className='text-base font-medium text-[#1D2126]'>
                  {moment(formData?.scheduledAt).format('MMM D, YYYY hh:mm a')}
                </div>
              </div>
              <div className='font-sm flex items-center justify-between text-[#5C6167]'>
                <div>Email Link</div>
                <div className='text-base font-medium text-[#1D2126]'>N/A</div>
              </div>
            </div>
          </div>
          <Button
            variant={'cta'}
            size={'cta'}
            onClick={async () => {
              navigate.push('/crm/email-campaigns')
              setTimeout(() => {
                crmDispatch({
                  type: 'SET_DETAIL_COMPAIGN_SCREEN',
                  payload: false
                })
              }, 2000)
            }}
            className='mt-6 bg-[#FE6434] py-3 text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white'
          >
            Back to Campaigns
          </Button>
        </div>
        <div className='flex items-center justify-end lg:w-1/2'>
          <div className='pointer-events-none max-h-[600px] min-h-[500px] w-full select-none overflow-auto rounded-lg bg-[#FFF0EB] px-5 py-5 pb-0'>
            <div
              dangerouslySetInnerHTML={{
                __html
              }}
            />
          </div>
        </div>
      </div>
    )
  }

  if (isMobile) {
    return (
      <BackDrop
        description='Email template builder is not supported on mobile devices. Please use a desktop or tablet device.'
        buttonText='Go To CRM'
        linkRoute='/crm/email-campaigns'
      />
    )
  }

  return (
    <>
      <AddCompaignPage
        templateDetail={templateDetail}
        onSubmit={handleCompaign}
        campaignStartModal={isCampaignStartModal}
        setIsCampaignStartModal={setIsCampaignStartModal}
        // handleRequestMoreEmails={handleRequestMoreEmails}
      />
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
      {crmState.isStartCompaignModal && (
        <ModalStartCompaign
          onClose={() =>
            crmDispatch({ type: 'SET_START_COMPAIGN_MODAL', payload: false })
          }
          onEdit={() =>
            crmDispatch({ type: 'SET_START_COMPAIGN_MODAL', payload: false })
          }
          total={
            localStorage.getItem('massEmail') === 'true'
              ? 'all'
              : formData?.targetAudience?.emails?.filter(
                  email =>
                    !formData?.targetAudience?.exclude_emails?.includes(email)
                )?.length || 0
          }
          handleSubmit={ConfirmhandleCompaign}
        />
      )}
      {crmState.isSuccessCompaignModal && (
        <ModalSuccessCompaign
          onClose={() => {
            navigate.push('/crm/email-campaigns')
            setTimeout(() => {
              crmDispatch({
                type: 'SET_SUCCESS_COMPAIGN_MODAL',
                payload: false
              })
            }, 2000)
          }}
          handleSubmit={() => {
            navigate.push('/crm/email-campaigns')
            setTimeout(() => {
              crmDispatch({
                type: 'SET_SUCCESS_COMPAIGN_MODAL',
                payload: false
              })
            }, 2000)
          }}
        />
      )}
    </>
  )
}
