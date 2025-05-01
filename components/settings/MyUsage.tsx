'use client'
import React, { use, useEffect, useState } from 'react'
import {
  getEmailCredits,
  EmailCredits1,
  topUpEmailCredits,
  getEmailsMyUsage
} from '@/lib/email-services'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'

interface EmailConfigurationUsageProps {
  status: string
}

const MyUsage: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [emailCredits, setEmailCredits] = useState<EmailCredits1 | null>(null)
  const [showComingSoonModal, setShowComingSoonModal] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  // useEffect(() => {
  const getTopupDetails = async (plan: string) => {
    try {
      const response = await topUpEmailCredits(plan)

      router.push(response?.url as string)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    const fetchEmailCredits = async () => {
      setLoading(true)
      try {
        const credits = await getEmailsMyUsage()
        if (credits) {
          setEmailCredits(credits as unknown as EmailCredits1)
        } else {
          toast({
            title: 'Error',
            description: 'Failed to load email usage data',
            variant: 'destructive'
          })
        }
      } catch (error) {
        console.error('Error fetching email credits:', error)
        toast({
          title: 'Error',
          description: 'Failed to load email usage data',
          variant: 'destructive'
        })
      } finally {
        setLoading(false)
      }
    }

    fetchEmailCredits()
  }, [toast])

  console.log('Email credits', emailCredits?.quotas)

  const handleNeedMore = () => {
    setShowComingSoonModal(true)
  }
  return (
    <>
      {loading ? (
        <div className='my-6 flex justify-center'>
          <div className='h-6 w-6 animate-spin rounded-full border-b-2 border-t-2 border-[#2E6CFF]'></div>
        </div>
      ) : (
        <div className='flex flex-col gap-6 bg-white p-6'>
          {/* Usage Limits Section */}
          <div className='space-y-4 rounded-xl border p-6 shadow-sm'>
            <h2 className='text-lg font-semibold'>Usage limits</h2>
            <div className='flex items-start gap-2 rounded-md border bg-ui-solitude p-3 text-sm'>
              <svg
                width='20'
                height='20'
                viewBox='0 0 20 20'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20ZM10.8629 5.87963C10.8733 5.39691 10.4848 5 10.002 5C9.51937 5 9.13098 5.39656 9.14103 5.87907L9.25294 11.2536C9.26141 11.6603 9.59349 11.9855 10.0002 11.9855C10.4068 11.9855 10.7388 11.6606 10.7475 11.2541L10.8629 5.87963ZM9.29091 14.6908C9.48788 14.8969 9.72424 15 10 15C10.1818 15 10.347 14.9533 10.4955 14.8599C10.647 14.7633 10.7682 14.6345 10.8591 14.4734C10.953 14.3124 11 14.1337 11 13.9372C11 13.6473 10.9 13.3994 10.7 13.1932C10.503 12.9871 10.2697 12.8841 10 12.8841C9.72424 12.8841 9.48788 12.9871 9.29091 13.1932C9.09697 13.3994 9 13.6473 9 13.9372C9 14.2335 9.09697 14.4847 9.29091 14.6908Z'
                  fill='#2E6CFF'
                />
              </svg>
              <p>
                <p>
                  Once you&apos;ve reached your limit for{' '}
                  <strong>Web Pages, AI Generated Images</strong>, and{' '}
                  <strong>AI Image Edits</strong> this month, don&apos;t worry!
                  These limits will reset at the beginning of your next billing
                  cycle.
                </p>
              </p>
            </div>
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
              <UsageCard
                title='Web pages'
                used={emailCredits?.quotas?.landingPages.used}
                showInfoIcon={true}
                total={emailCredits?.quotas?.landingPages.total}
                icon={
                  <svg
                    width='48'
                    height='48'
                    viewBox='0 0 48 48'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <rect width='48' height='48' rx='24' fill='#CCE3FF' />
                    <path
                      d='M20 17.5C20 18.0523 19.5523 18.5 19 18.5C18.4477 18.5 18 18.0523 18 17.5C18 16.9477 18.4477 16.5 19 16.5C19.5523 16.5 20 16.9477 20 17.5Z'
                      fill='#0073FF'
                    />
                    <path
                      d='M22 18.5C22.5523 18.5 23 18.0523 23 17.5C23 16.9477 22.5523 16.5 22 16.5C21.4477 16.5 21 16.9477 21 17.5C21 18.0523 21.4477 18.5 22 18.5Z'
                      fill='#0073FF'
                    />
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M14.25 19C14.25 16.3766 16.3766 14.25 19 14.25H29C31.6234 14.25 33.75 16.3766 33.75 19V29C33.75 31.6234 31.6234 33.75 29 33.75H19C16.3766 33.75 14.25 31.6234 14.25 29V19ZM19 15.75C17.2051 15.75 15.75 17.2051 15.75 19V19.25H32.25V19C32.25 17.2051 30.7949 15.75 29 15.75H19ZM32.25 20.75H15.75V29C15.75 30.7949 17.2051 32.25 19 32.25H29C30.7949 32.25 32.25 30.7949 32.25 29V20.75Z'
                      fill='#0073FF'
                    />
                  </svg>
                }
              />
              <UsageCard
                title='AI Generated Images'
                used={emailCredits?.quotas?.imageGeneration?.used}
                showInfoIcon={true}
                total={emailCredits?.quotas?.imageGeneration?.total}
                icon={
                  <svg
                    width='48'
                    height='48'
                    viewBox='0 0 48 48'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <rect width='48' height='48' rx='24' fill='#CCFAFF' />
                    <path
                      d='M27.6117 14.4259C27.4016 13.858 26.5984 13.858 26.3883 14.4259L26.0974 15.212C26.0313 15.3905 25.8905 15.5313 25.712 15.5974L24.9259 15.8883C24.358 16.0984 24.358 16.9016 24.9259 17.1117L25.712 17.4026C25.8905 17.4687 26.0313 17.6095 26.0974 17.788L26.3883 18.5741C26.5984 19.142 27.4016 19.142 27.6117 18.5741L27.9026 17.788C27.9687 17.6095 28.1095 17.4687 28.288 17.4026L29.0741 17.1117C29.642 16.9016 29.642 16.0984 29.0741 15.8883L28.288 15.5974C28.1095 15.5313 27.9687 15.3905 27.9026 15.212L27.6117 14.4259Z'
                      fill='#008E9E'
                    />
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M22.25 16C22.6642 16 23 16.3358 23 16.75C23 17.1642 22.6642 17.5 22.25 17.5H18C16.6193 17.5 15.5 18.6193 15.5 20V28C15.5 28.3858 15.5874 28.7513 15.7435 29.0775L17.9343 26.0652C18.9422 24.6793 21.0378 24.7719 21.9195 26.2414C22.3009 26.8771 23.2465 26.7968 23.5152 26.1058L24.6188 23.2681C25.3231 21.457 27.8097 21.2653 28.7833 22.947L32.2901 29.0042C32.4251 28.6969 32.5 28.3572 32.5 28V23.75C32.5 23.3358 32.8358 23 33.25 23C33.6642 23 34 23.3358 34 23.75V28C34 30.2091 32.2091 32 30 32H18C15.7909 32 14 30.2091 14 28V20C14 17.7909 15.7909 16 18 16H22.25ZM31.2344 30.1745L27.4852 23.6985C27.1419 23.1056 26.2651 23.1732 26.0168 23.8117L24.9132 26.6495C24.1925 28.5028 21.6563 28.7183 20.6332 27.0131C20.3045 26.4653 19.5232 26.4307 19.1474 26.9474L16.7903 30.1884C17.1488 30.3869 17.5612 30.5 18 30.5H30C30.4489 30.5 30.8702 30.3817 31.2344 30.1745Z'
                      fill='#008E9E'
                    />
                    <path
                      d='M21 20.5C21 21.3284 20.3284 22 19.5 22C18.6716 22 18 21.3284 18 20.5C18 19.6716 18.6716 19 19.5 19C20.3284 19 21 19.6716 21 20.5Z'
                      fill='#008E9E'
                    />
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M30.2659 17.5111C30.5181 16.8296 31.4819 16.8296 31.7341 17.5111L32.0831 18.4544C32.1624 18.6687 32.3313 18.8376 32.5456 18.9169L33.4889 19.2659C34.1704 19.5181 34.1704 20.4819 33.4889 20.7341L32.5456 21.0831C32.3313 21.1624 32.1624 21.3313 32.0831 21.5456L31.7341 22.4889C31.4819 23.1704 30.5181 23.1704 30.2659 22.4889L29.9169 21.5456C29.8376 21.3313 29.6687 21.1624 29.4544 21.0831L28.5111 20.7341C27.8296 20.4819 27.8296 19.5181 28.5111 19.2659L29.4544 18.9169C29.6687 18.8376 29.8376 18.6687 29.9169 18.4544L30.2659 17.5111ZM30.5643 20C30.7285 19.8751 30.8751 19.7285 31 19.5643C31.1249 19.7285 31.2715 19.8751 31.4357 20C31.2715 20.1249 31.1249 20.2715 31 20.4357C30.8751 20.2715 30.7285 20.1249 30.5643 20Z'
                      fill='#008E9E'
                    />
                  </svg>
                }
              />
              <UsageCard
                title='AI Image Edits'
                used={emailCredits?.quotas?.imageEditing?.used}
                showInfoIcon={true}
                total={emailCredits?.quotas?.imageEditing?.total}
                icon={
                  <svg
                    width='48'
                    height='48'
                    viewBox='0 0 48 48'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <rect width='48' height='48' rx='24' fill='#D9D3F8' />
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M20.2664 14.5111C20.5186 13.8296 21.4824 13.8296 21.7346 14.5111L22.0836 15.4544C22.1629 15.6687 22.3318 15.8376 22.5461 15.9169L23.4894 16.2659C24.1709 16.5181 24.1709 17.4819 23.4894 17.7341L22.5461 18.0831C22.3318 18.1624 22.1629 18.3313 22.0836 18.5456L21.7346 19.4889C21.4824 20.1704 20.5186 20.1704 20.2664 19.4889L19.9173 18.5456C19.8381 18.3313 19.6691 18.1624 19.4549 18.0831L18.5116 17.7341C17.8301 17.4819 17.8301 16.5181 18.5116 16.2659L19.4549 15.9169C19.6691 15.8376 19.8381 15.6687 19.9173 15.4544L20.2664 14.5111ZM20.5648 17C20.729 16.8751 20.8756 16.7285 21.0005 16.5643C21.1254 16.7285 21.272 16.8751 21.4362 17C21.272 17.1249 21.1254 17.2715 21.0005 17.4357C20.8756 17.2715 20.729 17.1249 20.5648 17Z'
                      fill='#412DA8'
                    />
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M16.0234 26.9726L26.2305 16.7655C27.6112 15.3848 29.8498 15.3848 31.2305 16.7655C32.6112 18.1462 32.6112 20.3848 31.2305 21.7655L21.0234 31.9726C20.8358 32.1602 20.5815 32.2655 20.3163 32.2655H16.7305C16.1782 32.2655 15.7305 31.8178 15.7305 31.2655V27.6797C15.7305 27.4145 15.8358 27.1602 16.0234 26.9726ZM17.2305 30.7655V27.8868L27.2911 17.8262C28.0861 17.0312 29.3749 17.0312 30.1698 17.8262C30.9647 18.6211 30.9647 19.9099 30.1698 20.7049L20.1091 30.7655H17.2305Z'
                      fill='#412DA8'
                    />
                    <path
                      d='M27.4264 28.8883C26.8585 29.0984 26.8585 29.9016 27.4264 30.1117L28.2125 30.4026C28.391 30.4687 28.5318 30.6095 28.5979 30.788L28.8888 31.5741C29.0989 32.142 29.9021 32.142 30.1122 31.5741L30.4031 30.788C30.4692 30.6095 30.6099 30.4687 30.7885 30.4026L31.5746 30.1117C32.1425 29.9016 32.1425 29.0984 31.5746 28.8883L30.7885 28.5974C30.6099 28.5313 30.4692 28.3905 30.4031 28.212L30.1122 27.4259C29.9021 26.858 29.0989 26.858 28.8888 27.4259L28.5979 28.212C28.5318 28.3905 28.391 28.5313 28.2125 28.5974L27.4264 28.8883Z'
                      fill='#412DA8'
                    />
                  </svg>
                }
              />
            </div>
          </div>

          {/* Web Page Limits Section */}
          <div className='space-y-4 rounded-xl border p-6 shadow-sm'>
            <h2 className='text-lg font-semibold'>Usage web page limits</h2>
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
              <UsageCard
                title='Published pages'
                used={emailCredits?.quotas?.publishedPages?.used}
                total={emailCredits?.quotas?.publishedPages?.total}
              />
            </div>
          </div>

          {/* Email Limits Section */}
          <div className='space-y-4 rounded-xl border p-6 shadow-sm'>
            <h2 className='text-lg font-semibold'>Usage email limits</h2>
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-4'>
              <UsageCard
                title='Emails sent this month'
                total={emailCredits?.quotas?.email?.used}
              />
              <UsageCard
                title='Monthly Quota'
                total={emailCredits?.quotas?.email?.total}
              />
              <UsageCard
                title='Quota remaining'
                total={emailCredits?.quotas?.email?.remaining}
              />
              <UsageCard
                title='Subdomain emails used'
                total={emailCredits?.quotas?.email?.used}
              />
            </div>
            <div className='flex justify-end' onClick={() => handleNeedMore()}>
              <button className='mt-4 w-max rounded-full border px-4 py-2 text-sm'>
                Get More Emails
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
const UsageCard = ({
  title,
  used,
  total,
  icon,
  showInfoIcon = false
}: {
  title: string
  used?: number
  total?: number
  icon?: JSX.Element
  showInfoIcon?: boolean
}) => (
  <div className='flex items-start rounded-md border p-4'>
    {icon && <div className='text-xl'>{icon}</div>}
    <div className={icon ? 'ml-2' : ''}>
      <p className='flex items-center text-sm text-gray-500'>
        <div className='mr-2'> {title}</div>

        {showInfoIcon && (
          <svg
            width='20'
            height='20'
            viewBox='0 0 20 20'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className='mr-1'
          >
            <path
              d='M10.7185 6.56638C10.7271 6.16411 10.4034 5.83335 10.001 5.83335C9.59883 5.83335 9.27517 6.16382 9.28354 6.56591L9.3768 11.0447C9.38386 11.3836 9.66059 11.6546 9.99955 11.6546C10.3383 11.6546 10.615 11.3838 10.6223 11.0451L10.7185 6.56638Z'
              fill='#5C6167'
            />
            <path
              d='M9.40844 13.909C9.57258 14.0808 9.76955 14.1667 9.99935 14.1667C10.1509 14.1667 10.2885 14.1278 10.4122 14.0499C10.5385 13.9694 10.6395 13.8621 10.7153 13.7279C10.7935 13.5937 10.8327 13.4447 10.8327 13.281C10.8327 13.0395 10.7493 12.8328 10.5827 12.6611C10.4185 12.4893 10.2241 12.4034 9.99935 12.4034C9.76955 12.4034 9.57258 12.4893 9.40844 12.6611C9.24682 12.8328 9.16602 13.0395 9.16602 13.281C9.16602 13.5279 9.24682 13.7373 9.40844 13.909Z'
              fill='#5C6167'
            />
            <path
              fillRule='evenodd'
              clipRule='evenodd'
              d='M18.3327 10C18.3327 14.6024 14.6017 18.3334 9.99935 18.3334C5.39698 18.3334 1.66602 14.6024 1.66602 10C1.66602 5.39765 5.39698 1.66669 9.99935 1.66669C14.6017 1.66669 18.3327 5.39765 18.3327 10ZM17.0827 10C17.0827 13.912 13.9114 17.0834 9.99935 17.0834C6.08733 17.0834 2.91602 13.912 2.91602 10C2.91602 6.088 6.08733 2.91669 9.99935 2.91669C13.9114 2.91669 17.0827 6.088 17.0827 10Z'
              fill='#5C6167'
            />
          </svg>
        )}
      </p>
      <p className='text-lg font-semibold'>
        {typeof used === 'number' && typeof total === 'number'
          ? `${used} / ${total}`
          : total || 0}{' '}
      </p>
    </div>
  </div>
)

export default MyUsage
