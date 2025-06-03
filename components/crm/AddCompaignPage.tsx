'use client'

import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { CloudUpload, Loader, PenLine, X } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useCredits } from '@/context/credits-context/Credits-context'
import { exportEmailHtml, getLocalStorage } from '@/utils/utils'
import { EmailCampaignData } from '@/utils/interfaces'
import { getSenderEmails, getEmailCredits } from '@/lib/crm-services'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../ui/select'
import { topUpEmailCredits } from '@/lib/email-services'
import ModalRequestForEmailCredits from '../settings/modals/ModalRequestForEmailCredits'
import NotLimitExhausted from '../settings/NotLimitExhausted'
import LimitExhausted from './LimitExhausted'
import { toast } from '@/components/ui/use-toast'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import NotificationBar from '../shared/NotificationBar'

interface AddCompaignFormDataProps {
  onSubmit: (data: EmailCampaignData) => Promise<void>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  templateDetail?: any
  edit?: boolean
  campaignStartModal?: boolean
}

interface EmailCredits {
  emailQuota: number
  emailUsed: number
  emailRemaining: number
  senderQuota: number
  senderUsed: number
  senderRemaining: number
  resetDate: string | null
  plan: string
}

interface HtmlState {
  isLoading: boolean
  error: string | null
}

interface EmailObject {
  email: string
}

