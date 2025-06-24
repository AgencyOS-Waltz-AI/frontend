'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ButtonSchadcnui } from '@/components/ui/ButtonSchadcnui'
import { useCreateJourney } from '@/hooks/useJourneys'
import LeftSection from './LeftSection'
import { useToast } from '@/hooks/use-toast'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { ProModal } from '@/components/shared/ProModal'

const AddJourneyForm = () => {
  const [journeyName, setJourneyName] = useState('')
  const router = useRouter()
  const { mutate: createJourney, isLoading } = useCreateJourney()
  const { toast } = useToast()
  const { plan, isRedirected } = useSubscription()
  const isPro = plan && plan.toLowerCase().includes('pro')
  const [proModalOpen, setProModalOpen] = useState(!isPro)
  const [overlayActive, setOverlayActive] = useState(false)

  // Modal content for Add Journey
  const modalTitle = 'Build your own journeys'
  const modalDesc =
    'Allows you to effortlessly design and manage personalized customer experiences.'
  const modalImageSrc = '/images/proplan/JourneyProModalImage.png'
  const redirectURL =
    typeof window !== 'undefined' ? window.location.pathname : ''
  // When modal closes, activate overlay if not Pro
  const handleModalChange = (open: boolean) => {
    setProModalOpen(open)
    if (!open && !isPro) setOverlayActive(true)
    else setOverlayActive(false)
  }

  // Clicking overlay reopens modal
  const handleOverlayClick = () => {
    setProModalOpen(true)
    setOverlayActive(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    createJourney(journeyName.trim(), {
      onSuccess: data => {
        toast({
          variant: 'default',
          description: 'Journey created successfully!'
        })
        router.push(`/crm/journey-builder/${data.id}`)
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (error: any) => {
        const message =
          error?.response?.data?.message ||
          error?.message ||
          error?.toString() ||
          ''

        if (
          message.toLowerCase().includes('already exists') ||
          message.toLowerCase().includes('duplicate')
        ) {
          toast({
            variant: 'destructive',
            description:
              'A journey with this name already exists. Please use a different name.'
          })
        } else {
          toast({
            variant: 'destructive',
            description: 'Failed to create journey. Please try again.'
          })
        }
      }
    })
  }

  return (
    <div className='flex h-full w-full flex-col md:flex-row'>
      <LeftSection />
      {/* Right side with form */}
      <div className='relative flex w-full flex-col justify-center p-6 md:w-1/2 md:p-8'>
        {/* Overlay logic for just the form side */}
        {!isPro && overlayActive && !isRedirected && (
          <div
            className='absolute inset-0 z-30 cursor-pointer bg-black bg-opacity-30'
            onClick={handleOverlayClick}
            style={{ pointerEvents: 'auto' }}
          />
        )}
        {/* Modal logic */}
        {!isPro && !isRedirected && (
          <ProModal
            open={proModalOpen}
            onOpenChange={handleModalChange}
            title={modalTitle}
            imageSrc={modalImageSrc}
            redirectURL={redirectURL}
          />
        )}
        {/* Page content (greyed out if overlayActive) */}
        <div
          className={
            !isPro && (proModalOpen || (overlayActive && !isRedirected))
              ? 'pointer-events-none opacity-60'
              : ''
          }
        >
          <div className='mx-auto w-full max-w-md'>
            <h2 className='mb-4 text-lg font-medium md:mb-6 md:text-xl'>
              Journey details
            </h2>

            <form onSubmit={handleSubmit}>
              <div className='mb-6'>
                <label className='mb-2 block'>
                  <div className='mb-1'>
                    <span className='text-gray-700'>
                      Give your journey a clear, memorable name.
                    </span>
                  </div>
                  <span className='text-sm text-gray-500'>
                    For example &quot;Summer onboarding&quot;, &quot;Win-back
                    30-day&quot;, &quot;Nurture B2B leads&quot;
                  </span>
                </label>

                <div className='mt-4'>
                  <label className='mb-2 block font-medium'>
                    Name journey <span className='text-red-500'>*</span>
                  </label>
                  <input
                    type='text'
                    value={journeyName}
                    onChange={e => setJourneyName(e.target.value)}
                    placeholder='New journey'
                    className='w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                    required
                  />
                </div>
              </div>

              <div className='mt-8'>
                <ButtonSchadcnui
                  type='submit'
                  disabled={!journeyName.trim() || isLoading}
                  className='rounded-[48px] bg-[#FE6434] px-6 py-2 text-white'
                >
                  {isLoading ? 'Creating...' : 'Build Journey'}
                </ButtonSchadcnui>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddJourneyForm
