'use client'
import { useEffect, useMemo, useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { CloudUpload, Loader, PenLine, X } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
import {
  CreditsSummary,
  useCredits
} from '@/context/credits-context/Credits-context'
import { MainLoader } from '@/components/ui/loading_'
import {
  exportEmailHtml,
  formatPercentage,
  getLocalStorage
} from '@/utils/utils'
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
import { toast } from '@/components/ui/use-toast'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import NotificationBar from '../shared/NotificationBar'
import { useIsMobile } from '@/hooks/use-mobile'
import { useCreditUsage } from '@/hooks/useCreditUsage'

import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import tz from 'dayjs/plugin/timezone'

interface AddCompaignFormDataProps {
  onSubmit: (data: EmailCampaignData) => Promise<void>
  setIsCampaignStartModal: (data: boolean) => void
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

const isEmailCreditsValid = (
  credits: EmailCredits | null
): credits is EmailCredits =>
  !!credits &&
  typeof credits.emailQuota === 'number' &&
  typeof credits.emailUsed === 'number' &&
  typeof credits.emailRemaining === 'number' &&
  credits.emailQuota >= 0

const getEmailCreditsUsagePercentage = (credits: EmailCredits): number => {
  if (credits.emailQuota === 0) return 0
  return (credits.emailUsed / credits.emailQuota) * 100
}

// Enhanced version with logarithmic scaling
const calculateProgressBarWidth = (
  creditsUsed: number,
  totalCredits: number
): number => {
  if (creditsUsed === 0 || totalCredits === 0) return 0

  const actualPercentage = (creditsUsed / totalCredits) * 100

  // For very small percentages, use logarithmic scaling to make them more visible
  if (actualPercentage < 5) {
    // Map 0.001% to 1% and 5% to 5% using logarithmic scale
    const minActual = 0.001 // Minimum actual percentage to show
    const maxActual = 5 // Maximum percentage for special scaling
    const minDisplay = 1 // Minimum display percentage
    const maxDisplay = 5 // Maximum display percentage for scaling

    if (actualPercentage >= minActual) {
      // Logarithmic interpolation
      const logActual =
        Math.log(actualPercentage / minActual) / Math.log(maxActual / minActual)
      return minDisplay + (maxDisplay - minDisplay) * logActual
    }

    return minDisplay // Fallback for extremely small values
  }

  return Math.min(100, actualPercentage)
}

const calculateRequiredCredits = (totalEmails: number): number => {
  if (totalEmails === 0) return 0
  const creditCost = totalEmails * 0.04
  return Math.ceil(creditCost) // Round up to nearest whole number
}

const hasEnoughCredits = (
  totalEmails: number,
  availableCredits: number
): boolean => {
  const requiredCredits = calculateRequiredCredits(totalEmails)
  return availableCredits >= requiredCredits
}

const getEmailCreditsMessage = (
  emailCredits: EmailCredits | null,
  totalEmailsToSend: number,
  senderEmails: string[],
  isEmailFeatureAvailable: boolean,
  threshold: number = 85,
  creditsSummary?: CreditsSummary | null
): {
  message: string
  mainMessage?: string
  variant: 'warning' | 'error' | 'info'
  buttonText?: string
  buttonLink?: string
} | null => {
  if (!isEmailFeatureAvailable) {
    return {
      mainMessage: 'Email Feature Unavailable',
      message:
        'You need an active subscription to send email campaigns. Please upgrade your plan to continue.',
      variant: 'error',
      buttonText: 'Upgrade Plan',
      buttonLink: '/settings?tab=email_configuration'
    }
  }

  if (senderEmails.length === 0) {
    return {
      mainMessage: 'No Available Email Addresses',
      message:
        "You haven't added any sender email addresses. Navigate to Settings → Email Configuration to add them.",
      variant: 'info',
      buttonText: 'Go to Email Configuration',
      buttonLink: '/settings?tab=email_configuration'
    }
  }

  if (!isEmailCreditsValid(emailCredits)) {
    return {
      mainMessage: 'Invalid Email Credits Data',
      message: 'Unable to load email credits. Please contact support.',
      variant: 'error'
    }
  }

  if (!creditsSummary || creditsSummary.remaining <= 0) {
    return {
      mainMessage: 'Email Credits Exhausted',
      message: `You've used all ${creditsSummary?.total_used} credits this month. Request more credits or wait for the next billing cycle.`,
      variant: 'error',
      buttonText: 'Request More Credits',
      buttonLink: '/settings/workspace?view=credits'
    }
  }

  // Add credit calculation check
  const requiredCredits = calculateRequiredCredits(totalEmailsToSend)
  const availableCredits = creditsSummary?.remaining || 0

  if (
    totalEmailsToSend > 0 &&
    !hasEnoughCredits(totalEmailsToSend, availableCredits)
  ) {
    return {
      mainMessage: 'Insufficient Credits',
      message: `You need ${requiredCredits} credits to send ${totalEmailsToSend} emails, but you only have ${availableCredits} credits remaining. Please add more credits to continue.`,
      variant: 'error',
      buttonText: 'Get More Credits',
      buttonLink: '/settings/workspace?view=credits'
    }
  }

  const usagePercentage = getEmailCreditsUsagePercentage(emailCredits)
  if (usagePercentage >= threshold) {
    return {
      mainMessage: 'High Email Credits Usage',
      message: `You've reached ${formatPercentage(usagePercentage)}% of your ${emailCredits.emailQuota} email credits this month. Consider adding more credits to avoid running out.`,
      variant: 'warning',
      buttonText: 'Get More Credits',
      buttonLink: '/settings/workspace?view=credits'
    }
  }

  return null
}

export function AddCompaignPage({
  onSubmit,
  edit,
  templateDetail,
  campaignStartModal,
  setIsCampaignStartModal
}: AddCompaignFormDataProps) {
  dayjs.extend(tz)
  dayjs.extend(utc)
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
        ? dayjs
            .utc(templateDetail.scheduledAt)
            .tz(dayjs.tz.guess())
            .format('YYYY-MM-DDTHH:mm')
        : dayjs().format('YYYY-MM-DDTHH:mm'),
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
  const { creditStatus, creditsSummary } = useCredits()
  const { creditUsage } = useCreditUsage()
  const isMobile = useIsMobile()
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
  const sendToEmailInputRef = useRef<HTMLInputElement>(null)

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
      console.error(error)
    }
  }

  const handleFormSubmit = async (data: EmailCampaignData) => {
    setIsCampaignStartModal(true)
    const formData = {
      ...data,
      name: name
    }
    onSubmit(formData)
  }

  useEffect(() => {
    trigger('scheduled')
  }, [trigger])

  useEffect(() => {
    if (errors.send_to_emails && sendToEmailInputRef.current) {
      sendToEmailInputRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      })
      sendToEmailInputRef.current.focus()
    }
  }, [errors.send_to_emails])

  // Calculate total emails to be sent
  const totalEmailsToSend = useMemo(() => {
    // Exclude emails that are present in both lists
    const uniqueSendTo = sendToEmails.filter(email => !dontSendToEmails.includes(email));
    const totalFromEmails = uniqueSendTo.length;
    // Calculate total from tags using leadsCount
    const totalFromTags =
      crmState?.campaignIncludedTags?.reduce((acc, tag) => {
        return acc + (tag.leadsCount || 0); // Use leadsCount if available, otherwise assume 0
      }, 0) || 0;
    // Calculate total, ensuring it doesn't go negative
    const total = Math.max(0, totalFromEmails + totalFromTags);
    return total;
  }, [sendToEmails, crmState?.campaignIncludedTags, dontSendToEmails]);

  const isEmailFeatureAvailable = useMemo(() => {
    return user?.subscriptionStatus === 'ACTIVE'
  }, [user?.subscriptionStatus])

  // Check if form should be disabled
  const isFormDisabled = useMemo(() => {
    const requiredCredits = calculateRequiredCredits(totalEmailsToSend)
    const availableCredits = creditsSummary?.remaining || 0

    return (
      !isEmailFeatureAvailable ||
      senderEmails.length === 0 ||
      creditsSummary?.remaining === 0 ||
      creditUsage?.available === 0 ||
      (totalEmailsToSend > 0 &&
        !hasEnoughCredits(totalEmailsToSend, availableCredits))
    )
  }, [
    emailCredits,
    senderEmails,
    isEmailFeatureAvailable,
    totalEmailsToSend,
    creditsSummary
  ])

  const notification = getEmailCreditsMessage(
    emailCredits,
    totalEmailsToSend,
    senderEmails,
    isEmailFeatureAvailable,
    85,
    creditsSummary
  )
  return (
    <div className='p-6'>
      {isLoading ? (
        <div className='flex h-[calc(100vh-200px)] items-center justify-center'>
          <div className='flex flex-col items-center space-y-4'>
            <MainLoader />
          </div>
        </div>
      ) : (
        <>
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

          {creditStatus &&
            creditStatus.isLowCredit &&
            creditStatus.currentBalance > 0 && (
              <div className='my-4'>
                <NotificationBar
                  mainMessage='Your credit balance is low'
                  message={`You currently have ${creditStatus.currentBalance} credits remaining. Add more to avoid interruption to campaigns or AI tools.`}
                  variant='warning'
                  buttonText='Top Up Now'
                  buttonLink='/settings/workspace?view=credits'
                />
              </div>
            )}

          <div className='flex flex-wrap items-center justify-between gap-3'>
            <div className='align-center flex gap-3'>
              {editName ? (
                <input
                  onChange={e => setName(e.target.value)}
                  value={name}
                  className='rounded-lg border border-[#D3D6DA] bg-white p-3 text-[15px] outline-none placeholder:text-[#9BA2AB]'
                  placeholder='Enter Campaign Name'
                />
              ) : (
                <div className='text-2xl font-bold text-[#1D2126]'>
                  {name || 'Campaign Name'}
                </div>
              )}
              <Button
                type='button'
                onClick={() => setEditName(!editName)}
                className='flex items-center space-x-2 rounded-[48px] bg-white px-4 py-2 text-[14px] text-sm font-medium text-[#5C6167] hover:bg-gray-50'
              >
                <PenLine size={18} />
              </Button>
            </div>

            <div className='flex space-x-2'>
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
                className='flex items-center space-x-2 rounded-[48px] border border-[#D3D6DA] bg-white px-4 py-2 text-[14px] text-sm font-medium text-[#5C6167] hover:bg-gray-50'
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

          <hr className='border-0.5 my-4 border-[#E3E5E8]' />

          <div className='grid gap-4 lg:grid-cols-2 lg:gap-[50px]'>
            <form
              onSubmit={handleSubmit(handleFormSubmit)}
              className='space-y-6'
            >
              {notification && (
                <NotificationBar
                  mainMessage={notification.mainMessage}
                  message={notification.message}
                  variant={notification.variant}
                  buttonText={notification.buttonText}
                  buttonLink={notification.buttonLink}
                />
              )}
              <div className='grid grid-cols-1 gap-4'>
                <div>
                  <div className='text-xl font-semibold text-[#1D2126]'>
                    Recipients
                  </div>
                  <div className='text-xs text-[#5C6167] lg:text-sm'>
                    The people who receive your campaign.
                  </div>
                  {/* Add credit calculation display
                  {totalEmailsToSend > 0 && (
                    <div className='mt-2 rounded-lg bg-blue-50 p-3'>
                      <div className='text-sm text-blue-800'>
                        <strong>Credit Cost:</strong> {totalEmailsToSend} emails × 0.04 = {calculateRequiredCredits(totalEmailsToSend)} credits
                      </div>
                      <div className='text-xs text-blue-600'>
                        Available credits: {creditsSummary?.remaining || 0}
                      </div>
                    </div>
                  )} */}
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium text-[#1D2126]'>
                    Send To
                  </label>
                  <div className='flex min-h-[40px] flex-wrap gap-2 rounded-lg border border-[#D3D6DA] p-2'>
                    {sendToEmails.map(email => (
                      <div
                        key={email}
                        className='flex items-center rounded-md bg-[#FFF0EB] px-2 py-1 text-xs text-[#1D2126] lg:text-sm'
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
                      className={`flex-1 border-none text-sm text-[#1D2126] outline-none ${
                        Math.max(
                          0,
                          (creditsSummary?.remaining || 0) -
                            Math.ceil(totalEmailsToSend * 0.04)
                        ) <= 0
                          ? 'cursor-not-allowed opacity-50'
                          : ''
                      }`}
                      placeholder={
                        Math.max(
                          0,
                          (creditsSummary?.remaining || 0) -
                            Math.ceil(totalEmailsToSend * 0.04)
                        ) <= 0
                          ? 'Insufficient credits to add more emails'
                          : 'Type email and press Enter...'
                      }
                      onKeyDown={e => {
                        // Check if credits are insufficient
                        if (
                          Math.max(
                            0,
                            (creditsSummary?.remaining || 0) -
                              Math.ceil(totalEmailsToSend * 0.04)
                          ) <= 0
                        ) {
                          e.preventDefault()
                          return
                        }
                        handleAddEmail(e, 'send')
                      }}
                      disabled={
                        Math.max(
                          0,
                          (creditsSummary?.remaining || 0) -
                            Math.ceil(totalEmailsToSend * 0.04)
                        ) <= 0
                      }
                      ref={sendToEmailInputRef}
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
                    className='mt-3 flex cursor-pointer items-center space-x-2 px-4 text-xs text-[#5C6167] lg:text-sm'
                  >
                    <CloudUpload size={20} />
                    <div className='font-semibold'>Upload from tags</div>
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
                <hr className='border-0.5 border-[#E3E5E8]' />

                {/* Do Not Send To Emails */}
                <div>
                  <label className='mb-2 block text-sm font-medium text-[#1D2126]'>
                    Do Not Send To
                  </label>
                  <div className='flex min-h-[40px] flex-wrap gap-2 rounded-lg border border-[#D3D6DA] p-2'>
                    {dontSendToEmails.map(email => (
                      <div
                        key={email}
                        className='flex items-center rounded-md bg-[#FFF0EB] px-2 py-1 text-xs text-[#1D2126] lg:text-sm'
                      >
                        {email}
                        <button
                          type='button'
                          className='ml-2'
                          onClick={() => handleRemoveEmail(email, 'dontSend')}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <input
                      type='email'
                      className='flex-1 border-none text-sm text-[#1D2126] outline-none focus:ring-0'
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
                    className='mt-3 flex cursor-pointer items-center space-x-2 px-4 text-xs text-[#5C6167] lg:text-sm'
                  >
                    <CloudUpload size={20} />
                    <div className='font-semibold'>Upload from tags</div>
                  </div>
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

                {/* Email Cost and Recipients Progress Bar UI - Matching Figma Design */}
                <div className='space-y-4'>
                  {/* Recipients Count Header */}
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center space-x-2'>
                      <h3 className='text-lg font-medium text-gray-900'>
                        {totalEmailsToSend} recipients
                      </h3>
                    </div>
                    <div className='flex items-center text-[14px] font-normal text-[#5C6167]'>
                      {Math.max(
                        0,
                        (creditsSummary?.remaining || 0) -
                          Math.ceil(totalEmailsToSend * 0.04)
                      )}{' '}
                      credits remaining
                      <div className='group relative ml-2'>
                        <div className='mr-3 flex h-[17px] w-[17px] items-center justify-center rounded-full border-[2px] border-[#5C6167] bg-white'>
                          <span className='text-sm font-medium text-[#5C6167]'>
                            !
                          </span>
                        </div>
                        {/* Tooltip - positioned to align with left edge of icon */}
                        <div className='pointer-events-none absolute bottom-full right-2 z-10 mb-2 w-[360px] rounded-lg bg-[#353A41] px-3 py-2 text-[14px] text-[#FFFFFF] opacity-0 transition-opacity duration-200 group-hover:opacity-100'>
                          Each email costs 0.04 credits, and your total cost
                          automatically rounds to the nearest whole number (no
                          partial credits).
                          {/* Arrow pointing down to the icon */}
                          <div className='absolute right-3 top-full h-0 w-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800'></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className='space-y-2'>
                    <div className='h-[8px] w-full rounded-full bg-[#DBDEE1]'>
                      <div
                        className='h-[8px] rounded-full bg-orange-500 transition-all duration-300 ease-in-out'
                        style={{
                          width: `${calculateProgressBarWidth(
                            Math.ceil(totalEmailsToSend * 0.04),
                            creditsSummary?.remaining || 0
                          )}%`
                        }}
                      ></div>
                    </div>
                    <div className='text-[12px] font-normal text-[#9BA2AB]'>
                      Send to as many recipients as you wish, within your credit
                      limits. 
                    </div>
                  </div>
                </div>

                {creditsSummary?.remaining === 0 && (
                  <div className='my-4'>
                    <NotificationBar
                      mainMessage="You've reached your credits"
                      message={`You've used up your credits this month. To continue sending emails, please get extra credits or waiting to the next billing cycle.`}
                      variant='warning'
                      buttonText='Get More Credits'
                      buttonLink='/settings/workspace?view=credits'
                    />
                  </div>
                )}
                <hr className='border-0.5 border-[#E3E5E8]' />

                <div className='mt-5'>
                  <div className='text-xl font-semibold text-[#1D2126]'>
                    Sender
                  </div>
                  <div className='text-xs text-[#5C6167] lg:text-sm'>
                    Who is sending this email campaign?
                  </div>
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium text-[#1D2126]'>
                    Name
                  </label>
                  <input
                    {...register('senderName', {
                      required: 'Sender name is required'
                    })}
                    className='w-full rounded-lg border border-[#D3D6DA] p-3 text-sm text-[#1D2126] placeholder:text-[#9BA2AB] focus:outline-none'
                    placeholder='Enter name'
                  />
                  {errors.senderName && (
                    <span className='mt-1 text-sm text-red-500'>
                      {errors.senderName.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium text-[#1D2126]'>
                    Email Address
                  </label>
                  <Select
                    value={selectedSenderEmail}
                    onValueChange={value => {
                      setSelectedSenderEmail(value)
                      setValue('senderEmail', value, { shouldValidate: true })
                      trigger('senderEmail')
                    }}
                  >
                    <SelectTrigger className='w-full border-[#D3D6DA] text-sm text-[#1D2126] focus:outline-none'>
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
                <hr className='border-0.5 border-[#E3E5E8]' />

                <div className='alsign-center flex flex-col gap-2'>
                  <div className='text-xl font-semibold text-[#1D2126]'>
                    Subject
                  </div>
                  <div className='text-sm font-normal text-[#5C6167]'>
                    Add a subject line for this campaign. It&apos;s the first
                    thing a recipient sees and is crucial in capturing
                    attention, conveying the email&apos;s purpose, and
                    encouraging the recipient to open and read the message.
                  </div>
                </div>
                <div>
                  <label className='mb-2 block text-sm font-medium text-[#1D2126]'>
                    Subject
                  </label>
                  <input
                    {...register('subject', {
                      required: 'Subject is required'
                    })}
                    className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[15px] placeholder:text-[#9BA2AB] focus:outline-none'
                    placeholder='Add Subject of your Email'
                  />
                  {errors.subject && (
                    <span className='mt-1 text-sm text-red-500'>
                      {errors.subject.message}
                    </span>
                  )}
                </div>
                <hr className='border-0.5 border-[#E3E5E8]' />

                <div className='mt-5'>
                  <div className='text-xl font-semibold'>
                    When should you send this email
                  </div>
                </div>
                <div className='space-y-2'>
                  <div className='flex items-center space-x-2'>
                    <input
                      {...register('scheduled')}
                      className='h-4 min-h-4 w-4 min-w-4 appearance-none rounded-lg border-4 border-[#D3D6DA] bg-white checked:border-[#FE6434] checked:bg-white focus:outline-none focus:ring-0 focus:ring-offset-0'
                      placeholder=''
                      type='radio'
                      id='send-now'
                      value='send-now'
                    />
                    <label
                      htmlFor='send-now'
                      className='block text-sm font-semibold text-[#1D2126]'
                    >
                      Send Now
                    </label>
                  </div>
                  <div className='flex items-center space-x-2'>
                    <input
                      {...register('scheduled')}
                      className='h-4 min-h-4 w-4 min-w-4 appearance-none rounded-lg border-4 border-[#D3D6DA] bg-white checked:border-[#FE6434] checked:bg-white focus:outline-none focus:ring-0 focus:ring-offset-0'
                      placeholder=''
                      type='radio'
                      id='schedule'
                      value='schedule'
                    />
                    <label
                      htmlFor='schedule'
                      className='block text-sm font-semibold text-[#1D2126]'
                    >
                      Schedule
                    </label>
                  </div>
                  {selectedTime === 'schedule' && (
                    <div>
                      <label className='my-2 block text-sm font-medium text-[#1D2126]'>
                        Delivery Date
                      </label>
                      <input
                        {...register('scheduledAt')}
                        type='datetime-local'
                        className='w-full rounded-lg border border-[#D3D6DA] p-3 text-[15px] placeholder:text-[#9BA2AB] focus:outline-none'
                        placeholder='moyoroseibrahim@waltz.ai'
                      />
                    </div>
                  )}
                </div>
                <hr className='border-0.5 border-[#E3E5E8]' />

                <div className='mt-5'>
                  <div className='text-xl font-semibold text-[#1D2126]'>
                    Settings & Tracking
                  </div>
                </div>
                <div className='space-y-2'>
                  <div className='space-y-2'>
                    <div className='flex space-x-2'>
                      <input
                        {...register('trackClick')}
                        className='h-4 min-h-4 w-4 min-w-4 cursor-pointer appearance-none rounded border-2 border-[#DBDEE1] bg-[#DBDEE1] bg-center bg-no-repeat checked:border-[#FE6434] checked:bg-[#FE6434] checked:bg-[url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iMTIiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuMjg1NyA1LjI4NTcxTDEwIDIxTDMuNzE0MjkgMTQuNzE0M0w1LjI4NTcxIDEzLjE0MjlMMTAgMTcuODU3MUwxOC43MTQzIDMuNzE0MjlMMjAuMjg1NyA1LjI4NTcxWiIgZmlsbD0id2hpdGUiLz48L3N2Zz4=")] focus:outline-none'
                        placeholder=''
                        type='checkbox'
                        id='track-clicks'
                      />
                      <div className='space-y-1 text-[#646363]'>
                        <label
                          htmlFor='track-clicks'
                          className='block text-sm font-semibold text-[#1D2126]'
                        >
                          Track clicks
                        </label>
                        <div className='text-xs text-[#5C6167] lg:text-sm'>
                          Discover which email links were clicked, how many
                          times they were clicked, and who did the clicking.
                        </div>
                      </div>
                    </div>
                    <div className='flex space-x-2'>
                      <input
                        {...register('trackOpen')}
                        className='h-4 min-h-4 w-4 min-w-4 cursor-pointer appearance-none rounded border-2 border-[#DBDEE1] bg-[#DBDEE1] bg-center bg-no-repeat checked:border-[#FE6434] checked:bg-[#FE6434] checked:bg-[url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iMTIiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuMjg1NyA1LjI4NTcxTDEwIDIxTDMuNzE0MjkgMTQuNzE0M0w1LjI4NTcxIDEzLjE0MjlMMTAgMTcuODU3MUwxOC43MTQzIDMuNzE0MjlMMjAuMjg1NyA1LjI4NTcxWiIgZmlsbD0id2hpdGUiLz48L3N2Zz4=")] focus:outline-none'
                        placeholder=''
                        type='checkbox'
                        id='track-opens'
                      />
                      <div className='space-y-1 text-[#646363]'>
                        <label
                          htmlFor='track-opens'
                          className='block text-sm font-semibold text-[#1D2126]'
                        >
                          Track opens
                        </label>
                        <div className='text-xs text-[#5C6167] lg:text-sm'>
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
                  className={`flex ${isMobile ? 'w-full' : 'min-w-40'} items-center justify-center rounded-[48px] px-4 py-2.5 text-[15px] font-medium text-white ${
                    isFormDisabled
                      ? 'cursor-not-allowed bg-gray-400'
                      : 'bg-[#FE6434] hover:bg-[#FE6434]/90'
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
            <div className='pointer-events-none min-h-[500px] w-full select-none overflow-x-auto rounded-lg bg-[#FFF0EB] px-5 py-5 pb-0'>
              {htmlState.isLoading ? (
                <div className='h-full w-full animate-pulse space-y-4 bg-gray-50 p-4'>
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
