'use client'

import { useState, useEffect, useRef } from 'react'
import Chatbot from '@/components/shared/chatbox/Chatbot'
// import GrapesEditor from './GrapesEditor'
import BuildingBlocksAnimation from '@/app/builder/_components/BuildingBlocksAnimation'
import StreamingProgressBar from '@/app/builder/_components/StreamingProgressBar'
import SectionPromptLoader from '@/components/shared/chatbox/components/SectionPromptLoader'
import GrapesEditor from '@/app/builderV2/_components/editor'
import { useSearchParams } from 'next/navigation'
import type { Editor } from 'grapesjs'
import PublishTemplate from './PublishTemplate'
import DnsSetupModal from './blocks/publish/modals/DnsSetupModal'
import SyncDomainDnsModal from './blocks/publish/modals/SyncDomainDnsModal'

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  landingPageDetails: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params: any
}

export default function BuilderHandler({ landingPageDetails, params }: Props) {
  const [publishOpen, setPublishOpen] = useState(false)
  const [blocksAnimationLoading, setBlocksAnimationLoading] = useState(false)
  const [content, setContent] = useState('')
  const [streamingProgress, setStreamingProgress] = useState(0)
  const [isStreaming, setIsStreaming] = useState(false)
  const [generatedPages, setGeneratedPages] = useState<Record<string, string>>(
    {}
  )
  const [activePage, setActivePage] = useState<string>('home')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [pageData, setPageData] = useState<any>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [isGeneratingSectionPrompts, setIsGeneratingSectionPrompts] =
    useState(false)
  const searchParams = useSearchParams()
  const [isDnsSetupModalOpen, setIsDnsSetupModalOpen] = useState(false);
  const [isSyncDomainDNSModalOpen, setIsSyncDomainDNSModalOpen] = useState(false);
  const [dnsRecord, setDnsRecord] = useState(null);
  const promptFromUrl = searchParams.get('prompt') || 'make a site'
  console.log('promptFromUrl', promptFromUrl)

  // Use a ref for the editor instance
  const editorRef = useRef<Editor | null>(null)

  // Create a function to get the editor instance
  const getEditorInstance = () => editorRef.current

  // Callback for when editor is initialized
  const handleEditorInitialized = (editor: Editor) => {
    editorRef.current = editor
  }

  // Add useEffect to detect mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkIfMobile()
    window.addEventListener('resize', checkIfMobile)

    return () => window.removeEventListener('resize', checkIfMobile)
  }, [])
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

  const handlePublish = (editor: Editor) => {
    editorRef.current = editor
    setPublishOpen(true)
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
        margin-right:27px;
      },

        `}
      </style>

      {/* <GrapesEditor
        landingDomain={landingPageDetails.Landing.domain || ''}
        siteName={landingPageDetails.name}
        siteId={landingPageDetails.siteId}
        landingPageId={params.landingPageId}
        subaccountId={params.subaccountId || "undefined"}
        landingId={landingPageDetails.landingId}
        landingPageDetails={landingPageDetails}
        html={content}
        openSignupModal={function (): void {
          throw new Error('Function not implemented.')
        }}
        currentGeneratedPage={activePage} // Pass the current page name to the editor
        setPage={setPageData}
      /> */}

      <GrapesEditor
        content={content}
        landingDomain={landingPageDetails.Landing.domain || ''}
        siteName={landingPageDetails.name}
        siteId={landingPageDetails.siteId}
        landingPageId={params.landingPageId}
        subaccountId={params.subaccountId || 'undefined'}
        landingId={landingPageDetails.landingId}
        landingPageDetails={landingPageDetails}
        html={content}
        // openSignupModal={() => {
        //   throw new Error('Function not implemented.')
        // }}
        currentGeneratedPage={activePage}
        setPage={setPageData}
        onEditorInitialized={handleEditorInitialized}
        onPublish={handlePublish}
      />

      {isStreaming &&
        !isMobile &&
        activePage === 'home' &&
        Object.keys(generatedPages).length === 0 && (
          <StreamingProgressBar
            progress={streamingProgress}
            isStreaming={isStreaming}
          />
        )}
      {isGeneratingSectionPrompts &&
        !isMobile &&
        activePage === 'home' &&
        Object.keys(generatedPages).length === 0 && (
          <div className='absolute inset-0 z-40 flex items-center justify-center bg-white/90 backdrop-blur-sm lg:items-center lg:justify-start'>
            <div className='flex w-10/12 max-w-3xl flex-col items-center lg:ml-20 lg:mt-20'>
              <SectionPromptLoader isLoading={true} />
            </div>
          </div>
        )}

      {publishOpen && (
        <PublishTemplate
          onOpen={() => setPublishOpen(true)}
          onClose={() => {
            // Only close if no modals are open
            if (!isDnsSetupModalOpen && !isSyncDomainDNSModalOpen) {
              setPublishOpen(false);
            }
          }}
          landingPageDetails={landingPageDetails}
          editor={editorRef.current}
          setDnsSetupModalOpen={setIsDnsSetupModalOpen}
          setDnsRecord={setDnsRecord}
          setSyncDomainDNSModalOpen={setIsSyncDomainDNSModalOpen}
          setIsSyncDomainDNSModalOpen={setIsSyncDomainDNSModalOpen}
        />
      )}

      {isDnsSetupModalOpen && (
        <DnsSetupModal
          open={isDnsSetupModalOpen}
          onClose={() => {
            setIsDnsSetupModalOpen(false);
          }}
          dnsRecord={dnsRecord}
          landingPageDetails={landingPageDetails}
          onNext={() => {
            setIsDnsSetupModalOpen(false);
            setIsSyncDomainDNSModalOpen(true);
          }}
        />
      )}

      {isSyncDomainDNSModalOpen && (
        <SyncDomainDnsModal
          open={isSyncDomainDNSModalOpen}
          onClose={() => {
            setIsSyncDomainDNSModalOpen(false);
          }}
          dnsRecord={dnsRecord}
          onOpen={() => setPublishOpen(true)}
        />
      )}

      <Chatbot
        setContent={handleSetContent}
        setBlocksAnimationLoading={setBlocksAnimationLoading}
        config={{
          title: `Walter AI`,
          initialOpen: true,
          showNewMessage: true,
          showHistory: true
        }}
        pageDetails={landingPageDetails}
        setStreamingProgress={setStreamingProgress}
        setIsStreaming={setIsStreaming}
        setIsGeneratingSectionPrompts={setIsGeneratingSectionPrompts}
        getEditorInstance={getEditorInstance}
      />
    </>
  )
}
