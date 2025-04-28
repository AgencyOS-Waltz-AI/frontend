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
  // Track all generated pages
  const [generatedPages, setGeneratedPages] = useState<Record<string, string>>(
    {}
  )
  // Track current active page
  const [activePage, setActivePage] = useState<string>('home')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [pageData, setPageData] = useState<any>(null)

  // Enhanced content handler for multi-page support
  const handleSetContent = (newContent: string, pageName: string = 'home') => {
    // Store the content for this specific page
    setGeneratedPages(prev => ({
      ...prev,
      [pageName]: newContent
    }))

    // Update active page
    setActivePage(pageName)

    // Update the main content for the editor
    setContent(newContent)
  }

  return (
    <>
      {/* Page navigation tabs - only show if we have multiple pages */}
      {/* {Object.keys(generatedPages).length > 1 && (
        <div className="fixed top-[60px] left-0 right-0 bg-white z-40 shadow-sm border-b px-4">
          <div className="flex overflow-x-auto no-scrollbar space-x-2 py-2 max-w-screen-xl mx-auto">
            {Object.keys(generatedPages).map(pageName => (
              <button
                key={pageName}
                className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors
                  ${activePage === pageName 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                onClick={() => navigateToPage(pageName)}
              >
                {pageName.charAt(0).toUpperCase() + pageName.slice(1)}
              </button>
            ))}
          </div>
        </div>
      )} */}

      <style>
        {`
          .gjs-toolbar-items {
        display: flex;
        align-items: center;
      }
        `}
      </style>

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
        currentGeneratedPage={activePage} // Pass the current page name to the editor
        setPage={setPageData}
      />

      {blocksAnimationLoading && Object.keys(generatedPages).length === 0 && (
        <BuildingBlocksAnimation />
      )}

      <Chatbot
        // generatedResponse={''}
        setContent={handleSetContent}
        setBlocksAnimationLoading={setBlocksAnimationLoading}
        config={{
          title: `Walter AI`,
          initialOpen: true,
          showNewMessage: true,
          showHistory: true
        }}
        pageDetails={pageData}
      />
    </>
  )
}
