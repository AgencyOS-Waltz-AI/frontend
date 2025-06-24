'use client'
import { Suspense, useState } from 'react'
import JourneyList from './_components/JourneyList'
import JourneyHeader from './_components/JourneyHeader'
import JourneySearch from './_components/JourneySearch'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { ProModal } from '@/components/shared/ProModal'

export default function JourneyPage() {
  const { plan, isRedirected } = useSubscription();
  const isPro = plan && plan.toLowerCase().includes('pro');
  const [proModalOpen, setProModalOpen] = useState(!isPro);
  const [overlayActive, setOverlayActive] = useState(false);

  // Modal content for journeys
  const modalTitle = 'Build your own journeys';
  const modalDesc = 'Allows you to effortlessly design and manage personalized customer experiences.';
  const modalImageSrc = '/images/proplan/JourneyProModalImage.png';

  // When modal closes, activate overlay if not Pro
  const handleModalChange = (open: boolean) => {
    setProModalOpen(open);
    if (!open && !isPro) setOverlayActive(true);
    else setOverlayActive(false);
  };

  // Clicking overlay reopens modal
  const handleOverlayClick = () => {
    setProModalOpen(true);
    setOverlayActive(false);
  };

  return (
    <div className='min-h-screen p-6 relative'>
      {/* Overlay logic */}
      {!isPro && overlayActive && !isRedirected && (
        <div
          className='absolute inset-0 z-30 bg-black bg-opacity-30 cursor-pointer'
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
          redirectURL={'/crm/journey'}
        />
      )}
      {/* Page content (greyed out if overlayActive) */}
      <div className={(!isPro && (proModalOpen || (overlayActive && !isRedirected))) ? 'pointer-events-none opacity-60' : ''}>
        <JourneyHeader />
        <div className='mb-4 border-b border-gray-200'></div>
        <Suspense fallback={<div>Loading...</div>}>
          <JourneySearch />
          <JourneyList />
        </Suspense>
      </div>
    </div>
  )
}
