import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { JsonValue } from '@prisma/client/runtime/library'
import {
  getAllPagesByLandingId,
  getLandingPageDataById,
  getPageDataById,
  GrapesProjectData,
  saveCustomPage,
  saveLandingPage
} from './_actions/actions'
import { formatTimeAgo } from '@/utils/formDataConverter'
import { useToast } from '@/hooks/use-toast'
import { landingPageService } from '@/lib/ai-generation-axios'
import { Editor } from 'grapesjs'
import { createHeatMap, updateMotomoSite } from '@/lib/services'
import { updatePage } from '@/lib/pages-service'
import DnsSetupModal from './blocks/publish/modals/DnsSetupModal'
import SyncDomainDnsModal from './blocks/publish/modals/SyncDomainDnsModal'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { ProModal } from '@/components/shared/ProModal'
import { getCurrentEditorPageId } from '@/app/builderV2/_components/utils/editorSave'
import { getUserData, getUserSession } from '@/app/(main)/agency/(auth)/helper'

interface PublishTemplateProps {
  onClose: () => void
  onOpen: () => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  landingPageDetails: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  editor: Editor | null
  setDnsSetupModalOpen: (open: boolean) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setDnsRecord: (record: any) => void
  setSyncDomainDNSModalOpen: (open: boolean) => void
  setIsSyncDomainDNSModalOpen: (open: boolean) => void
}

const PUBLISH_STEPS = {
  MAIN: 'main',
  ADD_DOMAIN: 'add-domain',
  BRING_DOMAIN: 'bring-domain'
}

interface User {
  userId: string
  email: string
}

interface PageData {
  landingPageId: string
  createdAt: Date
  updatedAt: Date | null
  siteHsrId: number
  pageId: string
  pageName: string
  pageDescription: string
  contentJson: JsonValue
  status: boolean
  funnelId: number | null
  pagePath: string | null
  aiContentJson?: JsonValue
  aiEnhanced?: boolean | null
  conversionGoal?: number
  tagName?: string | null // Update to allow null
}

interface ExtendedEditor extends Editor {
  allPages?: { success: boolean; data?: PageData[]; error?: string }
  selectedDropdownPage?: string
}

