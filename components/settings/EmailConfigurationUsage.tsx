'use client'

import React, { use, useEffect, useState } from 'react'
import {
  getEmailCredits,
  EmailCredits,
  topUpEmailCredits
} from '@/lib/email-services'
import { useToast } from '@/hooks/use-toast'
import Modal from '@/components/shared/Modal'
import ModalPaymentMethod from './modals/ModalPaymentMethod'
import ModalRequestForEmailCredits from './modals/ModalRequestForEmailCredits'
import { useRouter } from 'next/navigation'

interface EmailConfigurationUsageProps {
  status: string
}

const EmailConfigurationUsage: React.FC<EmailConfigurationUsageProps> = () => {
  const [loading, setLoading] = useState(true)
  const [emailCredits, setEmailCredits] = useState<EmailCredits | null>(null)
  const [showComingSoonModal, setShowComingSoonModal] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  // useEffect(() => {
  const getTopupDetails = async (plan: string) => {
    try {
      const response = await topUpEmailCredits(plan)

      router.push(response?.url as string)
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    const fetchEmailCredits = async () => {
      setLoading(true)
      try {
        const credits = await getEmailCredits()
        if (credits) {
          setEmailCredits(credits)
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

  const handleNeedMore = () => {
    setShowComingSoonModal(true)
  }

  return (
    <>
      <div className='w-full rounded-lg border border-gray-200 p-6'>
        <div className='mb-6'>
          <h2 className='text-xl font-semibold'>My Usage</h2>
        </div>

        {loading ? (
          <div className='my-6 flex justify-center'>
            <div className='h-6 w-6 animate-spin rounded-full border-b-2 border-t-2 border-[#2E6CFF]'></div>
          </div>
        ) : emailCredits ? (
          <>
            <div className='space-y-4'>
              <div className='flex items-center justify-between border-b border-gray-100 pb-4'>
                <div className='text-base text-gray-400'>
                  Emails sent this month
                </div>
                <div className='font-medium'>{emailCredits?.emailUsed}</div>
              </div>

              <div className='flex items-center justify-between border-b border-gray-100 pb-4'>
                <div className='text-base text-gray-400'>Monthly Quota</div>
                <div className='font-medium'>{emailCredits?.emailQuota}</div>
              </div>

              <div className='flex items-center justify-between border-b border-gray-100 pb-4'>
                <div className='text-base text-gray-400'>Quota remaining</div>
                <div className='font-medium'>
                  {emailCredits?.emailRemaining}
                </div>
              </div>

              <div className='flex items-center justify-between pb-2'>
                <div className='text-base text-gray-400'>
                  Subdomain emails used
                </div>
                <div className='font-medium'>
                  {emailCredits?.senderUsed}/{emailCredits?.senderQuota}
                </div>
              </div>
            </div>

            <div className='mt-8 flex justify-end'>
              <button
                className='rounded-full border border-[#EDEDED] bg-white px-8 py-3 text-base font-medium text-[#646363] transition-colors hover:bg-[#4F7DF3] hover:text-white'
                onClick={handleNeedMore}
              >
                Get More Emails
              </button>
            </div>
          </>
        ) : (
          <div className='my-6 text-center text-gray-500'>
            Unable to load usage data. Please try again later.
          </div>
        )}
      </div>

      {/* Coming Soon Modal */}
      {showComingSoonModal && (
        <ModalRequestForEmailCredits
          onClose={() => setShowComingSoonModal(false)}
          getTopupDetails={getTopupDetails}
        />
        // <Modal
        //   title='Coming Soon'
        //   onClose={() => setShowComingSoonModal(false)}
        // >
        //   <div className='flex flex-col items-center py-6'>
        //     <div className='mb-4 text-5xl'>🚀</div>
        //     <h3 className='mb-2 text-xl font-medium'>Coming Soon!</h3>
        //     <p className='mb-6 text-center text-gray-600'>
        //       We are working on adding this feature. Stay tuned for updates!
        //     </p>
        //     <button
        //       onClick={() => setShowComingSoonModal(false)}
        //       className='rounded-full bg-[#4F7DF3] px-6 py-2 font-medium text-white'
        //     >
        //       Got it
        //     </button>
        //   </div>
        // </Modal>
      )}
    </>
  )
}

export default EmailConfigurationUsage