export function AddCompaignPage({
  onSubmit,
  edit,
  templateDetail,
  campaignStartModal
  // handleRequestMoreEmails
  // handleRequestMoreEmails?: (data: EmailCampaignData) => Promise<void>
}: AddCompaignFormDataProps) {
  const defaultValues = useMemo(
    (): EmailCampaignData => ({
      send_to_emails:
        templateDetail?.targetAudience?.emails ||
        (getLocalStorage('selectedEmails') !== null
          ? JSON.parse(getLocalStorage('selectedEmails')!)
          : []) ||
        [],
      dont_send_to_emails: templateDetail?.targetAudience?.exclude_emails || [],
      senderEmail: templateDetail?.senderEmail || '',
      senderName: templateDetail?.senderName || '',
      subject: templateDetail?.subject || '',
      name: templateDetail?.name || '',
      description: templateDetail?.description || '',
      scheduled: !templateDetail?.scheduled ? 'send-now' : 'schedule',
      scheduledAt: templateDetail?.scheduledAt
        ? templateDetail?.scheduledAt.slice(0, 10)
        : new Date().toISOString().split('T')[0],
      isSentAll: templateDetail?.isSentAll || false,
      status: templateDetail?.status || 'CREATED',
      numberOfEmailsOpened: templateDetail?.numberOfEmailsOpened || 0,
      numberOfLeadsCame: templateDetail?.numberOfLeadsCame || 0,
      numberOfEmailsWhenSending: templateDetail?.numberOfEmailsWhenSending || 0,
      campaignType: 'Email' as const, // Fix for the campaignType error
      targetAudience: {
        emails: templateDetail?.targetAudience?.emails || [],
        exclude_tags: templateDetail?.targetAudience?.exclude_tags || [],
        exclude_emails: templateDetail?.targetAudience?.exclude_emails || [],
        tags: templateDetail?.targetAudience?.tags || []
      },
      sentAt: templateDetail?.sentAt || '',
      emailCampaignTagId: templateDetail?.emailCampaignTagId || '',
      startDate: templateDetail?.startDate || '',
      agencyUserId: templateDetail?.agencyUserId || '',
      template_id: templateDetail?.template_id || '',
      trackClick: templateDetail?.trackClick || false,
      trackOpen: templateDetail?.trackOpen || false,
      variables: {},
      contentHtml: templateDetail?.contentHtml || null,
      content: templateDetail?.content || null
    }),
    [templateDetail]
  )
  const {
    register,
    handleSubmit,
    setValue,
    // reset,
    trigger,
    formState: { errors },
    watch
  } = useForm<EmailCampaignData>({
    defaultValues,
    mode: 'onChange'
  })
  const selectedTime = String(watch('scheduled'))

  const [senderEmails, setSenderEmails] = useState<string[]>([])
  const [selectedSenderEmail, setSelectedSenderEmail] = useState<string>('')
  const [showModal, setShowModal] = useState(false)
  const [htmlState, setHtmlState] = useState<HtmlState>({
    isLoading: true,
    error: null
  })
  const [isLoading, setIsLoading] = useState(true)
  const [emailCredits, setEmailCredits] = useState<EmailCredits | null>(null)
  const user = getUserData()
  const { creditsSummary, fetchCreditsSummary } = useCredits()

  useEffect(() => {
    fetchCreditsSummary()
  }, [])

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const [emails, credits] = await Promise.all([
          getSenderEmails(),
          getEmailCredits()
        ])

        const emailList = emails.map((emailObj: EmailObject) => emailObj.email)
        setSenderEmails(emailList)
        setEmailCredits(credits as EmailCredits)

        const defaultEmail = templateDetail?.senderEmail || emailList[0] || ''
        setSelectedSenderEmail(defaultEmail)
        setValue('senderEmail', defaultEmail)
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [templateDetail, setValue])

  const [sendToEmails, setSendToEmails] = useState<string[]>(
    templateDetail?.targetAudience?.emails ||
      (getLocalStorage('selectedEmails') !== null
        ? JSON.parse(getLocalStorage('selectedEmails')!)
        : []) ||
      []
  )
  const [dontSendToEmails, setDontSendToEmails] = useState<string[]>(
    templateDetail?.targetAudience?.exclude_emails || []
  )
  const [name, setName] = useState<string>(() => {
    try {
      const crmState = localStorage.getItem('crmState')
      if (crmState) {
        const parsedState = JSON.parse(crmState)
        return parsedState?.templateName || ''
      }
      return ''
    } catch (error) {
      console.error('Error parsing crmState from localStorage:', error)
      return ''
    }
  })
  const [editName, setEditName] = useState(false)
  const { crmState, crmDispatch } = useCRM()
  // Keep useMemo for HTML processing/caching
  const __html = useMemo(() => {
    try {
      return (
        (templateDetail?.contentHtml?.html &&
          templateDetail?.contentHtml?.html) ||
        (templateDetail?.content?.css &&
          templateDetail?.content?.html &&
          exportEmailHtml(
            JSON.parse(templateDetail?.content?.html),
            JSON.parse(templateDetail?.content?.css)
          )) ||
        ''
      )
    } catch (error) {
      console.error('Error processing HTML:', error)
      return ''
    }
  }, [templateDetail])

  // Handle loading state separately
  useEffect(() => {
    setHtmlState(prev => ({
      ...prev,
      isLoading: !__html,
      error: __html ? null : 'Failed to process email template'
    }))
  }, [__html])

  const router = useRouter()
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return emailRegex.test(email)
  }

  const handleAddEmail = (
    e: React.KeyboardEvent<HTMLInputElement>,
    type: 'send' | 'dontSend'
  ) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const input = e.currentTarget.value.trim()

      if (!isValidEmail(input)) {
        toast({
          title: 'Invalid Email Format',
          description: 'Please enter a valid email address.',
          duration: 5000,
          className: 'border-red-500'
        })
        return
      }

      const targetList = type === 'send' ? sendToEmails : dontSendToEmails
      if (targetList.includes(input)) {
        toast({
          title: 'Duplicate Email',
          description: 'This email address is already in the list.',
          duration: 5000,
          className: 'border-red-500'
        })
        return
      }

      if (type === 'send') {
        if (!sendToEmails.includes(input)) {
          const updatedEmails = [...sendToEmails, input]
          setSendToEmails(updatedEmails)
          setValue('send_to_emails', updatedEmails, { shouldValidate: true })
          trigger('send_to_emails')
        }
      } else {
        if (!dontSendToEmails.includes(input)) {
          setDontSendToEmails([...dontSendToEmails, input])
          setValue('dont_send_to_emails', [...dontSendToEmails, input])
        }
      }
      e.currentTarget.value = ''
    }
  }

  const handleRemoveEmail = (email: string, type: 'send' | 'dontSend') => {
    if (type === 'send') {
      const updated = sendToEmails.filter(e => e !== email)
      setSendToEmails(updated)
      setValue('send_to_emails', updated)
      trigger('send_to_emails')
    } else {
      const updated = dontSendToEmails.filter(e => e !== email)
      setDontSendToEmails(updated)
      setValue('dont_send_to_emails', updated)
    }
    const selectedEmails = localStorage.getItem('selectedEmails')
    if (selectedEmails) {
      const updatedSelectedEmails = JSON.parse(selectedEmails).filter(
        (e: string) => e !== email
      )
      localStorage.setItem(
        'selectedEmails',
        JSON.stringify(updatedSelectedEmails)
      )
    }
  }

  if (!edit) {
    register('send_to_emails', {
      validate: value => {
        const hasEmails = value?.length > 0
        const hasTags = crmState?.campaignIncludedTags?.length > 0
        return hasEmails || hasTags
          ? true
          : 'At least one email or tag is required.'
      }
    })
  }

  const getTopupDetails = async (plan: string) => {
    try {
      const response = await topUpEmailCredits(plan)

      router.push(response?.url as string)
    } catch (error) {
      console.log(error)
    }
  }

  const handleSettingNavigate = () => {
    router.push('/settings?tab=email_configuration')
  }

  const handleFormSubmit = async (data: EmailCampaignData) => {
    const formData = {
      ...data,
      name: name
    }
    onSubmit(formData)
  }

  useEffect(() => {
    trigger('scheduled')
  }, [trigger])

  // Calculate total emails to be sent
  const totalEmailsToSend = useMemo(() => {
    const totalFromEmails = sendToEmails.length
    // Calculate total from tags using leadsCount
    const totalFromTags =
      crmState?.campaignIncludedTags?.reduce((acc, tag) => {
        return acc + (tag.leadsCount || 0) // Use leadsCount if available, otherwise assume 0
      }, 0) || 0

    // Calculate excluded emails
    const excludedEmails = dontSendToEmails.length

    // Calculate total, ensuring it doesn't go negative
    const total = Math.max(0, totalFromEmails + totalFromTags - excludedEmails)

    return total
  }, [sendToEmails, crmState?.campaignIncludedTags, dontSendToEmails])

  // Check if form should be disabled
  const isFormDisabled = useMemo(() => {
    // Check if email limit conditions are met
    let hasLimitExhausted = false
    let hasNotLimitExhausted = false

    if (emailCredits) {
      hasLimitExhausted = emailCredits.emailRemaining <= 0
      hasNotLimitExhausted = totalEmailsToSend > emailCredits.emailRemaining
    }

    return (
      hasLimitExhausted || hasNotLimitExhausted || senderEmails.length === 0
    )
  }, [emailCredits, totalEmailsToSend, senderEmails])

  const isEmailFeatureAvailable = useMemo(() => {
    return user?.subscriptionStatus === 'ACTIVE'
  }, [user?.subscriptionStatus])

  return (
    <div className='p-6'>
      {isLoading ? (
        <div className='flex h-[calc(100vh-200px)] items-center justify-center'>
          <div className='flex flex-col items-center space-y-4'>
            <Loader className='h-8 w-8 animate-spin text-[#2E6CFF]' />
            <div className='text-sm text-gray-500'>
              Loading campaign form...
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className='mb-3 text-xs lg:text-sm'>
            <Link href='/crm/main' className='text-[#646363]'>
              CRM
            </Link>{' '}
            |{' '}
            <Link href='/crm/email-campaigns' className='text-[#646363]'>
              Email Campaign
            </Link>{' '}
            | <span className='text-[#2E6CFF]'>Send Email</span>
          </div>
          <div className='flex items-center justify-between'>
            {editName ? (
              <input
                onChange={e => setName(e.target.value)}
                value={name}
                className='rounded-lg border-none p-3 text-[15px] outline-none placeholder:text-gray-400'
                placeholder='Enter Campaign Name'
              />
            ) : (
              <div className='text-2xl font-semibold'>
                {name || 'Campaign Name'}
              </div>
            )}

            <div className='flex space-x-2'>
              <Button
                type='button'
                onClick={() => setEditName(!editName)}
                className='flex items-center space-x-2 rounded-[48px] border border-gray-200 bg-white px-4 py-2 text-[14px] text-sm font-medium text-gray-700 hover:bg-gray-50'
              >
                <PenLine size={18} />
                <div>Edit name</div>
              </Button>
              <Button
                onClick={() => {
                  crmDispatch({
                    type: 'SET_IS_SHOWING_COPILOT_SIDEBAR',
                    payload: false
                  })
                  localStorage.setItem(
                    'templateContent',
                    JSON.stringify(templateDetail?.content?.templateContent)
                  )
                  router.push(
                    edit
                      ? `/crm/builder/${templateDetail.id}?campaign=true`
                      : `/crm/builder/${templateDetail.id}`
                  )
                }}
                type='button'
                className='flex items-center space-x-2 rounded-[48px] border border-gray-200 bg-white px-4 py-2 text-[14px] text-sm font-medium text-gray-700 hover:bg-gray-50'
              >
                <Image
                  src='/images/image-edit.svg'
                  alt='Waltz AI'
                  width={20}
                  height={20}
                  className=''
                />
                <div>Edit template</div>
              </Button>
            </div>
          </div>

          <hr className='border-0.5 my-4 border-gray-200' />

          <div className='grid gap-4 lg:grid-cols-2 lg:gap-[50px]'>
            <form
              onSubmit={handleSubmit(handleFormSubmit)}
              className='max-w-2xl space-y-6'
            >
              <div className='grid grid-cols-1 gap-4'>
                <div>
                  <div className='text-xl font-semibold'>
                    Who are you sending this email to?
                  </div>
                  <div className='text-xs text-[#646363] lg:text-sm'>
                    Provide email addresses, which will be using for email
                    marketing campaign.
                  </div>
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium text-gray-700'>
                    Send To
                  </label>
                  <div className='flex min-h-[40px] flex-wrap gap-2 rounded-lg border p-2'>
                    {sendToEmails.map(email => (
                      <div
                        key={email}
                        className='flex items-center rounded-md bg-[#E0F4FF] px-2 py-1 text-xs lg:text-sm'
                      >
                        {email}
                        <button
                          type='button'
                          className='ml-2 text-blue-500'
                          onClick={() => handleRemoveEmail(email, 'send')}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <input
                      type='email'
                      className='flex-1 border-none outline-none'
                      placeholder='Type email and press Enter...'
                      onKeyDown={e => handleAddEmail(e, 'send')}
                    />
                  </div>
                  <div
                    onClick={() => {
                      crmDispatch({
                        type: 'SET_CAMPAIGN_TAG_MODAL',
                        payload: {
                          isShowingCampaignTagModal: true,
                          isCampaTagTypeModal: 'SET_CAMPAIGN_INCLUDED_TAGS'
                        }
                      })
                    }}
                    className='mt-3 flex cursor-pointer items-center space-x-2 text-xs text-[#646363] lg:text-sm'
                  >
                    <CloudUpload size={20} />
                    <div>Upload from tags</div>
                  </div>
                  <div className='my-2 flex flex-wrap gap-x-3 gap-y-3'>
                    {crmState?.campaignIncludedTags?.map((item, index) => (
                      <button
                        key={index}
                        type='button'
                        className='flex items-center space-x-2 rounded-xl bg-[#EAF0FF] px-3 py-1 text-sm text-blue-600 hover:text-blue-700'
                      >
                        <div>{item.name}</div>
                        <X
                          onClick={() => {
                            crmDispatch({
                              type: 'SET_CAMPAIGN_INCLUDED_TAGS',
                              payload: {
                                campaignIncludedTags:
                                  crmState?.campaignIncludedTags.filter(
                                    tag => tag.name != item.name
                                  )
                              }
                            })
                          }}
                          className='h-3 w-3'
                        />
                      </button>
                    ))}
                  </div>

                  {errors.send_to_emails && (
                    <span className='mt-1 text-sm text-red-500'>
                      {errors.send_to_emails.message?.toString()}
                    </span>
                  )}
                </div>

                {/* Do Not Send To Emails */}
                <div>
                  <label className='mb-2 block text-sm font-medium text-gray-700'>
                    Do Not Send To
                  </label>
                  <div className='flex min-h-[40px] flex-wrap gap-2 rounded-lg border p-2'>
                    {dontSendToEmails.map(email => (
                      <div
                        key={email}
                        className='flex items-center rounded-md bg-[#E0F4FF] px-2 py-1 text-xs lg:text-sm'
                      >
                        {email}
                        <button
                          type='button'
                          className='ml-2 text-blue-500'
                          onClick={() => handleRemoveEmail(email, 'dontSend')}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <input
                      type='email'
                      className='flex-1 border-none outline-none focus:ring-0'
                      placeholder='Type email and press Enter...'
                      onKeyDown={e => handleAddEmail(e, 'dontSend')}
                    />
                  </div>
                  <div
                    onClick={() => {
                      crmDispatch({
                        type: 'SET_CAMPAIGN_TAG_MODAL',
                        payload: {
                          isShowingCampaignTagModal: true,
                          isCampaTagTypeModal: 'SET_CAMPAIGN_EXCLUDED_TAGS'
                        }
                      })
                    }}
                    className='mt-3 flex cursor-pointer items-center space-x-2 text-xs text-[#646363] lg:text-sm'
                  >
                    <CloudUpload size={20} />
                    <div>Upload from tags</div>
                  </div>
                  {!isEmailFeatureAvailable ? (
                    <LimitExhausted
                      title='Email campaign sending'
                      description='You need an active subscription to send email campaigns. Please upgrade your plan to continue.'
                      buttonText='Upgrade Plan'
                      isAgencyOwner={user?.roleName === 'AGENCY_OWNER'}
                      handleClick={handleSettingNavigate}
                    />
                  ) : (
                    emailCredits &&
                    emailCredits?.emailQuota > 0 && (
                      <>
                        {emailCredits.emailRemaining <= 0 ? (
                          <LimitExhausted
                            title='Email campaign sending'
                            description='You have used up your quota for sending emails this month. To continue sending emails, please request an increase to your limit.'
                            buttonText='Request more emails'
                            isAgencyOwner={user?.roleName === 'AGENCY_OWNER'}
                            handleClick={handleSettingNavigate}
                          />
                        ) : totalEmailsToSend > emailCredits.emailRemaining ? (
                          <NotLimitExhausted
                            title='Emails sending limit reached'
                            description={
                              <>
                                You currently have{' '}
                                <span className='font-semibold'>
                                  {emailCredits.emailRemaining} out of{' '}
                                  {emailCredits.emailQuota}
                                </span>{' '}
                                emails available for sending. Your planned
                                campaign exceeds this limit.
                              </>
                            }
                            buttonText='Request more emails'
                            handleClick={handleSettingNavigate}
                          />
                        ) : null}
                      </>
                    )
                  )}
                  <div className='my-2 flex flex-wrap gap-x-3 gap-y-3'>
                    {crmState?.campaignExcludedTags?.map((item, index) => (
                      <button
                        key={index}
                        type='button'
                        className='flex items-center space-x-2 rounded-xl bg-[#EAF0FF] px-3 py-1 text-sm text-blue-600 hover:text-blue-700'
                      >
                        <div>{item.name}</div>
                        <X
                          onClick={() => {
                            crmDispatch({
                              type: 'SET_CAMPAIGN_EXCLUDED_TAGS',
                              payload: {
                                campaignExcludedTags:
                                  crmState?.campaignExcludedTags.filter(
                                    tag => tag.name != item.name
                                  )
                              }
                            })
                          }}
                          className='h-3 w-3'
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {creditsSummary?.total_used === 0 ? (
                  <NotificationBar
                    mainMessage="You've reached your credits"
                    message={
                      <>
                        You’ve used up your credits this month. To continue
                        sending emails,
                        {user?.roleName === 'AGENCY_OWNER' ? (
                          <>
                            {' '}
                            please get extra credits or wait for the next
                            billing cycle.
                          </>
                        ) : (
                          <> please contact agency owner.</>
                        )}
                      </>
                    }
                    buttonText={
                      user?.roleName === 'AGENCY_OWNER'
                        ? 'Get More Credits'
                        : undefined
                    }
                    buttonLink={
                      user?.roleName === 'AGENCY_OWNER'
                        ? '/settings?view=credits'
                        : undefined
                    }
                  />
                ) : (
                  <NotificationBar
                    variant='info'
                    mainMessage='Email campaign sending'
                    message={
                      <>
                        You currently have{' '}
                        <span className='font-semibold'>
                          {creditsSummary?.remaining} out of{' '}
                          {creditsSummary?.total_available}
                        </span>{' '}
                        credits available for sending. Your planned campaign
                        exceeds this limit.
                      </>
                    }
                    buttonText={
                      user?.roleName === 'AGENCY_OWNER'
                        ? 'Get More Credits'
                        : undefined
                    }
                    buttonLink={
                      user?.roleName === 'AGENCY_OWNER'
                        ? '/settings?view=credits'
                        : undefined
                    }
                  />
                )}

                <div className='mt-5'>
                  <div className='text-xl font-semibold'>
                    Who is sending this email?
                  </div>
                  <div className='text-xs text-[#646363] lg:text-sm'>
                    Provide information about the account that will be used to
                    send emails.
                  </div>
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium text-gray-700'>
                    Name
                  </label>
                  <input
                    {...register('senderName', {
                      required: 'Sender name is required'
                    })}
                    className='w-full rounded-lg border border-gray-200 p-3 text-[15px] placeholder:text-gray-400'
                    placeholder='Enter name'
                  />
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium text-gray-700'>
                    Email
                  </label>
                  <Select
                    value={selectedSenderEmail}
                    onValueChange={value => {
                      setSelectedSenderEmail(value)
                      setValue('senderEmail', value, { shouldValidate: true })
                      trigger('senderEmail')
                    }}
                  >
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder='Select sender email' />
                    </SelectTrigger>
                    <SelectContent>
                      {senderEmails.map(email => (
                        <SelectItem key={email} value={email}>
                          {email}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors?.senderEmail && (
                    <span className='mt-1 text-sm text-red-500'>
                      {errors?.senderEmail?.message}
                    </span>
                  )}
                </div>

                {isEmailFeatureAvailable && senderEmails.length === 0 && (
                  <NotificationBar
                    mainMessage='No available email addresses'
                    message={
                      <>
                        You haven&apos;t added any emails. Please navigate to
                        <span className='font-semibold'>
                          {' '}
                          Settings → Email Configuration
                        </span>{' '}
                        to add your email addresses.
                      </>
                    }
                    buttonText='Go to email configuration'
                    buttonLink='/settings?tab=email_configuration'
                  />
                )}

                <div className='mt-5'>
                  <div className='text-xl font-semibold'>
                    What is the subject line for this email ?
                  </div>
                </div>
                <div>
                  <label className='mb-2 block text-sm font-medium text-gray-700'>
                    Subject
                  </label>
                  <input
                    {...register('subject', {
                      required: 'Subject is required'
                    })}
                    className='w-full rounded-lg border border-gray-200 p-3 text-[15px] placeholder:text-gray-400'
                    placeholder='Add Subject of your Email'
                  />
                  {errors.subject && (
                    <span className='mt-1 text-sm text-red-500'>
                      {errors.subject.message}
                    </span>
                  )}
                </div>
                <div className='mt-5'>
                  <div className='text-xl font-semibold'>
                    When should you send this email
                  </div>
                </div>
                <div className='space-y-2'>
                  <div className='flex items-center space-x-2'>
                    <input
                      {...register('scheduled')}
                      className='h-4 min-h-4 w-4 min-w-4 rounded-lg border border-gray-200 text-[15px] placeholder:text-gray-400'
                      placeholder=''
                      type='radio'
                      id='send-now'
                      value='send-now'
                    />
                    <label
                      htmlFor='send-now'
                      className='block text-sm font-semibold text-gray-700'
                    >
                      Send Now
                    </label>
                  </div>
                  <div className='flex items-center space-x-2'>
                    <input
                      {...register('scheduled')}
                      className='h-4 min-h-4 w-4 min-w-4 rounded-lg border border-gray-200 text-[15px] placeholder:text-gray-400'
                      placeholder=''
                      type='radio'
                      id='schedule'
                      value='schedule'
                    />
                    <label
                      htmlFor='schedule'
                      className='block text-sm font-semibold text-gray-700'
                    >
                      Schedule
                    </label>
                  </div>
                  {selectedTime === 'schedule' && (
                    <div>
                      <label className='my-2 block text-sm font-medium text-gray-700'>
                        Delivery Date
                      </label>
                      <input
                        {...register('scheduledAt')}
                        type='date'
                        className='w-full rounded-lg border border-gray-200 p-3 text-[15px] placeholder:text-gray-400'
                        placeholder='moyoroseibrahim@waltz.ai'
                      />
                    </div>
                  )}
                </div>
                <div className='mt-5'>
                  <div className='text-xl font-semibold'>
                    Settings & Tracking
                  </div>
                </div>
                <div className='space-y-2'>
                  <div className='space-y-2'>
                    <div className='flex space-x-2'>
                      <input
                        {...register('trackClick')}
                        className='h-4 min-h-4 w-4 min-w-4 cursor-pointer items-start justify-start rounded-lg border border-gray-200 text-[15px] placeholder:text-gray-400'
                        placeholder=''
                        type='checkbox'
                        id='track-clicks'
                      />
                      <div className='space-y-1 text-[#646363]'>
                        <label
                          htmlFor='track-clicks'
                          className='block text-sm font-semibold text-gray-700'
                        >
                          Track clicks
                        </label>
                        <div className='text-xs lg:text-sm'>
                          Discover which email links were clicked, how many
                          times they were clicked, and who did the clicking.
                        </div>
                      </div>
                    </div>
                    <div className='flex space-x-2'>
                      <input
                        {...register('trackOpen')}
                        className='h-4 min-h-4 w-4 min-w-4 cursor-pointer items-start justify-start rounded-lg border border-gray-200 text-[15px] placeholder:text-gray-400'
                        placeholder=''
                        type='checkbox'
                        id='track-opens'
                      />
                      <div className='space-y-1 text-[#646363]'>
                        <label
                          htmlFor='track-opens'
                          className='block text-sm font-semibold text-gray-700'
                        >
                          Track opens
                        </label>
                        <div className='text-xs lg:text-sm'>
                          Discover who opens your emails by tracking the number
                          of times an invisible web beacon embedded in the email
                          is downloaded.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className='flex justify-start gap-3 pt-4'>
                <Button
                  type='submit'
                  disabled={isFormDisabled}
                  className={`flex min-w-40 items-center justify-center rounded-[48px] px-4 py-2.5 text-[15px] font-medium text-white ${
                    isFormDisabled
                      ? 'cursor-not-allowed bg-gray-400'
                      : 'bg-[#2E6CFF] hover:bg-[#2E6CFF]/90'
                  }`}
                >
                  {!campaignStartModal ? (
                    edit ? (
                      'Update'
                    ) : (
                      'Start Campaign'
                    )
                  ) : (
                    <Loader className='animate-spin' />
                  )}
                </Button>
              </div>
            </form>
            <div className='pointer-events-none max-h-[600px] min-h-[500px] w-full select-none'>
              {htmlState.isLoading ? (
                <div className='h-full w-full animate-pulse space-y-4 rounded-lg bg-gray-50 p-4'>
                  {/* Header skeleton */}
                  <div className='h-8 w-3/4 rounded bg-gray-200'></div>

                  {/* Content skeleton */}
                  <div className='space-y-3'>
                    <div className='h-4 w-full rounded bg-gray-200'></div>
                    <div className='h-4 w-5/6 rounded bg-gray-200'></div>
                    <div className='h-4 w-4/6 rounded bg-gray-200'></div>
                  </div>

                  {/* Image placeholder skeleton */}
                  <div className='h-40 w-full rounded bg-gray-200'></div>

                  {/* More text skeleton */}
                  <div className='space-y-3'>
                    <div className='h-4 w-full rounded bg-gray-200'></div>
                    <div className='h-4 w-5/6 rounded bg-gray-200'></div>
                    <div className='h-4 w-4/6 rounded bg-gray-200'></div>
                  </div>
                </div>
              ) : (
                <div
                  dangerouslySetInnerHTML={{
                    __html
                  }}
                />
              )}
            </div>
          </div>
          {showModal && (
            <ModalRequestForEmailCredits
              onClose={() => setShowModal(false)}
              getTopupDetails={getTopupDetails}
            />
          )}
        </>
      )}
    </div>
  )
}
