'use client'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import { generateImage } from '@/components/shared/chatbox/utils/api'
import ImageModal from '../components/ImageModal'
import { getAgencyUser, getUserData } from '@/app/(main)/agency/(auth)/helper'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import { RoleName } from '@prisma/client'
import { User } from '@prisma/client'
import { CREDIT_COSTS, Feature } from '../lib/constants'

interface AspectRatio {
  id: string
  label: string
  value: string
  w: number
  h: number
}

interface ImageQuality {
  id: string
  label: string
  credits: string
}

interface Message {
  text: string
  sender: 'bot' | 'user'
  images?: Array<{
    url: string
    prompt?: string
    aspect_ratio?: string
    output_quality?: number
    actionButton?: {
      text: string
      onClick: () => void
    }
  }>
}

export interface UserData {
  id: string
  Agency?: {
    id: string
    AgencyUser: {
      id: string
      userId?: string
      agencyId: string
      roleName?: RoleName
    }[]
  }
}

interface ImageItem {
  // id: 'super' | 'ultra'
  id: string
  url: string
  title: string
  category: string
  prompt?: string
  quality?: 'super' | 'ultra'
  aspect_ratio?: string
  metadata?: {
    prompt: string
    quality: 'super' | 'ultra'
    aspect_ratio: string
    num_outputs: number
    output_quality: number
    num_inference_steps: number
  }
}

interface LoadingState {
  [key: string]: boolean
}

