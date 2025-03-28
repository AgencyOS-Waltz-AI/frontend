'use client'

import { useState, useEffect, Suspense } from 'react'
// import GrapesEditor from './_components/GrapesEditor';
import GrapesEditor from '../(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/GrapesEditor'
import Navbar from './_components/Navbar'
import HeroSection from './_components/HeroSection'
import Chatbot from './_components/chatbox/Chatbot'
import BuildingBlocksAnimation from './_components/BuildingBlocksAnimation'
import { FieldValues } from 'react-hook-form'
import { useRouter, useSearchParams } from 'next/navigation'
import ModalSignup from '@/components/crm/modals/ModalSignup'
import SigninModal from '@/components/crm/modals/ModalSignIn'
import { addItem, getOneItem } from '@/lib/dexie'

function BuilderPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [prompt, setPrompt] = useState('')
  const searchParams = useSearchParams()
  const shouldShowEditor = searchParams.has('editor') || false
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [generatedResponse, setGeneratedResponse] = useState<any>(null)
  const [content, setContent] = useState('')
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false)
  const [viewportHeight, setViewportHeight] = useState<number>(0)
  const [blocksAnimationLoading, setBlocksAnimationLoading] = useState(false)
  const [isSignupOpen, setIsSignupOpen] = useState(false)
  const [isSigninOpen, setIsSigninOpen] = useState(false)
  const router = useRouter()

  const getEditorContentFromDB = async () => {
    try {
      const savedData = await getOneItem(1)
      console.log('====================================')
      console.log('saved data in db ======>', savedData)
      console.log('====================================')
      return savedData?.data.html || ''
    } catch (error) {
      console.error('Error retrieving content from IndexedDB:', error)
      return ''
    }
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

  useEffect(() => {
    if (shouldShowEditor && !generatedResponse) {
      console.log('Initializing editor from URL parameter')

      const loadContent = async () => {
        const dbContent = await getEditorContentFromDB()
        console.log('====================================')
        console.log('db content =====>', dbContent)
        console.log('====================================')

        setContent(dbContent)
        setTimeout(() => {
          setGeneratedResponse({
            user_prompt: 'Editor accessed via URL'
          })
          console.log('Response set successfully:', dbContent)
        }, 100)
      }

      loadContent()
    }
  }, [shouldShowEditor])

  const handleSignup = async (data: FieldValues) => {
    console.log('Signup clicked', data)
    data = { ...data, step: 2, isComingFromGrapes: true, html: content }
    await addItem(1, data)

    router.push('/agency/signup')
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!prompt.trim()) return

    setLoading(true)
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/ui-builder/analyze`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            user_prompt: prompt.trim(),
            questions: []
          })
        }
      )

      if (!response.ok) {
        throw new Error('API request failed')
      }

      const apiResponse = await response.json()
      apiResponse.user_prompt = prompt.trim()
      setGeneratedResponse(apiResponse)
    } catch (error) {
      console.error('Error fetching questions:', error)
    } finally {
      setLoading(false)
    }
  }

  const showEditor = shouldShowEditor || generatedResponse

  return (
    <div
      className='w-full overflow-y-auto'
      style={{
        height: isKeyboardVisible ? `${viewportHeight}px` : '100vh'
      }}
    >
      {showEditor ? (
        <div className='relative h-full w-full'>
          <div className='h-full w-full'>
            <GrapesEditor
              html={content}
              openSignupModal={() => {
                // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                setIsSignupOpen(true), setIsSigninOpen(false)
              }}
            />
          </div>
          {blocksAnimationLoading && !content && <BuildingBlocksAnimation />}
          {generatedResponse && (
            <Chatbot
              generatedResponse={generatedResponse}
              setContent={setContent}
              setBlocksAnimationLoading={setBlocksAnimationLoading}
            />
          )}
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
      )}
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
            <img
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
