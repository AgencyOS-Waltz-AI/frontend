'use client'

import React, { useState } from 'react'
import CustomFieldsPage from '@/components/crm/table/columns/customFields'
import { CustomFieldsHeader } from '@/components/crm/CustomFieldsHeader'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { ProModal } from '@/components/shared/ProModal'

export default function TagsPage() {
  const { plan, isRedirected } = useSubscription();
  const isPro = plan && plan.toLowerCase().includes('pro');
  const [proModalOpen, setProModalOpen] = useState(!isPro);
  const [overlayActive, setOverlayActive] = useState(false);
  const redirectURL = typeof window !== 'undefined' ? window.location.pathname : '';

  // Modal content for custom fields
  const modalTitle = 'Create and manage custom fields';
  const modalImageSrc = '/images/proplan/CustomProPlanModalImage.png';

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

  const [activeModal, setActiveModal] = useState<
    'create' | 'delete' | 'update' | null
  >(null)

  const toggleModal = (modal: 'create' | 'delete' | 'update' | null) => {
    setActiveModal(prev => (prev === modal ? null : modal)) // Close if already open
  }

  return (
    <div className='p-6 relative'>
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
          redirectURL={redirectURL}
        />
      )}
      {/* Page content (greyed out if overlayActive) */}
      <div className={(!isPro && (proModalOpen || (overlayActive && !isRedirected))) ? 'pointer-events-none opacity-60' : ''}>
        <CustomFieldsHeader toggleModal={toggleModal} />
        <CustomFieldsPage toggleModal={toggleModal} activeModal={activeModal} />
      </div>
    </div>
  )
}