export default function GenerateImage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [prompt, setPrompt] = useState('')
  const [selectedAspectRatio, setSelectedAspectRatio] = useState('1:1')
  const [selectedQuality, setSelectedQuality] = useState<'super' | 'ultra'>(
    'super'
  )
  const [imageCount, setImageCount] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  //   const [messages, setMessages] = useState<Message[]>([
  //     {
  //       text: "Hi, I'm Walter! I'm here to help you create your cool images. Just let me know what kind of image you'd like to create, and I'll get started for you!",
  //       sender: 'bot'
  //     }
  //   ])
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hi, I'm Walter! I'm here to help you create your cool images. Just let me know what kind of image you'd like to create, and I'll get started for you!",
      sender: 'bot'
    }
  ])

  // Move localStorage logic to useEffect
  useEffect(() => {
    const savedMessages = localStorage.getItem('waltz-chat-messages')
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages))
    }
  }, [])
  const [isTyping, setIsTyping] = useState(false)
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null)
  const [imageLoadingStates, setImageLoadingStates] = useState<LoadingState>({})
  const [latestImageMessageIndex, setLatestImageMessageIndex] =
    useState<number>(-1)
  const [currentUser, setCurrentUser] = useState<UserData | null>(null)
  const [user, setUser] = useState<User | null>(null)

  const aspectRatios: AspectRatio[] = [
    { id: '1:1', label: '1:1', value: 'square', w: 25, h: 25 },
    { id: '9:16', label: '9:16', value: 'portrait', w: 25, h: 45 },
    { id: '4:3', label: '4:3', value: 'standard', w: 44, h: 34 },
    { id: '3:2', label: '3:2', value: 'classic', w: 45, h: 30 },
    { id: '16:9', label: '16:9', value: 'widescreen', w: 25, h: 45 },
    { id: '3:4', label: '3:4', value: 'portrait2', w: 45, h: 34 },
    { id: '2:3', label: '2:3', value: 'portrait3', w: 45, h: 30 }
  ]

  const qualities: ImageQuality[] = [
    {
      id: 'super',
      label: 'Super',
      credits: `${CREDIT_COSTS[Feature.IMAGE_GENERATION_SUPER]} credit per image`
    },
    {
      id: 'ultra',
      label: 'Ultra',
      credits: `${CREDIT_COSTS[Feature.IMAGE_GENERATION_ULTRA]} credit per image`
    }
  ]

  const sendBotMessage = async (
    text: string,
    options: {
      images?: Array<{
        url: string
        prompt?: string
        aspect_ratio?: string
        output_quality?: number
      }>
    } = {}
  ) => {
    setIsTyping(true)

    // Simulate typing delay for natural feel
    await new Promise(resolve => setTimeout(resolve, 500))

    // setMessages(prev => [...prev, { text, sender: 'bot', ...options }])

    setMessages(prev => {
      const newMessages = [
        ...prev,
        {
          text,
          sender: 'bot' as const,
          ...options
        }
      ]
      if (options.images && options.images.length > 0) {
        setLatestImageMessageIndex(newMessages.length - 1)
      }
      return newMessages
    })
    setIsTyping(false)
  }

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt')
      return
    }

    try {
      setIsGenerating(true)
      setError(null)

      // Store the current prompt for later use
      const currentPrompt = prompt
      setPrompt('')

      // Add user's prompt to messages
      setMessages(prev => [...prev, { text: currentPrompt, sender: 'user' }])

      // Send "generating" message
      await sendBotMessage('Here we go! Working on those images as we speak.')

      const agencyUser = getAgencyUser()

      const response = await generateImage({
        prompt: currentPrompt,
        go_fast: selectedQuality === 'super',
        megapixels: '1',
        num_outputs: imageCount,
        aspect_ratio: selectedAspectRatio,
        output_format: 'png',
        output_quality: selectedQuality === 'ultra' ? 100 : 30,
        num_inference_steps: selectedQuality === 'ultra' ? 4 : 4,
        agency_user_id: agencyUser?.agencyUserId?.id
      })

      if (
        response &&
        Array.isArray(response?.image_data) &&
        response?.image_data?.length > 0
      ) {
        const images = response.image_data.map((item, index) => ({
          url: item.url,
          id: `${index}-${Date.now()}`,
          prompt: item.prompt,
          aspect_ratio: item.aspect_ratio,
          output_quality: item.output_quality
        }))

        // Send message with generated images
        await sendBotMessage(
          'Here are your generated images! You can generate more by entering another prompt.',
          {
            images: images?.map(img => ({
              url: img.url,
              prompt: img?.prompt,
              aspect_ratio: img?.aspect_ratio,
              output_quality: img?.output_quality
            }))
          }
        )
      } else {
        throw new Error('Invalid response format from image generation')
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to generate images'
      setError(errorMessage)

      // Send error message to chat
      await sendBotMessage(
        errorMessage === 'Image generation quota exceeded'
          ? 'You have reached your image generation quota limit. Please try again later.'
          : 'I apologize, but I encountered an error generating your images. Please try again.'
      )
    } finally {
      setIsGenerating(false)
    }
  }

  const handleInitialGeneration = async (
    initialPrompt: string,
    quality: 'super' | 'ultra',
    aspectRatio: string,
    imagesCount: number
  ) => {
    try {
      if (!initialPrompt) return
      setIsGenerating(true)
      setError(null)

      // Add user's prompt to messages
      setMessages(prev => [...prev, { text: initialPrompt, sender: 'user' }])
      const prompt = initialPrompt
      setPrompt('')
      // Send "generating" message
      const agencyUser = getAgencyUser()

      const response = await generateImage({
        prompt: prompt,
        go_fast: quality === 'super' || selectedQuality === 'super',
        megapixels: '1',
        num_outputs: imagesCount || imageCount,
        aspect_ratio: aspectRatio || selectedAspectRatio,
        output_format: 'png',
        output_quality: quality === 'ultra' ? 100 : 30,
        num_inference_steps: quality === 'ultra' ? 4 : 4,
        agency_user_id: agencyUser?.agencyUserId?.id
      })

      if (
        response &&
        Array.isArray(response.image_data) &&
        response.image_data.length > 0
      ) {
        const images = response.image_data.map((item, index: number) => ({
          url: item.url,
          id: `${index}-${Date.now()}`,
          prompt: initialPrompt,
          aspect_ratio: aspectRatio,
          output_quality: quality === 'ultra' ? 100 : 30
        }))

        // Send message with generated images
        await sendBotMessage(
          'Here are your generated images! You can generate more by entering another prompt.',
          {
            images: images.map(img => ({
              url: img.url,
              prompt: img.prompt,
              aspect_ratio: img.aspect_ratio,
              output_quality: img.output_quality
            }))
          }
        )
      } else {
        throw new Error('Invalid response format from image generation')
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to generate images'
      setError(errorMessage)

      // Send error message to chat
      await sendBotMessage(
        errorMessage === 'Image generation quota exceeded'
          ? 'You have reached your image generation quota limit. Please try again later.'
          : 'I apologize, but I encountered an error generating your images. Please try again.'
      )
    } finally {
      setIsGenerating(false)
    }
  }

  const handleImageDelete = (imageUrl: string) => {
    setMessages(prev =>
      prev.map(msg => {
        if (msg.images) {
          return {
            ...msg,
            images: msg.images.filter(img => img.url !== imageUrl)
          }
        }
        return msg
      })
    )
    setSelectedImage(null)
  }

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [messages, isTyping])

  useEffect(() => {
    setMounted(true)
    setUser(getUserData())
  }, [])

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('waltz-chat-messages', JSON.stringify(messages))
    }
  }, [messages])

  useEffect(() => {
    // const initialPrompt = localStorage.getItem('waltz-initial-prompt')
    const initialPrompt = searchParams.get('prompt')
    const quality = searchParams.get('quality')
    const aspectRatio = searchParams.get('aspectRatio')
    const imagesCount = searchParams.get('imagesCount')
    setPrompt(initialPrompt ?? '')
    setSelectedQuality((quality?.toLowerCase() as 'super' | 'ultra') ?? 'super')
    setSelectedAspectRatio(aspectRatio ?? '1:1')
    setImageCount(parseInt(imagesCount || '1'))
    handleInitialGeneration(
      initialPrompt ?? '',
      quality?.toLowerCase() as 'super' | 'ultra',
      aspectRatio ?? '1:1',
      parseInt(imagesCount || '1')
    )
  }, [])

  const handleEditImage = (imageUrl: string) => {
    const agencyUserId = currentUser?.Agency?.AgencyUser?.[0]?.id || ''
    router.push(
      `/ai-design-center/image-editor?imageUrl=${encodeURIComponent(imageUrl)}&agencyUserId=${agencyUserId}`
    )
  }

  const handleImageGenerated = (newImage: { url: string }) => {
    setMessages(prev => [
      ...prev,
      {
        text: 'Here is your recreated image!',
        sender: 'bot',
        images: [{ url: newImage.url }]
      }
    ])
  }

  const handleDownloadImage = async (imageUrl: string) => {
    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `generated-image-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading image:', error)
    }
  }

  const handleRecreateImage = async (
    imageUrl: string,
    imageIndex: number,
    message: Message
  ) => {
    try {
      // Set loading state for this specific image
      setImageLoadingStates(prev => ({ ...prev, [imageUrl]: true }))

      // Find the user's prompt message that came before this bot message
      const messageIndex = messages.findIndex(msg => msg === message)
      const lastUserMessage = messages
        .slice(0, messageIndex)
        .reverse()
        .find(msg => msg.sender === 'user')
      const userPrompt = lastUserMessage?.text || ''
      const agencyUser = getAgencyUser()

      const response = await generateImage({
        prompt: userPrompt,
        go_fast: selectedQuality === 'super',
        megapixels: '1',
        num_outputs: 1,
        aspect_ratio: selectedAspectRatio,
        output_format: 'png',
        output_quality: selectedQuality === 'ultra' ? 100 : 30,
        num_inference_steps: selectedQuality === 'ultra' ? 4 : 4,
        agency_user_id: agencyUser?.agencyUserId?.id
      })

      // console.log("response.image_data[0] --- ", response?.image_data[0])

      if (
        response &&
        Array.isArray(response.image_data) &&
        response.image_data.length > 0
      ) {
        // Create a new Image object to preload the image
        const img = new window.Image()
        img.src = response.image_data[0]?.url

        // Wait for the image to load before updating the state
        await new Promise((resolve, reject) => {
          img.onload = resolve
          img.onerror = reject
        })

        // Update just this specific image in the message
        setMessages(prev =>
          prev.map(msg => {
            if (msg === message && msg.images) {
              const newImages = [...msg.images]
              newImages[imageIndex] = {
                url: response?.image_data[0]?.url,
                prompt: response?.image_data[0]?.prompt,
                aspect_ratio: response?.image_data[0]?.aspect_ratio,
                output_quality:
                  response?.image_data[0]?.output_quality === 100 ? 100 : 30
              }
              return { ...msg, images: newImages }
            }
            return msg
          })
        )
      }
    } catch (error) {
      console.error('Error recreating image:', error)
    } finally {
      // Remove loading state after image is loaded or if there's an error
      setImageLoadingStates(prev => ({ ...prev, [imageUrl]: false }))
    }
  }

  useEffect(() => {
    const getUser = () => {
      const response = getAgencyUserData()
      if (response) {
        setCurrentUser({
          id: response?.userId,
          Agency: {
            id: response.agencyId,
            AgencyUser: [
              {
                id: response?.id,
                userId: response.userId,
                agencyId: response.agencyId,
                roleName: response.roleName
              }
            ]
          }
        })
      }
    }
    getUser()
  }, [])

  return (
    <div className='flex'>
      {/* Left Sidebar - Fixed */}
      <div className='fixed left-0 h-screen w-[320px] border-r bg-white'>
        <div className='flex h-[508px] flex-col gap-6 px-5 pb-4 pt-5'>
          <div className='flex flex-col gap-4'>
            {/* Back Navigation */}
            <button
              onClick={() => router.back()}
              className='flex items-center gap-2 py-4 text-gray-600 hover:text-gray-900'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='18'
                height='18'
                viewBox='0 0 18 18'
                fill='none'
              >
                <path
                  d='M4.89775 7.14775C5.11742 6.92808 5.11742 6.57192 4.89775 6.35225C4.67808 6.13258 4.32192 6.13258 4.10225 6.35225L1.85381 8.6007C1.84875 8.60572 1.84378 8.61084 1.83891 8.61605C1.74499 8.71657 1.6875 8.85157 1.6875 9C1.6875 9.07545 1.70235 9.14743 1.7293 9.21318C1.75676 9.28033 1.79774 9.34324 1.85225 9.39775L4.10225 11.6478C4.32192 11.8674 4.67808 11.8674 4.89775 11.6478C5.11742 11.4281 5.11742 11.0719 4.89775 10.8523L3.60799 9.5625L15.75 9.5625C16.0607 9.5625 16.3125 9.31066 16.3125 9C16.3125 8.68934 16.0607 8.4375 15.75 8.4375L3.608 8.4375L4.89775 7.14775Z'
                  fill='#5C6167'
                />
              </svg>
              <span className='text-sm font-semibold text-[#1D2126]'>
                Image Generation
              </span>
            </button>

            {/* Top Divider */}
            <div className='h-[1px] bg-gray-200' />

            {/* Settings Dropdown */}
            <button
              onClick={() => setIsSettingsOpen(!isSettingsOpen)}
              className='flex w-full items-center justify-between'
            >
              <h2 className='text-[13px] font-semibold text-[#5C6167]'>
                General Settings
              </h2>
              {isSettingsOpen ? (
                <ChevronUp className='h-5 w-5 text-gray-500' />
              ) : (
                <ChevronDown className='h-5 w-5 text-gray-500' />
              )}
            </button>

            {isSettingsOpen && (
              <div className='flex flex-col gap-6'>
                {/* Image Quality */}
                <div className='flex flex-col gap-4'>
                  <div>
                    <h3 className='mb-1 text-[14px] font-semibold text-[#1D2126]'>
                      Image quality
                    </h3>
                    <p className='text-sm font-normal text-[#6C7275]'>
                      Choose the quality of outcome image.
                    </p>
                  </div>
                  <div className='flex gap-2'>
                    {qualities.map(quality => (
                      <div
                        key={quality.id}
                        // onClick={() => setSelectedQuality(quality.id)}
                        onClick={() =>
                          setSelectedQuality(quality.id as 'super' | 'ultra')
                        }
                        className={`flex h-16 w-[136px] cursor-pointer flex-col justify-center rounded-lg border ${
                          selectedQuality === quality.id
                            ? 'border-[#FE6434] bg-[#FFF5F2]'
                            : 'border-[#E8ECEF] bg-white'
                        }`}
                      >
                        <div className='flex flex-col items-start justify-center py-3 pl-2 pr-4'>
                          <div
                            className={`text-sm font-semibold ${
                              selectedQuality === quality.id
                                ? 'text-[#FE6434]'
                                : 'text-[#1D2126]'
                            }`}
                          >
                            {quality.label}
                          </div>
                          <div className='text-xs font-normal text-[#5C6167]'>
                            {quality.credits}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Aspect Ratio */}
                <div className='flex flex-col gap-4'>
                  <div>
                    <h3 className='mb-1 text-sm font-semibold text-[#1D2126]'>
                      Aspect Ratio
                    </h3>
                    <p className='text-sm font-normal text-[#6C7275]'>
                      Choose the appropriate aspect ratio.
                    </p>
                  </div>
                  <div className='grid grid-cols-4 gap-2'>
                    {aspectRatios.map((ratio, i) => {
                      return (
                        <div key={i} className='text-center'>
                          <button
                            key={ratio.id}
                            onClick={() => setSelectedAspectRatio(ratio.id)}
                            className={`flex h-[64px] w-full flex-col items-center justify-center rounded-lg border ${
                              selectedAspectRatio === ratio.id
                                ? 'border-[#FE6434] bg-[#FFF5F2]'
                                : 'border-[#E8ECEF] bg-white'
                            }`}
                          >
                            <div className='flex items-center justify-center'>
                              <div
                                style={{
                                  width: `${ratio.w}px`,
                                  height: `${ratio.h}px`
                                }}
                                className={`rounded ${
                                  selectedAspectRatio === ratio.id
                                    ? 'bg-[#FE6434]'
                                    : 'bg-[#E8ECEF]'
                                }`}
                              ></div>
                            </div>
                          </button>
                          <span className='text-sm text-[#1D2126]'>
                            {ratio.label}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Number of Images */}
                <div className='flex flex-col gap-4'>
                  <div>
                    <h3 className='mb-1 text-sm font-semibold text-[#1D2126]'>
                      Number of images
                    </h3>
                    <p className='text-sm font-normal text-[#6C7275]'>
                      Choose the image count.
                    </p>
                  </div>
                  <div className='flex gap-2'>
                    {[1, 2, 3, 4].map(num => (
                      <button
                        key={num}
                        onClick={() => setImageCount(num)}
                        className={`flex h-10 w-16 items-center justify-center rounded-full border text-sm font-semibold ${
                          imageCount === num
                            ? 'border-[#FE6434] bg-[#FFF5F2] text-[#FE6434]'
                            : 'border-[#E8ECEF] bg-white text-[#1D2126]'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area - Scrollable */}
      <div className='ml-[320px] flex flex-1 flex-col'>
        {/* Chat Area */}
        <div className='mx-auto flex h-[calc(100vh-85px)] max-w-[1100px] flex-col px-[40px]'>
          <div
            ref={chatContainerRef}
            className='flex-1 overflow-y-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          >
            <div className='mx-auto max-w-[1136px] py-8'>
              {/* Messages */}
              {messages.map((message, index) => (
                <div key={index} className='mb-8'>
                  {message.sender === 'bot' ? (
                    // Bot message - Left side
                    <div className='flex items-start gap-3'>
                      <div className='flex h-10 w-10 items-center justify-center rounded-full bg-[#FE6434] text-white'>
                        <Image
                          src='/images/walter-icon.svg'
                          alt='Walter'
                          width={24}
                          height={24}
                        />
                      </div>
                      <p className='flex-1 text-base leading-7 text-[#1D2126]'>
                        {message.text}
                      </p>
                    </div>
                  ) : (
                    // User message - Right side
                    <div className='flex items-start justify-end gap-3'>
                      <div className='flex items-center gap-2'>
                        <p className='rounded-full bg-[#FE6434] px-4 py-2 text-base leading-7 text-white'>
                          {message.text}
                        </p>
                        {mounted && (
                          <div className='flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF0EB] text-sm font-medium text-[#FE6434]'>
                            {user?.email &&
                              user.email[0].toUpperCase() +
                                (
                                  user.email.split('@')[0][1] || ''
                                ).toUpperCase()}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {message.images && (
                    <div className='mt-4 grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                      {message?.images.map((image, imgIndex) => {
                        return (
                          <div key={imgIndex} className='w-[240px]'>
                            <div
                              className='group relative aspect-square cursor-pointer overflow-hidden rounded-[16px] bg-[#FBFBFB]'
                              onClick={() =>
                                setSelectedImage({
                                  id: String(Date.now()),
                                  url: image.url,
                                  title: 'Generated Image',
                                  category: 'AI Generated',
                                  prompt: image?.prompt,
                                  quality:
                                    image?.output_quality === 100
                                      ? 'ultra'
                                      : 'super',
                                  aspect_ratio: image?.aspect_ratio,
                                  metadata: {
                                    prompt: prompt,
                                    quality: selectedQuality,
                                    aspect_ratio: selectedAspectRatio,
                                    num_outputs: 1,
                                    output_quality:
                                      selectedQuality === 'ultra' ? 100 : 30,
                                    num_inference_steps:
                                      selectedQuality === 'ultra' ? 8 : 4
                                  }
                                })
                              }
                            >
                              <Image
                                src={image?.url}
                                alt='Generated image'
                                width={260}
                                height={260}
                                className='h-[260px] w-[260px] object-cover'
                                priority
                              />
                              {imageLoadingStates[image.url] && (
                                <div className='absolute inset-0 flex items-center justify-center bg-black/30'>
                                  <div className='flex flex-col items-center gap-2'>
                                    <div className='h-8 w-8 animate-spin rounded-full border-4 border-white border-t-transparent'></div>
                                    <span className='text-sm text-white'>
                                      Regenerating...
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>
                            <div className='mt-2 flex justify-between'>
                              <div>
                                <button
                                  onClick={() => handleDownloadImage(image.url)}
                                  className='p-2 disabled:opacity-50'
                                >
                                  <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    width='16'
                                    height='16'
                                    viewBox='0 0 16 16'
                                    fill='none'
                                  >
                                    <path
                                      d='M8.5 2C8.5 1.72386 8.27614 1.5 8 1.5C7.72386 1.5 7.5 1.72386 7.5 2V7.45956L7.02022 6.97978C6.82496 6.78452 6.50838 6.78452 6.31311 6.97978C6.11785 7.17504 6.11785 7.49162 6.31311 7.68689L7.64645 9.02022C7.84171 9.21548 8.15829 9.21548 8.35355 9.02022L9.68689 7.68689C9.88215 7.49162 9.88215 7.17504 9.68689 6.97978C9.49162 6.78452 9.17504 6.78452 8.97978 6.97978L8.5 7.45956V2Z'
                                      fill='#5C6167'
                                    />
                                    <path
                                      d='M2.5 10C2.5 9.17157 3.17157 8.5 4 8.5C4.27614 8.5 4.5 8.27614 4.5 8C4.5 7.72386 4.27614 7.5 4 7.5C2.61929 7.5 1.5 8.61929 1.5 10V11.3333C1.5 13.0822 2.91777 14.5 4.66667 14.5H11.3333C13.0822 14.5 14.5 13.0822 14.5 11.3333V10C14.5 8.61929 13.3807 7.5 12 7.5C11.7239 7.5 11.5 7.72386 11.5 8C11.5 8.27614 11.7239 8.5 12 8.5C12.8284 8.5 13.5 9.17157 13.5 10V11.3333C13.5 12.53 12.53 13.5 11.3333 13.5H4.66667C3.47005 13.5 2.5 12.53 2.5 11.3333V10Z'
                                      fill='#5C6167'
                                    />
                                  </svg>
                                </button>
                              </div>
                              <div className='flex gap-1'>
                                {index === latestImageMessageIndex && (
                                  <div>
                                    <button
                                      onClick={() =>
                                        handleRecreateImage(
                                          image.url,
                                          imgIndex,
                                          message
                                        )
                                      }
                                      disabled={imageLoadingStates[image.url]}
                                      className='p-2 disabled:opacity-50'
                                    >
                                      <svg
                                        xmlns='http://www.w3.org/2000/svg'
                                        width='16'
                                        height='16'
                                        viewBox='0 0 16 16'
                                        fill='none'
                                      >
                                        <path
                                          d='M12.7717 7.61062C12.5735 5.12324 10.4921 3.1665 7.95378 3.1665C6.42764 3.1665 5.06692 3.87324 4.18032 4.97924C4.02781 5.16948 3.88943 5.37145 3.76675 5.58353C3.62848 5.82256 3.32261 5.90424 3.08358 5.76597C2.84455 5.6277 2.76287 5.32184 2.90114 5.08281C3.04924 4.8268 3.21619 4.58316 3.40007 4.35377C4.4683 3.0212 6.1114 2.1665 7.95378 2.1665C11.0536 2.1665 13.5888 4.58443 13.776 7.63715L14.2669 7.14628C14.4622 6.95102 14.7787 6.95102 14.974 7.14628C15.1693 7.34155 15.1693 7.65813 14.974 7.85339L13.6407 9.18672C13.4454 9.38199 13.1288 9.38199 12.9336 9.18672L11.6002 7.85339C11.405 7.65813 11.405 7.34155 11.6002 7.14628C11.7955 6.95102 12.1121 6.95102 12.3073 7.14628L12.7717 7.61062Z'
                                          fill='#5C6167'
                                        />
                                        <path
                                          d='M0.980431 8.14628C0.785169 8.34155 0.785169 8.65813 0.980431 8.85339C1.17569 9.04865 1.49228 9.04865 1.68754 8.85339L2.17841 8.36252C2.36567 11.4152 4.90079 13.8332 8.00065 13.8332C9.84303 13.8332 11.4861 12.9785 12.5544 11.6459C12.7382 11.4165 12.9052 11.1729 13.0533 10.9169C13.1916 10.6778 13.1099 10.372 12.8708 10.2337C12.6318 10.0954 12.3259 10.1771 12.1877 10.4161C12.065 10.6282 11.9266 10.8302 11.7741 11.0204C10.8875 12.1264 9.52678 12.8332 8.00065 12.8332C5.4623 12.8332 3.38096 10.8764 3.18276 8.38905L3.6471 8.85339C3.84236 9.04865 4.15894 9.04865 4.3542 8.85339C4.54947 8.65813 4.54947 8.34155 4.3542 8.14628L3.02087 6.81295C2.82561 6.61769 2.50903 6.61769 2.31376 6.81295L0.980431 8.14628Z'
                                          fill='#5C6167'
                                        />
                                      </svg>
                                    </button>
                                  </div>
                                )}
                                <button
                                  onClick={() => handleEditImage(image.url)}
                                  className='p-2'
                                >
                                  <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    width='16'
                                    height='16'
                                    viewBox='0 0 16 16'
                                    fill='none'
                                  >
                                    <path
                                      fillRule='evenodd'
                                      clipRule='evenodd'
                                      d='M2.19526 10.4717L9 3.66692C9.92047 2.74644 11.4129 2.74644 12.3333 3.66692C13.2538 4.58739 13.2538 6.07978 12.3333 7.00025L5.5286 13.805C5.40357 13.93 5.234 14.0003 5.05719 14.0003H2.66667C2.29848 14.0003 2 13.7018 2 13.3336V10.9431C2 10.7663 2.07024 10.5967 2.19526 10.4717ZM3 13.0003V11.0811L9.70711 4.37403C10.2371 3.84407 11.0963 3.84407 11.6262 4.37403C12.1562 4.90398 12.1562 5.7632 11.6262 6.29315L4.91912 13.0003H3Z'
                                      fill='#5C6167'
                                    />
                                    <path
                                      d='M8 12.8336C7.72386 12.8336 7.5 13.0574 7.5 13.3336C7.5 13.6097 7.72386 13.8336 8 13.8336H12.6667C12.9428 13.8336 13.1667 13.6097 13.1667 13.3336C13.1667 13.0574 12.9428 12.8336 12.6667 12.8336H8Z'
                                      fill='#5C6167'
                                    />
                                  </svg>
                                </button>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className='mb-8 flex items-start gap-3'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full bg-[#FE6434] text-white'>
                    <Image
                      src='/images/walter-icon.svg'
                      alt='Walter'
                      width={16}
                      height={16}
                      className='h-4 w-4'
                    />
                  </div>
                  <div className='flex space-x-2'>
                    <div className='h-3 w-3 animate-bounce rounded-full bg-gray-200'></div>
                    <div className='h-3 w-3 animate-bounce rounded-full bg-gray-200 delay-100'></div>
                    <div className='h-3 w-3 animate-bounce rounded-full bg-gray-200 delay-200'></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input Area - Fixed at bottom */}
          <div className='w-full pt-3'>
            <div className='relative flex items-center'>
              <input
                type='text'
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder='Write your prompt to generate'
                className='h-[48px] min-w-[80px] flex-1 rounded-[28px] border border-[#FE6434] px-6 text-base focus:outline-none'
              />
              <button
                onClick={handleGenerateImage}
                disabled={isGenerating}
                className='absolute right-2 flex h-[32px] min-w-[111px] items-center justify-center gap-2 rounded-[28px] bg-[#FE6434] px-4 py-[8px] text-white transition-colors hover:bg-[#e55a2f] disabled:opacity-50'
              >
                <Image
                  src='/images/walter-icon.svg'
                  alt='Walter'
                  width={16}
                  height={16}
                  className='h-4 w-4'
                />
                <span className='text-sm font-semibold'>
                  {isGenerating ? 'Generating...' : 'Generate'}
                </span>
              </button>
            </div>
            {error && <p className='mt-2 text-sm text-red-500'>{error}</p>}
          </div>
        </div>
      </div>

      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
        onImageGenerated={handleImageGenerated}
        onImageDelete={handleImageDelete}
      />
    </div>
  )
}