export default function PublishTemplate({
  onClose,
  onOpen,
  landingPageDetails,
  editor,
  setDnsSetupModalOpen,
  setDnsRecord,
  setSyncDomainDNSModalOpen,
  setIsSyncDomainDNSModalOpen
}: PublishTemplateProps) {
  const publishedUrlsRef = useRef<{
    url: string | null
    utmUrl: string | null
  }>({
    url: null,
    utmUrl: null
  })
  const editorData = editor as ExtendedEditor
  console.log('selectedDropdownPage', editorData?.selectedDropdownPage)
  const { toast } = useToast()
  const userRef = useRef<User | null>(null)
  const isCheckingCertificate = useRef(false)
  const formatClientName = (email: string | undefined) => {
    if (!email) return ''
    const username = email.split('@')[0]
    return username
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/^-+|-+$/g, '')
  }

  const formatPageName = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/^-+|-+$/g, '')
  }

  const hasTLD = (domain: string) => {
    const tldPattern = /\.[a-z]{2,}$/i
    return tldPattern.test(domain)
  }

  const currentPageRef = useRef<PageData | null>(null)

  useEffect(() => {
    if (landingPageDetails?.Page && landingPageDetails?.Page?.length > 0) {
      const currentPage = landingPageDetails.Page.find(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (page: any) => page.pageName === editorData?.selectedDropdownPage
      )
      if (currentPage) {
        currentPageRef.current = {
          ...currentPage,
          tagName: currentPage.tagName || null // Ensure proper null handling
        }
      } else {
        currentPageRef.current = {
          ...landingPageDetails.Page[0],
          tagName: landingPageDetails.Page[0].tagName || null // Ensure proper null handling
        }
      }
    }
  }, [editorData?.selectedDropdownPage, landingPageDetails?.Page])

  const [step, setStep] = useState(PUBLISH_STEPS.MAIN)
  const [subDomain, setSubDomain] = useState('')
  const [domainName, setDomainName] = useState('')
  const [domainEdit, setDomainEdit] = useState(false)
  const [subPath, setSubPath] = useState('')
  const [unpublishedCount, setUnpublishedCount] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [isCopying, setIsCopying] = useState(false)
  const [isReviewingDomain, setIsReviewingDomain] = useState(false)
  const { plan } = useSubscription()
  const isPro = plan && plan.toLowerCase().includes('pro')
  const [proModalOpen, setProModalOpen] = useState(false)
  const editorPath =
    typeof window !== 'undefined' ? window.location.pathname : ''
  const [isDomainPublished, setIsDomainPublished] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [landingPageData, setLandingPageData] = useState<any>({})
  const [isDomainPendingValidation, setIsDomainPendingValidation] =
    useState(false)
  const [isCheckingDnsStatus, setIsCheckingDnsStatus] = useState(false)
  const [isPublishing, setIsPublishing] = useState<boolean>(false)
  const [isShowDomainDropdown, setIsShowDomainDropdown] = useState(false)
  const [isPublishDisabled, setIsPublishDisabled] = useState(false)
  const [isStagingViewDisabled, setIsStagingViewDisabled] = useState(
    !publishedUrlsRef.current.url
  )
  const sanitizeDomain = (domain: string) => {
    return domain.startsWith('-') ? domain.substring(1) : domain
  }
  useEffect(() => {
    if (publishedUrlsRef.current.url) {
      setIsStagingViewDisabled(false)
    }
  }, [publishedUrlsRef.current.url])
  const [isCopyDisabled, setIsCopyDisabled] = useState(false)
  const [domainData, setDomainData] = useState<{
    userDomain?: string
    allocatedDomain?: string
    certAttached?: boolean | ''
    allocatedDomainPublishedAt?: string | Date
  }>({})

  useEffect(() => {
    // Get user data from helper                                                                                                                                                                                                                                                                                                                                                                                                                  s
    if (domainData?.allocatedDomain) {
      setSubDomain(domainData?.allocatedDomain || '')
    } else {
      const userData = getUserData()
      userRef.current = userData as User

      // Set the initial subdomain with user data
      const formattedDomain = `${formatClientName(userData?.email)}-${formatPageName(landingPageDetails?.name || '')}`
      setSubDomain(sanitizeDomain(formattedDomain))
    }
  }, [landingPageDetails?.name, domainData])

  const handleCustomDomainSelection = useCallback(async () => {
    if (domainData?.certAttached) {
      setIsPublishDisabled(false)
      return
    }

    if (isCheckingCertificate.current) return
    isCheckingCertificate.current = true

    setIsPublishDisabled(true)
    setIsStagingViewDisabled(true)
    try {
      const response = await landingPageService.updateCertificate({
        landing_page_id: landingPageDetails?.landingPageId || ''
      })

      const certStatus = response?.results?.[0]

      if (!certStatus) {
        toast({
          variant: 'destructive',
          description: 'Invalid response format',
          duration: 3000
        })
        return
      }

      if (certStatus.certificate_status === 'ISSUED') {
        toast({
          description: 'Certificate is ready',
          duration: 3000
        })
        setIsPublishDisabled(false)
      } else if (certStatus.certificate_status === 'PENDING_VALIDATION') {
        toast({
          variant: 'destructive',
          description: certStatus.message || 'Certificate is still in review',
          duration: 3000
        })
      } else if (certStatus.error) {
        toast({
          variant: 'destructive',
          description: certStatus.error || 'Certificate is still in review',
          duration: 3000
        })
      }
    } catch (error) {
      console.error('Error checking certificate status:', error)
      toast({
        variant: 'destructive',
        description: 'Failed to check certificate status',
        duration: 3000
      })
    } finally {
      isCheckingCertificate.current = false
    }
  }, [domainData?.certAttached, landingPageDetails?.landingPageId, toast])

  useEffect(() => {
    // Only run this effect if we have a valid subdomain
    if (!subDomain) return

    if (subDomain === domainData?.allocatedDomain) {
      // For allocated domain, just enable publish
      setIsPublishDisabled(false)
      setIsStagingViewDisabled(!publishedUrlsRef.current.url)
    } else if (subDomain === domainData?.userDomain) {
      // For custom domain, check certificate
      if (domainData?.certAttached) {
        setIsPublishDisabled(false)
        setIsStagingViewDisabled(!publishedUrlsRef.current.url)
      } else {
        // Only call once when domain changes
        handleCustomDomainSelection()
      }
    } else {
      // For new domains
      setIsPublishDisabled(false)
      setIsStagingViewDisabled(!publishedUrlsRef.current.url)
    }
  }, [
    subDomain,
    domainData,
    handleCustomDomainSelection,
    publishedUrlsRef.current.url
  ])

  // Add click outside handler for domain dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const dropdownBtn = document.querySelector('#domain-dropdown-btn')
      const dropdown = document.querySelector('#domain-dropdown')

      if (
        dropdownBtn &&
        dropdown &&
        !dropdownBtn.contains(e.target as Node) &&
        !dropdown.contains(e.target as Node)
      ) {
        setIsShowDomainDropdown(false)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [])

  const onBackStep = () => {
    switch (step) {
      case PUBLISH_STEPS.ADD_DOMAIN:
        setStep(PUBLISH_STEPS.MAIN)
        break
      case PUBLISH_STEPS.BRING_DOMAIN:
        setStep(PUBLISH_STEPS.ADD_DOMAIN)
      default:
        break
    }
  }

  const reviewDomainSteps = async () => {
    setIsReviewingDomain(true)
    try {
      if (!hasTLD(domainName)) {
        toast({
          variant: 'destructive',
          description:
            'Please enter a valid domain with extension (e.g., .com, .io)',
          duration: 3000
        })
        return
      }

      const response = await landingPageService.createInfrastructure({
        landing_page_id: landingPageDetails?.landingPageId || '',
        client_name: formatClientName(userRef.current?.email),
        custom_domain: domainName
      })

      if (response.message === 'Resources created successfully') {
        const records = response.resources.dns_setup.records
        const dnsRecords = {
          validation: {
            name: records[0].name,
            value: records[0].value
          },
          distribution: {
            name: records[1].name,
            value: records[1].value
          }
        }
        // Use the props to set state at parent level
        setDnsRecord(dnsRecords)
        setDnsSetupModalOpen(true)
      } else {
        throw new Error('Failed to create infrastructure')
      }
    } catch (error) {
      console.error('Error creating infrastructure:', error)

      // Extract the actual error message from the response
      let errorMessage = 'Failed to create infrastructure. Please try again.'

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const errorResponse = (error as { response?: { data: any } })?.response
        ?.data

      if (errorResponse) {
        // Try to extract the message about resources already being created
        if (
          typeof errorResponse.detail === 'string' &&
          errorResponse.detail.includes('Resources have already been created')
        ) {
          errorMessage =
            'This domain has already been set up for this landing page.'
        } else if (errorResponse.message) {
          errorMessage = errorResponse.message
        } else if (errorResponse.detail) {
          // If it's a structured error like the one in your example, extract just the meaningful part
          const detailStr = String(errorResponse.detail)
          if (detailStr.includes('Resources have already been created')) {
            errorMessage =
              'This domain has already been set up for this landing page.'
          }
        }
      }

      toast({
        variant: 'destructive',
        description: errorMessage,
        duration: 3000
      })
    } finally {
      setIsReviewingDomain(false)
    }
  }

  const checkDnsConfiguration = async () => {
    setIsCheckingDnsStatus(true)
    try {
      // First, check certificate status
      const certResponse = await landingPageService.updateCertificate({
        landing_page_id: landingPageDetails?.landingPageId || ''
      })

      const certStatus = certResponse?.results?.[0]

      // Extract DNS records from landingPageDetails.createdResources
      let dnsRecords = null

      // Parse createdResources if it's stored as a string
      const createdResources =
        typeof landingPageDetails.createdResources === 'string'
          ? JSON.parse(landingPageDetails.createdResources)
          : landingPageDetails.createdResources

      if (createdResources?.resources?.dns_setup?.records) {
        const records = createdResources.resources.dns_setup.records
        dnsRecords = {
          validation: {
            name: records[0].name,
            value: records[0].value
          },
          distribution: {
            name: records[1].name,
            value: records[1].value
          }
        }
      }

      // If we have certificate status info
      if (certStatus) {
        if (certStatus.certificate_status === 'ISSUED') {
          toast({
            description:
              'Certificate is ready and domain is properly configured',
            duration: 3000
          })
          setIsDomainPendingValidation(false)
          return
        } else if (certStatus.certificate_status === 'PENDING_VALIDATION') {
          toast({
            variant: 'destructive',
            description: certStatus.message || 'Certificate is still in review',
            duration: 3000
          })
        } else if (certStatus.error) {
          toast({
            variant: 'destructive',
            description: certStatus.error || 'Certificate validation failed',
            duration: 3000
          })
        }
      }

      // If we have DNS records, open the setup modal
      if (dnsRecords) {
        setDnsRecord(dnsRecords)
        setDnsSetupModalOpen(true)
      } else {
        // If no records available, open the sync modal
        setIsSyncDomainDNSModalOpen(true)
      }
    } catch (error) {
      console.error('Error checking DNS configuration:', error)
      toast({
        variant: 'destructive',
        description: 'Failed to check DNS configuration',
        duration: 3000
      })
    } finally {
      setIsCheckingDnsStatus(false)
    }
  }

  const handleCopyPage = async () => {
    try {
      const pageValue = subPath.trim().toLowerCase()
      const domainValue = subDomain.trim()

      const latestPagePath = currentPageRef.current?.pagePath || pageValue
      setSubPath(pageValue ?? latestPagePath)

      // Check both inputs
      if (!pageValue && !domainValue) {
        toast({
          variant: 'destructive',
          description: 'Please enter both site name and subdomain',
          duration: 3000
        })
        return
      }

      if (!domainValue) {
        toast({
          variant: 'destructive',
          description: 'Please enter a subdomain',
          duration: 3000
        })
        return
      }

      if (!pageValue) {
        toast({
          variant: 'destructive',
          description: 'Please enter a site name',
          duration: 3000
        })
        return
      }
      setIsCopyDisabled(true)
      const projectData = editor?.getProjectData() as GrapesProjectData
      const pageName = `${subPath.toLowerCase()}`
      // const websiteURL = hasAllocatedDomain
      //   ? domainInput.value
      //   : `${placeholderText}`
      const websiteURL =
        (domainData?.allocatedDomain
          ? domainData?.allocatedDomain || subDomain
          : subDomain ||
            `${formatClientName(userRef.current?.email)}-${formatPageName(landingPageDetails?.name || '')}`
        )
          // ).replace('.waltz-ai.com', '') + '.waltz-ai.com' // Replace to wz.tc
          .replace(`.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`, '') +
        `.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`
      if (!pageName && !websiteURL) {
        toast({
          variant: 'destructive',
          description: 'Please enter either page name or website URL',
          duration: 3000
        })
        return
      }

      setIsPublishDisabled(true)
      setIsCopyDisabled(true)
      setIsCopying(true)

      // console.log(
      //   'payload saveCustomPage',
      //   landingPageDetails?.landingPageId || '',
      //   projectData,
      //   pageName,
      //   landingPageDetails?.utmParams || null,
      //   websiteURL
      // )

      const result = await saveCustomPage(
        landingPageDetails?.landingPageId || '',
        projectData,
        pageName,
        landingPageDetails?.utmParams || null,
        websiteURL,
        currentPageRef.current?.pageId
      )

      // console.log('result saveCustomPage', result)

      // console.log('result saveCustomPage', result)

      if (result?.success) {
        // Refresh the publish panel to show updated data
        toast({
          description: 'Page saved successfully',
          duration: 2000,
          className: 'border-green-500'
        })
      } else {
        toast({
          variant: 'destructive',
          description: (result?.error as string) || 'Failed to save page',
          duration: 3000
        })
      }
    } catch (error) {
      console.error('Error saving page:', error)
      toast({
        variant: 'destructive',
        description:
          error instanceof Error ? error.message : 'Failed to save page',
        duration: 3000
      })
    } finally {
      setIsPublishDisabled(false)
      setIsCopyDisabled(false)
      setIsCopying(false)
    }
  }

  const handleSelectDomain = async (value: string) => {
    setSubDomain(value)
    if (domainData?.allocatedDomain) {
      if (value === domainData.allocatedDomain) {
        setIsPublishDisabled(false)
      } else if (value === domainData.userDomain) {
        if (domainData.certAttached) {
          setIsPublishDisabled(false)
          setIsStagingViewDisabled(false)
        } else {
          handleCustomDomainSelection()
        }
      } else {
        setIsPublishDisabled(true)
        setIsStagingViewDisabled(true)
      }
    } else if (domainData?.userDomain) {
      handleCustomDomainSelection()
    }
  }

  const onPublish = async () => {
    setIsPublishing(true)
    setIsPublishDisabled(true)
    setIsStagingViewDisabled(true)
    try {
      const isCustomDomain = subDomain === domainData?.userDomain
      const subdomain = isCustomDomain
        ? subDomain.replace(`.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`, '')
        : subDomain.endsWith(`.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`)
          ? subDomain.replace(`.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`, '')
          : `${subDomain.replace(/[^a-zA-Z0-9-]/g, '').replace(`.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`, '')}`
            ? subDomain.replace('.waltz-ai.com', '')
            : subDomain.endsWith('.waltz-ai.com')
              ? subDomain.replace('.waltz-ai.com', '')
              : `${subDomain.replace(/[^a-zA-Z0-9-]/g, '').replace('.waltz-ai.com', '')}`

      const currentPageId = getCurrentEditorPageId(editor as Editor)
      const response = await landingPageService.publishTemplate({
        subdomain,
        landingPageId: landingPageDetails?.landingPageId || '',
        pageId: currentPageId || '',
        funnelName: currentPageRef.current?.pageName,
        siteId: landingPageDetails?.siteId || 0,
        pagePath: subPath.toLowerCase(),
        customDomain: isCustomDomain
      })

      if (response.message === 'Template published successfully!') {
        publishedUrlsRef.current = {
          url: response.url || null,
          utmUrl: response.utmUrl || null
        }

        if (response.url) {
          const projectData = editor?.getProjectData() as GrapesProjectData
          const subPathText = subPath.trim().toLowerCase()
          // console.log(
          //   'NEXT_PUBLIC_SHORT_DOMAIN',
          //   process.env.NEXT_PUBLIC_SHORT_DOMAIN
          // )
          const websiteURL =
            (domainData?.allocatedDomain
              ? domainData?.allocatedDomain || subDomain
              : subDomain ||
                `${formatClientName(userRef.current?.email)}-${formatPageName(landingPageDetails?.name || '')}`
            ).replace(
              /\.waltz-ai\.com|\.wz\.tc|\.\${process\.env\.NEXT_PUBLIC_SHORT_DOMAIN}/g,
              ''
            ) + `.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`

          if (subPath) {
            ;(async () => {
              await saveCustomPage(
                landingPageDetails?.landingPageId || '',
                projectData,
                subPathText,
                landingPageDetails?.utmParams || null,
                websiteURL,
                currentPageRef.current?.pageId
              )
            })()
          }
          return Promise.all([
            saveLandingPage(
              landingPageDetails?.landingPageId || '',
              // page?.pageId || '',
              currentPageRef.current?.pageId || '',
              projectData,
              landingPageDetails?.utmParams || null,
              response.url
            ),
            updateMotomoSite(
              landingPageDetails?.siteId || 0,
              landingPageDetails?.name || '',
              'UTC',
              response.url
            ),
            createHeatMap(
              landingPageDetails?.siteId || 0,
              // page?.pageName || '',
              currentPageRef.current?.pageName || '',
              response.url,
              currentPageRef.current?.pageId || ''
            )
              .then(createHeatMapResponse => {
                return updatePage(currentPageRef.current?.pageId || '', {
                  siteHsrId: createHeatMapResponse?.idSiteHsr || -1
                })
              })
              .then(() => {
                if (
                  publishedUrlsRef.current.url ||
                  publishedUrlsRef.current.utmUrl
                ) {
                  setIsStagingViewDisabled(false)
                }
                setIsPublishDisabled(false)
              })
          ])
        }
      } else {
        // console.log('in else block')

        throw new Error('Failed to publish')
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        description:
          error instanceof Error ? error.message : 'Failed to publish',
        duration: 3000
      })
      console.error('Error publishing:', error)
    } finally {
      setIsPublishing(false)
    }
  }

  // Add a debug log to see the values
  useEffect(() => {
    const shouldShow =
      !!domainData?.userDomain && domainData?.certAttached === false

    setIsDomainPendingValidation(shouldShow)
  }, [
    domainData?.userDomain,
    domainData?.certAttached,
    landingPageDetails?.createdResources
  ])

  useEffect(() => {
    setIsLoading(true)
    const fetchData = async () => {
      const pagesResult = await getAllPagesByLandingId(
        landingPageDetails.landingPageId
      )

      const pages = pagesResult?.success ? pagesResult?.data : []
      const unpublishedCount =
        pages?.filter(page => !page.publishedStatus).length || 0
      setUnpublishedCount(unpublishedCount)
      const landingPageData = await getLandingPageDataById(
        landingPageDetails?.landingPageId || ''
      )
      setLandingPageData(landingPageData?.data || {})
      setIsDomainPublished(!!landingPageData?.data?.allocatedDomainPublishedAt)
      setDomainData({
        userDomain: landingPageData?.data?.userDomain || '',
        allocatedDomain: landingPageData?.data?.allocatedDomain?.startsWith('-')
          ? landingPageData?.data?.allocatedDomain.substring(1)
          : landingPageData?.data?.allocatedDomain || '',
        certAttached: landingPageData?.data?.certAttached || '',
        allocatedDomainPublishedAt:
          landingPageData?.data?.allocatedDomainPublishedAt || ''
      })
      const pageData = await getPageDataById(
        currentPageRef.current?.pageId || ''
      )
      const currentPagePath = pageData?.data?.pagePath || ''
      setSubPath(current => (current ? current : currentPagePath))
      setIsLoading(false)
    }
    fetchData()
  }, [landingPageDetails?.landingPageId, currentPageRef.current?.pageId])

  return (
    <>
      <div
        className='fixed left-0 top-11 z-20 h-screen w-screen bg-black/15'
        onClick={() => onClose()}
      />
      <div
        className='fixed right-0 top-11 z-[99999] flex h-screen w-[400px] flex-col bg-[#2D3239] p-6 text-white shadow-2xl'
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className='mb-6 flex items-center gap-2'>
          {step !== PUBLISH_STEPS.MAIN && (
            <button
              onClick={() => onBackStep()}
              className='bg cursor-pointer border-none p-0 text-lg text-white'
              aria-label='Back'
            >
              <img src='/images/back.svg' alt='save' className='w-6' />
            </button>
          )}
          <div className='flex-1 text-lg font-semibold'>
            {step === PUBLISH_STEPS.MAIN && 'Publish Website'}
            {step === PUBLISH_STEPS.ADD_DOMAIN && 'Add Domain'}
            {step === PUBLISH_STEPS.BRING_DOMAIN && 'Bring Your Domain'}
          </div>
          <button
            onClick={onClose}
            className='cursor-pointer rounded-full border-none bg-gray-900 p-1 text-xl text-white'
            aria-label='Close'
          >
            <img src='/images/close.svg' alt='save' className='w-4' />
          </button>
        </div>

        {/* Step Content */}
        {step === PUBLISH_STEPS.MAIN && (
          <div className='gjs-blocks-c'>
            <div id='publish-panel-content'>
              <div id='publish-notification-bar'>
                {unpublishedCount > 0 ? (
                  <div className='mb-4 flex items-center gap-2 rounded-md bg-[#1E1E1E] p-3'>
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 24 24'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M12 9V13M12 17H12.01M7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21Z'
                        stroke='white'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                    </svg>
                    <span className='text-sm text-white'>
                      You have unpublished{' '}
                      <a href='#' className='text-primary-500 underline'>
                        {unpublishedCount} pages
                      </a>
                    </span>
                  </div>
                ) : null}
              </div>
              <div className='mb-4 w-full'>
                <label className='mb-2 block text-left text-sm font-medium text-white'>
                  Website URL
                </label>
                {isLoading ? (
                  <div className='relative w-full' id='domain-input-container'>
                    <select
                      id='domain-type'
                      className='h-10 w-full cursor-not-allowed appearance-auto truncate rounded-md border border-gray-600 bg-gray-900 bg-[right_8px_center] bg-no-repeat px-3 py-2 pr-10 text-sm text-white outline-none'
                      disabled
                    >
                      <option>Loading domains...</option>
                    </select>
                  </div>
                ) : (
                  <div className='relative w-full' id='domain-input-container'>
                    {domainData?.allocatedDomain && !domainData?.userDomain ? (
                      <select
                        id='domain-type'
                        className='h-10 w-full cursor-pointer appearance-auto truncate rounded-md border border-gray-600 bg-gray-900 bg-[right_8px_center] bg-no-repeat px-3 py-2 pr-10 text-sm text-white outline-none'
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                          handleSelectDomain(e.target.value)
                        }
                      >
                        {domainData?.allocatedDomain ? (
                          <option value={domainData?.allocatedDomain}>
                            {domainData?.allocatedDomain}
                          </option>
                        ) : null}
                      </select>
                    ) : domainData?.allocatedDomain &&
                      domainData?.userDomain ? (
                      <select
                        id='domain-type'
                        className='h-10 w-full cursor-pointer appearance-auto truncate rounded-md border border-gray-600 bg-gray-900 bg-[right_8px_center] bg-no-repeat px-3 py-2 pr-10 text-sm text-white outline-none'
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                          handleSelectDomain(e.target.value)
                        }
                      >
                        {domainData?.allocatedDomain ? (
                          <option value={domainData?.allocatedDomain}>
                            {domainData?.allocatedDomain}{' '}
                          </option>
                        ) : null}

                        {domainData?.userDomain ? (
                          <option value={domainData?.userDomain}>
                            {domainData?.userDomain}{' '}
                            {domainData?.certAttached ? '' : '⏳'}
                          </option>
                        ) : null}
                      </select>
                    ) : // Case 4: Only custom domain exists
                    domainData?.userDomain ? (
                      <div className='relative'>
                        <input
                          type='text'
                          id='domain-type'
                          className='h-10 w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 pr-10 text-sm text-white'
                          value={subDomain}
                          placeholder='Enter subdomain'
                          onInput={e => setSubDomain(e.currentTarget.value)}
                        />
                        <button
                          id='domain-dropdown-btn'
                          className='absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-gray-700'
                          type='button'
                          onClick={() =>
                            setIsShowDomainDropdown(!isShowDomainDropdown)
                          }
                        >
                          <svg
                            width='16'
                            height='16'
                            viewBox='0 0 20 20'
                            fill='none'
                            stroke='currentColor'
                            className='text-gray-400'
                          >
                            <path
                              d='M5 7.5L10 12.5L15 7.5'
                              strokeWidth='1.5'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                          </svg>
                        </button>
                        {isShowDomainDropdown && domainData?.userDomain && (
                          <div
                            id='domain-dropdown'
                            className='absolute z-10 mt-1 w-full rounded-md border border-gray-600 bg-gray-900 shadow-lg'
                          >
                            <div className='py-1'>
                              <button
                                type='button'
                                className='flex w-full items-center justify-between px-3 py-2 text-left text-sm text-white hover:bg-gray-700'
                                onClick={() => {
                                  setSubDomain(domainData.userDomain || '')
                                  setIsShowDomainDropdown(false)
                                }}
                              >
                                {domainData.userDomain}
                                {domainData.certAttached ? '' : '⏳'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      // Case 1: No domains exist
                      <input
                        type='text'
                        id='domain-type'
                        className='h-10 w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 pr-10 text-sm text-white'
                        value={subDomain}
                        placeholder='Enter subdomain'
                        onInput={e => setSubDomain(e.currentTarget.value)}
                      />
                    )}
                  </div>
                )}
              </div>
              {domainData?.allocatedDomainPublishedAt ? (
                <div className='mb-4 mt-2 flex items-center gap-2'>
                  <span className='inline-block h-3 w-3 rounded-full bg-green-500'></span>
                  <span className='text-sm text-green-500'>
                    Published{' '}
                    {formatTimeAgo(domainData?.allocatedDomainPublishedAt)}
                  </span>
                </div>
              ) : (
                ''
              )}
              {/* DNS Configuration Checker - Show when domain needs validation */}
              {(isDomainPendingValidation ||
                (domainData?.userDomain && !domainData?.certAttached) ||
                (domainData?.userDomain &&
                  landingPageDetails?.createdResources)) && (
                <div className='mb-4 rounded-md border border-amber-400/30 bg-amber-500/10 p-3'>
                  <div className='flex items-start gap-2'>
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 24 24'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                      className='mt-0.5 text-amber-400'
                    >
                      <path
                        d='M12 9V13M12 17H12.01M7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21Z'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                    </svg>
                    <div className='flex-1'>
                      <p className='text-sm text-amber-400'>
                        Domain{' '}
                        <span className='font-medium'>
                          {domainData?.userDomain}
                        </span>{' '}
                        is pending DNS validation
                      </p>
                      <p className='mt-1 text-xs text-gray-300'>
                        Check your DNS configuration or reopen the setup guide
                        to complete domain validation
                      </p>
                      <button
                        onClick={checkDnsConfiguration}
                        disabled={isCheckingDnsStatus}
                        className='mt-2 rounded-md bg-amber-500/20 px-3 py-1 text-xs font-medium text-amber-400 hover:bg-amber-500/30'
                      >
                        {isCheckingDnsStatus ? (
                          <div className='flex items-center gap-1'>
                            <div className='h-3 w-3 animate-spin rounded-full border border-amber-400/30 border-t-amber-400'></div>
                            <span>Checking...</span>
                          </div>
                        ) : (
                          'Check DNS Configuration'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
              <div className='mb-4'>
                <div className='flex gap-2'>
                  <input
                    type='text'
                    className='flex h-10 w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 text-sm text-white placeholder-gray-400'
                    placeholder='/sitename'
                    id='sub-path'
                    disabled={isLoading}
                    value={subPath}
                    onChange={e => setSubPath(e.target.value)}
                  />
                  <button
                    id='copy-page-btn'
                    disabled={isLoading || isCopyDisabled}
                    className='aspect-square h-10 rounded-full border border-gray-600 bg-gray-900 p-2 text-white hover:bg-gray-700 disabled:hover:bg-gray-700'
                    onClick={() => handleCopyPage()}
                  >
                    {isCopying ? (
                      <div className='h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white'></div>
                    ) : (
                      <img src='/images/save.svg' alt='copy' className='w-6' />
                    )}
                  </button>
                </div>
                <p className='font-inter mt-2 text-left text-[12px] font-normal leading-[16px] text-[#A7A5A5] underline-offset-[from-font] [text-decoration-skip-ink:none]'>
                  Sub Path allows to create sub pages with using sub domains
                  ex.yoursite.com/blog
                </p>
              </div>
              {!isLoading && !domainData?.userDomain ? (
                <div className='mb-6'>
                  <button
                    id='add-domain-btn'
                    className={`flex items-center gap-2 text-sm ${
                      isPro
                        ? 'text-white hover:text-primary-500'
                        : 'text-gray-400'
                    }`}
                    onClick={e => {
                      if (!isPro) {
                        setProModalOpen(true)
                      } else {
                        e.preventDefault()
                        setStep(PUBLISH_STEPS.ADD_DOMAIN)
                      }
                    }}
                  >
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                    >
                      <path d='M12 4v16m8-8H4' />
                    </svg>
                    Add new domain
                  </button>
                </div>
              ) : null}
              <div className='mt-3 flex gap-3'>
                <button
                  id='view-staging-btn'
                  disabled={
                    isPublishing ||
                    (!isDomainPublished && !publishedUrlsRef.current.url)
                  }
                  className='flex-1 rounded-full border-none bg-[#ff6b35] py-2 text-sm font-semibold text-white disabled:bg-gray-900 disabled:text-gray-disabled'
                  onClick={() => {
                    if (publishedUrlsRef.current.url) {
                      window.open(publishedUrlsRef.current.url, '_blank')
                    } else if (
                      isDomainPublished &&
                      domainData?.allocatedDomain
                    ) {
                      const domainUrl = landingPageData?.url
                      window.open(domainUrl, '_blank')
                    } else {
                      toast({
                        variant: 'destructive',
                        description:
                          'Please publish the site first to preview it',
                        duration: 3000
                      })
                    }
                  }}
                >
                  {isPublishing ? (
                    <div className='flex items-center justify-center gap-2'>
                      <div className='h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white'></div>
                      <span>Loading...</span>
                    </div>
                  ) : (
                    <>Preview Site</>
                  )}
                </button>
                <button
                  id='publish-staging-btn'
                  disabled={isLoading || isPublishDisabled || isPublishing}
                  className='flex-1 rounded-full border-none bg-[#ff6b35] py-2 text-sm font-semibold text-white disabled:opacity-50'
                  onClick={() => onPublish()}
                >
                  {isPublishing ? (
                    <div className='flex items-center justify-center gap-2'>
                      <div className='h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white'></div>
                      <span>Publishing...</span>
                    </div>
                  ) : (
                    <>Publish</>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === PUBLISH_STEPS.ADD_DOMAIN && (
          <>
            <div className='mb-6 w-full'>
              <label className='mb-2 block text-left text-sm font-medium text-white'>
                Domain Name
              </label>
              <input
                type='text'
                className='flex h-10 w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 text-sm text-white placeholder-gray-400'
                placeholder='e.g example.com'
                id='domain-name'
                value={domainName}
                onChange={e => setDomainName(e.target.value)}
              />
            </div>
            <button
              disabled={!domainName}
              className='w-full rounded-full border-none bg-[#ff6b35] py-2 text-sm font-semibold text-white disabled:opacity-50'
              onClick={() => setStep(PUBLISH_STEPS.BRING_DOMAIN)}
            >
              Continue
            </button>
          </>
        )}

        {step === PUBLISH_STEPS.BRING_DOMAIN && (
          <>
            <div className='mb-2'>
              <label className='block text-left text-sm font-medium text-white'>
                Domain Name
              </label>
              <div className='flex items-center justify-between'>
                <input
                  type='text'
                  className='h-10 w-full rounded-md border-0 bg-[#383D48] px-3 py-2 text-sm text-[#F6F6F6] focus:outline-none'
                  placeholder='sitename.com'
                  value={domainName}
                  id='domain-display'
                  readOnly={!domainEdit}
                  onChange={e => setDomainName(e.target.value)}
                />
                <button
                  className='ml-2 text-white hover:text-gray-300'
                  onClick={() => setDomainEdit(true)}
                  id='edit-domain-btn'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 20 20'
                    fill='none'
                  >
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M2.74408 13.0893L11.25 4.58334C12.4006 3.43275 14.2661 3.43275 15.4167 4.58334C16.5673 5.73394 16.5673 7.59942 15.4167 8.75001L6.91074 17.2559C6.75446 17.4122 6.5425 17.5 6.32149 17.5H3.33333C2.8731 17.5 2.5 17.1269 2.5 16.6667V13.6785C2.5 13.4575 2.5878 13.2455 2.74408 13.0893ZM14.5328 7.86613L6.1489 16.25H3.75V13.8511L12.1339 5.46723C12.7963 4.80479 13.8703 4.80479 14.5328 5.46723C15.1952 6.12966 15.1952 7.20369 14.5328 7.86613Z'
                      fill='white'
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className='mb-6 text-xs text-[#a3a3a3]'>
              You&apos;ll need to log in to your domain provider to update your
              DNS records. We&apos;ll guide you through this steps.
            </div>
            <button
              disabled={!domainName}
              className='w-full rounded-full border-none bg-[#ff6b35] py-2 text-sm font-semibold text-white disabled:opacity-50'
              onClick={() => reviewDomainSteps()}
            >
              {isReviewingDomain ? (
                <div className='flex items-center justify-center gap-2'>
                  <div className='h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white'></div>
                  <span>Processing...</span>
                </div>
              ) : (
                <>Review Steps</>
              )}
            </button>
          </>
        )}
      </div>
      {!isPro && (
        <ProModal
          open={proModalOpen}
          onOpenChange={setProModalOpen}
          title='Custom domain publishing'
          imageSrc='/images/proplan/domain-pro-modal.png'
          redirectURL={editorPath}
        />
      )}
    </>
  )
}
