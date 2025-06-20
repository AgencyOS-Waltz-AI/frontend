'use client'

import { useState, useEffect, Suspense, useRef } from 'react'
// import GrapesEditor from './_components/GrapesEditor';
import GrapesEditor from '@/app/builderV2/_components/editor'
// import Navbar from './_components/Navbar'
// import HeroSection from './_components/HeroSection'
import Chatbot from '@/components/shared/chatbox/Chatbot'
import BuildingBlocksAnimation from './_components/BuildingBlocksAnimation'
import StreamingProgressBar from './_components/StreamingProgressBar'
import { FieldValues } from 'react-hook-form'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import ModalSignup from '@/components/crm/modals/ModalSignup'
import SigninModal from '@/components/crm/modals/ModalSignIn'
import { addItem } from '@/lib/dexie'
import { useSearchParams } from 'next/navigation'
import type { Editor } from 'grapesjs'

function BuilderPage() {
  // const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  // const [loading, setLoading] = useState(false)
  const [prompt, setPrompt] = useState('')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [generatedResponse, setGeneratedResponse] = useState<any>(null)
  const [content, setContent] = useState('')
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false)
  const [viewportHeight, setViewportHeight] = useState<number>(0)
  const [blocksAnimationLoading, setBlocksAnimationLoading] = useState(false)
  const [isSignupOpen, setIsSignupOpen] = useState(false)
  const [isSigninOpen, setIsSigninOpen] = useState(false)
  const [generatedPages, setGeneratedPages] = useState<Record<string, string>>(
    {}
  )
  const [streamingProgress, setStreamingProgress] = useState(0)
  const [isStreaming, setIsStreaming] = useState(false)
  const router = useRouter()

  const searchParams = useSearchParams()
  const promptFromUrl = searchParams.get('prompt') || "make a site";
  console.log('promptFromUrl', promptFromUrl)

  // Use a ref for the editor instance
  const editorRef = useRef<Editor | null>(null)

  // Create a function to get the editor instance
  const getEditorInstance = () => editorRef.current

  // Callback for when editor is initialized
  const handleEditorInitialized = (editor: Editor) => {
    editorRef.current = editor
  }

  useEffect(() => {
    setViewportHeight(window.innerHeight)

    const setInitialLayout = () => {
      setViewportHeight(window.innerHeight)
    }

    window.addEventListener('resize', setInitialLayout)
    return () => window.removeEventListener('resize', setInitialLayout)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.visualViewport) {
        setIsKeyboardVisible(
          window.visualViewport.height < window.innerHeight * 0.75
        )
        setViewportHeight(window.visualViewport.height)
      }
    }

    window.visualViewport?.addEventListener('resize', handleResize)
    return () =>
      window.visualViewport?.removeEventListener('resize', handleResize)
  }, [])
  const handleSetContent = (newContent: string, pageName: string = 'home') => {
    // Store the content for this specific page
    setGeneratedPages(prev => ({
      ...prev,
      [pageName]: newContent
    }))

    // Update active page
    // setActivePage(pageName)

    // Update the main content for the editor
    console.log(newContent, 'NEW CONTENT')
    setContent(newContent)
  }
  const handleSignup = async (data: FieldValues) => {
    data = { ...data, step: 2, isComingFromGrapes: true }
    await addItem('auth_data', data)

    router.push('/agency/signup?step=otp')
  }

  // const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault()
  //   if (!prompt.trim()) return

  //   setLoading(true)
  //   try {
  //     const response = await fetch(
  //       `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/ui-builder/analyze`,
  //       {
  //         method: 'POST',
  //         headers: { 'Content-Type': 'application/json' },
  //         body: JSON.stringify({
  //           user_prompt: prompt.trim(),
  //           questions: []
  //         })
  //       }
  //     )

  //     if (!response.ok) {
  //       throw new Error('API request failed')
  //     }

  //     const apiResponse = await response.json()
  //     apiResponse.user_prompt = prompt.trim()
  //     setGeneratedResponse(apiResponse)
  //   } catch (error) {
  //     console.error('Error fetching questions:', error)
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  return (
    <div
      className='w-full overflow-y-auto'
      style={{
        height: isKeyboardVisible ? `${viewportHeight}px` : '100vh'
      }}
    >
      {/* {generatedResponse ? (
        <div className='relative h-full w-full'>
          <div className='h-full w-full'>
            <div className='relative flex w-full flex-col items-center justify-between bg-[#2E6CFF] px-4 py-1 shadow-lg md:flex-row md:px-8'>
              <div className='flex items-center space-x-3'>
                <p className='text-md font-medium text-white md:text-lg'>
                  Join Waltz AI to edit and publish. Start your crafted
                  experience today
                </p>
              </div>

              <div className='mt-2 flex items-center md:mt-0'>
                <button
                  onClick={() => setIsSignupOpen(true)}
                  className='text-md font-medium text-white underline transition-colors hover:text-blue-300'
                >
                  Sign Up
                </button>
              </div>
            </div> */}
            <GrapesEditor
              content={content}
              openSignupModal={() => {
                // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                setIsSignupOpen(true), setIsSigninOpen(false)
              }}
              onEditorInitialized={handleEditorInitialized}
            />
          {/* </div>
          {blocksAnimationLoading && !content && <BuildingBlocksAnimation />}
          {generatedResponse && ( */}

            {isStreaming && Object.keys(generatedPages).length === 0 && (
                    <StreamingProgressBar progress={streamingProgress} isStreaming={isStreaming} />
                  )}
            <Chatbot
              generatedResponse={{promptFromUrl}}
              setContent={handleSetContent}
              setBlocksAnimationLoading={setBlocksAnimationLoading}
              config={{
                title: `Walter AI`,
                initialOpen: true,
                showNewMessage: true,
                showHistory: true
              }}
              pageDetails={''}
              setStreamingProgress={setStreamingProgress}
              setIsStreaming={setIsStreaming}
              getEditorInstance={getEditorInstance}
            />
          {/* )}
        </div>
      ) : (
        <div
          className='relative flex min-h-full w-full flex-col items-center justify-start text-white'
          style={{
            background: `
              linear-gradient(180deg, #040F24 0%, #071530 20%, #0A1B3C 40%, #0D2148 60%, #102754 80%, #132E60 100%),
              url('/images/grad1.svg') bottom left / 40% no-repeat,
              url('/images/grad2.svg') bottom right / 40% no-repeat`,
            backgroundBlendMode: 'normal, soft-light, soft-light',
            backgroundSize: '100% 100%, 40%, 40%',
            backgroundPosition: 'center, bottom left, bottom right',
            backgroundAttachment: 'fixed'
          }}
        >
          <Navbar
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
          />

          {loading ? (
            <div className='flex flex-1 items-center justify-center'>
              <img
                src='/images/loaderPrompt.png'
                alt='Loading...'
                className='h-auto w-auto max-w-md animate-pulse'
              />
            </div>
          ) : (
            <div className='w-full flex-1'>
              <HeroSection
                prompt={prompt}
                setPrompt={setPrompt}
                handleSubmit={handleSubmit}
              />
            </div>
          )}
        </div>
      )} */}
      {isSignupOpen && (
        <ModalSignup
          onClose={() => setIsSignupOpen(false)}
          openSigninModal={() => {
            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            setIsSigninOpen(true), setIsSignupOpen(false)
          }}
          handleSubmit={handleSignup}
        />
      )}
      {isSigninOpen && (
        <SigninModal
          onClose={() => setIsSigninOpen(false)}
          openSignupModal={() => {
            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            setIsSignupOpen(true), setIsSigninOpen(false)
          }}
        />
      )}
    </div>
  )
}

export default function Builder() {
  return (
    <Suspense
      fallback={
        <div
          className='relative flex min-h-full w-full flex-col items-center justify-start text-white'
          style={{
            background: `
              linear-gradient(180deg, #040F24 0%, #071530 20%, #0A1B3C 40%, #0D2148 60%, #102754 80%, #132E60 100%),
              url('/images/grad1.svg') bottom left / 40% no-repeat,
              url('/images/grad2.svg') bottom right / 40% no-repeat`,
            backgroundBlendMode: 'normal, soft-light, soft-light',
            backgroundSize: '100% 100%, 40%, 40%',
            backgroundPosition: 'center, bottom left, bottom right',
            backgroundAttachment: 'fixed'
          }}
        >
          <div className='flex flex-1 items-center justify-center'>
            <Image
              src='/images/loaderPrompt.png'
              alt='Loading...'
              className='h-auto w-auto max-w-md animate-pulse'
            />
          </div>
        </div>
      }
    >
      <BuilderPage />
    </Suspense>
  )
}
