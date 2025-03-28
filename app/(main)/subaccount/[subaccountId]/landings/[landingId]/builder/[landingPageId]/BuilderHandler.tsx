'use client'

import { useState } from 'react'
import Chatbot from '@/components/shared/chatbox/Chatbot'
import GrapesEditor from './GrapesEditor'
import BuildingBlocksAnimation from '@/app/builder/_components/BuildingBlocksAnimation'

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  landingPageDetails: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params: any
}

export default function BuilderHandler({ landingPageDetails, params }: Props) {
  const [blocksAnimationLoading, setBlocksAnimationLoading] = useState(false)
  const [content, setContent] = useState('')

  return (
    <>
      <GrapesEditor
        landingDomain={landingPageDetails.Landing.domain || ''}
        siteName={landingPageDetails.name}
        siteId={landingPageDetails.siteId}
        landingPageId={params.landingPageId}
        subaccountId={params.subaccountId}
        landingId={landingPageDetails.landingId}
        landingPageDetails={landingPageDetails}
        html={content}
        openSignupModal={function (): void {
          throw new Error('Function not implemented.')
        }}
      />
      {blocksAnimationLoading && !content && <BuildingBlocksAnimation />}
      <Chatbot
        // generatedResponse={''}
        setContent={setContent}
        setBlocksAnimationLoading={setBlocksAnimationLoading}
      />
    </>
  )
}
