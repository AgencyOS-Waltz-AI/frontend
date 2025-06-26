'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import { generateImage } from '@/components/shared/chatbox/utils/api'
import ImageModal from '../components/ImageModal'
import { getAgencyUser, getUserData } from '@/app/(main)/agency/(auth)/helper'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import { RoleName } from '@prisma/client'
import { User } from '@prisma/client'
import SettingsModal from './SettingsModal'
import ResizeModal from './ResizeModal'
import TextEditModal from './TextEditModal'
import { Canvas } from 'fabric'
import ChatInputArea from './ChatInputArea'
import { useCredits } from '@/context/credits-context/Credits-context'
import { CREDIT_COSTS, Feature } from '../lib/constants'

interface ImageQuality {
  id: string
  label: string
  credits: string
}
const qualities: ImageQuality[] = [
  { id: 'super', label: 'Super', credits: `${CREDIT_COSTS[Feature.IMAGE_GENERATION_SUPER]} credit per image`},
  { id: 'ultra', label: 'Ultra', credits: `${CREDIT_COSTS[Feature.IMAGE_GENERATION_ULTRA]} credit per image`}
]

interface AspectRatio {
  id: string
  label: string
  value: string
  w: number
  h: number
}

const aspectRatios: AspectRatio[] = [
  { id: '1:1', label: '1:1', value: 'square', w: 25, h: 25 },
  { id: '9:16', label: '9:16', value: 'portrait', w: 25, h: 45 },
  { id: '4:3', label: '4:3', value: 'standard', w: 44, h: 34 },
  { id: '3:2', label: '3:2', value: 'classic', w: 45, h: 30 },
  { id: '16:9', label: '16:9', value: 'widescreen', w: 25, h: 45 },
  { id: '3:4', label: '3:4', value: 'portrait2', w: 45, h: 34 },
  { id: '2:3', label: '2:3', value: 'portrait3', w: 45, h: 30 }
]
// interface AspectRatio {
//   id: string
//   label: string
//   value: string
//   w: number
//   h: number
// }

// interface ImageQuality {
//   id: string
//   label: string
//   credits: string
// }

// interface ChatGenerationProps {
//   selectedChatImage: ImageItem | null;
//   setGalleryImages: (images: ImageItem[]) => void;
//   setGalleryImagesLoading: (loading: boolean) => void;
// }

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
  imageGenerated?: boolean 
  imageEdit?: boolean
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

interface ChatGenerationProps {
  handleAIReplaceClick: () => void
  handleAIBrushClick: () => void
  isRetouchMode?: boolean
  canvasHasImage?: boolean
  applyAIReplace?: (prompt: string) => Promise<string | undefined>
  activeOption?: string | null
  selectedChatImage: ImageItem | null
  setGalleryImages: (images: ImageItem[]) => void
  setGalleryImagesLoading: (loading: boolean) => void

  onSelectResizeValue: (value: AspectRatio) => void
  onFontChange: (value: string) => void
  fontSize: number
  onFontSizeChange: (value: number) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  activeObject: any
  canvas: Canvas | null
  lineHeight: number
  onLineHeightChange: (value: number) => void
  charSpacing: number
  onCharspacingChange: (value: number) => void
  toggleTextStyle: (
    style: 'bold' | 'italic' | 'underline' | 'strikethrough' | 'case'
  ) => void
  setTextAlign: (text: 'left' | 'center' | 'right') => void
  setListStyle: (value: 'bullet' | 'number') => void
  textColor: string
  handleTextColor: (value: string) => void
  onClickAddText: () => void
  onApplyCrop: () => void
  onCancelCrop: () => void
  closeAllOverlays: () => void
  prompt: string
  setPrompt: (value: string) => void
  onRetouchSubmit: (prompt: string) => Promise<void>
  isOverallGenerating: boolean
  isAIBrushMode: boolean
  isAIReplaceMode: boolean
  isCancel: boolean
  onCancelChange: (value: boolean) => void
  handleEdit: (imageUrl: string) => void
  isEditOpenMobileView?: boolean;
  isMobile?: boolean
}

export default function ChatGeneration({
  handleAIReplaceClick,
  handleAIBrushClick,
  isRetouchMode,
  canvasHasImage,
  // applyAIReplace,
  activeOption,
  onApplyCrop,
  onCancelCrop,
  selectedChatImage,
  setGalleryImages,
  setGalleryImagesLoading,
  prompt,
  setPrompt,
  onRetouchSubmit,
  isOverallGenerating,
  isAIBrushMode,
  isAIReplaceMode,
  isCancel,
  onSelectResizeValue,
  onFontChange,
  fontSize,
  onFontSizeChange,
  activeObject,
  canvas,
  lineHeight,
  onLineHeightChange,
  charSpacing,
  onCharspacingChange,
  toggleTextStyle,
  setTextAlign,
  setListStyle,
  textColor,
  handleTextColor,
  onClickAddText,
  closeAllOverlays,
  onCancelChange,
  handleEdit,
  isEditOpenMobileView,
  isMobile
}: ChatGenerationProps) {
  // type Props = {
  //   onSelectResizeValue: (value: AspectRatio) => void,
  //   onFontChange: (value: string) => void,
  //   fontSize: number,
  //   onFontSizeChange: (value: number) => void,
  //   activeObject: any
  //   canvas: Canvas | null
  //   lineHeight: number
  //   onLineHeightChange: (value: number) => void
  //   charSpacing: number
  //   onCharspacingChange: (value: number) => void
  //   toggleTextStyle: (style: 'bold' | 'italic' | 'underline' | 'strikethrough' | 'case') => void
  //   setTextAlign: (text: 'left' | 'center' | 'right') => void
  //   setListStyle: (value: 'bullet' | 'number') => void
  //   textColor: string
  //   handleTextColor: (value: string) => void
  //   onClickAddText: () => void
  // }

  // export default function GenerateImage({onSelectResizeValue, onFontChange, fontSize, onFontSizeChange, activeObject, canvas, lineHeight, onLineHeightChange, charSpacing, onCharspacingChange, toggleTextStyle, setTextAlign, setListStyle, textColor, handleTextColor, onClickAddText}: Props) {
  const searchParams = useSearchParams()
  const { fetchCreditsSummary } = useCredits();
  // const [prompt, setPrompt] = useState('')  // const router = useRouter()

  const [selectedAspectRatio, setSelectedAspectRatio] = useState('1:1')
  const [selectedQuality, setSelectedQuality] = useState<'super' | 'ultra'>(
    'super'
  )
  const [imageCount, setImageCount] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [mounted, setMounted] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isResizeOpen, setIsResizeOpen] = useState(false)
  const [isTextEditorOpen, setIsTextEditorOpen] = useState(false)
  const [isEditOpenMobile, setIsEditOpenMobile] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null)

  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hi, I'm Walter! I'm here to help you create your cool images. Just let me know what kind of image you'd like to create, and I'll get started for you!",
      sender: 'bot'
    }
  ])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [JSON.stringify(messages)])

  // Move localStorage logic to useEffect
  useEffect(() => {
    const savedMessages = localStorage.getItem('waltz-chat-messages')
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages))
    }
  }, [])

  useEffect(() => {
    if (isCancel) {
      setIsResizeOpen(false)
      setIsTextEditorOpen(false)
      // Reset isCancel after closing modals
      if (typeof onCancelChange === 'function') {
        onCancelChange(false)
      }
    }
  }, [isCancel])

  const [isTyping, setIsTyping] = useState(false)
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [imageLoadingStates, setImageLoadingStates] = useState<LoadingState>({})

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [latestImageMessageIndex, setLatestImageMessageIndex] =
    useState<number>(-1)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [currentUser, setCurrentUser] = useState<UserData | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [user, setUser] = useState<User | null>(null)

  const router = useRouter()

  const areModelButtonsDisabled = !canvasHasImage
  const isSettingsDisabled = canvasHasImage

  // const aspectRatios: AspectRatio[] = [
  //   { id: '1:1', label: '1:1', value: 'square', w: 25, h: 25 },
  //   { id: '9:16', label: '9:16', value: 'portrait', w: 25, h: 45 },
  //   { id: '4:3', label: '4:3', value: 'standard', w: 44, h: 34 },
  //   { id: '3:2', label: '3:2', value: 'classic', w: 45, h: 30 },
  //   { id: '16:9', label: '16:9', value: 'widescreen', w: 25, h: 45 },
  //   { id: '3:4', label: '3:4', value: 'portrait2', w: 45, h: 34 },
  //   { id: '2:3', label: '2:3', value: 'portrait3', w: 45, h: 30 }
  // ]

  // const qualities: ImageQuality[] = [
  //   { id: 'super', label: 'Super', credits: '1 credit per image' },
  //   { id: 'ultra', label: 'Ultra', credits: '3 credit per image' }
  // ]

  useEffect(() => {
    if (selectedChatImage) {
      const newMessage: Message = {
        text: 'You select to edit next image',
        sender: 'bot' as const,
        images: [{ url: selectedChatImage.url }],
        imageEdit: true
      }

      // Directly update messages without checking for duplicates
      setMessages(prev => {
        const updatedMessages = [...prev, newMessage]
        localStorage.setItem(
          'waltz-chat-messages',
          JSON.stringify(updatedMessages)
        )
        return updatedMessages
      })
    }
  }, [selectedChatImage])

  const sendBotMessage = async (
    text: string,
    options: {
      images?: Array<{
        url: string
        prompt?: string
        aspect_ratio?: string
        output_quality?: number
      }>
      imageGenerated?: boolean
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
      // setError('Please enter a prompt')
      return
    }

    try {
      setIsGenerating(true)
      setGalleryImagesLoading(true)
      setError(null)

      // Store the current prompt for later use
      const currentPrompt = prompt
      setPrompt('')

      // Add user's prompt to messages
      setMessages(prev => [...prev, { text: currentPrompt, sender: 'user' }])

      // Check if we're in retouch mode
      if (isRetouchMode && canvasHasImage) {
        try {
          await sendBotMessage('Retouching the selected area...')
          // Call the unified retouch submission handler from page.tsx
          await onRetouchSubmit(currentPrompt)
          await sendBotMessage(
            'Retouching completed! Your image has been updated.'
          )
        } catch (error) {
          console.error('Retouch error:', error)
          await sendBotMessage(
            'Sorry, I encountered an error while retouching the image. Please try again.'
          )
          throw error
        }
        return
      }

      // If not in retouch mode, proceed with normal image generation
      // await sendBotMessage('Here we go! Working on those images as we speak.')
      await sendBotMessage(
        `Hey, your image with ${selectedAspectRatio} ratio, ${selectedQuality} quality, are generating now...`
      )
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
      fetchCreditsSummary()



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
          output_quality: item.output_quality,
          title: 'Generated Image',
          category: 'AI Generated'
        }))

        setGalleryImages(images || [])

        // Send message with generated images
        await sendBotMessage(
          `Please check the ${response?.count || '0'} images on canvas and select for editing one`,
          {
            images: images?.map(img => ({
              url: img.url,
              prompt: img?.prompt,
              aspect_ratio: img?.aspect_ratio,
              output_quality: img?.output_quality
            })),
            imageGenerated: true
          }
        )
      } else if (
        response &&
        response?.type === 'navigation' &&
        response?.status === 200 &&
        response?.result
      ) {
        await sendBotMessage(
          response.message || 'Navigating to the requested page...'
        )
        router.push(response.result)
      } else {
        throw new Error('Invalid response format from image generation')
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to generate images'
      // setError(errorMessage)

      await sendBotMessage(errorMessage)
    } finally {
      setIsGenerating(false)
      setGalleryImagesLoading(false)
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
      setGalleryImagesLoading(true)
      await sendBotMessage(
        `Hey, your image with ${aspectRatio} ratio, ${quality} quality, are generating now...`
      )
      // Add user's prompt to messages
      setMessages(prev => [...prev, { text: initialPrompt, sender: 'user' }])
      const prompt = initialPrompt
      setPrompt('')
      // Send "generating" message
      const agencyUser = getAgencyUser()
      const response = await generateImage({
        prompt: prompt,
        // go_fast:go_fast,
        go_fast: quality === 'super',
        megapixels: '1',
        num_outputs: imagesCount || imageCount,
        aspect_ratio: aspectRatio || selectedAspectRatio,
        output_format: 'png',
        output_quality: quality === 'ultra' ? 100 : 30,
        num_inference_steps: quality === 'ultra' ? 4 : 4,
        agency_user_id: agencyUser?.agencyUserId?.id
      })
      fetchCreditsSummary()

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
          output_quality: item.output_quality,
          title: 'Generated Image',
          category: 'AI Generated'
        }));
      
        setGalleryImages(images || []);
      

        // Send message with generated images
        await sendBotMessage(
          `Please check the ${response?.count || '0'} images on canvas and select for editing one`,
          {
            images: images.map(img => ({
              url: img.url,
              prompt: img.prompt,
              aspect_ratio: img.aspect_ratio,
              output_quality: img.output_quality
            })),
            imageGenerated: true
          }
        );
      
      } else {
        throw new Error('Invalid response format from image generation')
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to generate images'
      // setError(errorMessage)

      // Send error message to chat
      await sendBotMessage(
        errorMessage === 'Image generation quota exceeded'
          ? 'You have reached your image generation quota limit. Please try again later.'
          : 'I apologize, but I encountered an error generating your images. Please try again.'
      )
    } finally {
      setIsGenerating(false)
      setGalleryImagesLoading(false)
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

  // const handleEditImage = (imageUrl: string) => {
  //   const agencyUserId = currentUser?.Agency?.AgencyUser?.[0]?.id || ''
  //   router.push(
  //     `/ai-design-center/generate-image?imageUrl=${encodeURIComponent(imageUrl)}&agencyUserId=${agencyUserId}`
  //   )
  // }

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

  // const handleDownloadImage = async (imageUrl: string) => {
  //   try {
  //     const response = await fetch(imageUrl)
  //     const blob = await response.blob()
  //     const url = window.URL.createObjectURL(blob)
  //     const link = document.createElement('a')
  //     link.href = url
  //     link.download = `generated-image-${Date.now()}.png`
  //     document.body.appendChild(link)
  //     link.click()
  //     document.body.removeChild(link)
  //     window.URL.revokeObjectURL(url)
  //   } catch (error) {
  //     console.error('Error downloading image:', error)
  //   }
  // }

  // const handleRecreateImage = async (
  //   imageUrl: string,
  //   imageIndex: number,
  //   message: Message
  // ) => {
  //   try {
  //     // Set loading state for this specific image
  //     setImageLoadingStates(prev => ({ ...prev, [imageUrl]: true }))

  //     // Find the user's prompt message that came before this bot message
  //     const messageIndex = messages.findIndex(msg => msg === message)
  //     const lastUserMessage = messages
  //       .slice(0, messageIndex)
  //       .reverse()
  //       .find(msg => msg.sender === 'user')
  //     const userPrompt = lastUserMessage?.text || ''

  //     const response = await generateImage({
  //       prompt: userPrompt,
  //       go_fast: selectedQuality === 'super',
  //       megapixels: '1',
  //       num_outputs: 1,
  //       aspect_ratio: selectedAspectRatio,
  //       output_format: 'png',
  //       output_quality: selectedQuality === 'ultra' ? 100 : 30,
  //       num_inference_steps: selectedQuality === 'ultra' ? 4 : 4
  //     })

  //     if (
  //       response &&
  //       Array.isArray(response.image_data) &&
  //       response.image_data.length > 0
  //     ) {
  //       // Create a new Image object to preload the image
  //       const img = new window.Image()
  //       img.src = response.image_data[0]?.url

  //       // Wait for the image to load before updating the state
  //       await new Promise((resolve, reject) => {
  //         img.onload = resolve
  //         img.onerror = reject
  //       })

  //       // Update just this specific image in the message
  //       setMessages(prev =>
  //         prev.map(msg => {
  //           if (msg === message && msg.images) {
  //             const newImages = [...msg.images]
  //             newImages[imageIndex] = {
  //               url: response?.image_data[0]?.url,
  //               prompt: response?.image_data[0]?.prompt,
  //               aspect_ratio: response?.image_data[0]?.aspect_ratio,
  //               output_quality: response?.image_data[0]?.output_quality === 100 ? 100 : 30
  //             }
  //             return { ...msg, images: newImages }
  //           }
  //           return msg
  //         })
  //       )
  //     }
  //   } catch (error) {
  //     console.error('Error recreating image:', error)
  //   } finally {
  //     // Remove loading state after image is loaded or if there's an error
  //     setImageLoadingStates(prev => ({ ...prev, [imageUrl]: false }))
  //   }
  // }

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

  const isInputDisabled = () => {
    if (isTextEditorOpen || isResizeOpen || isOverallGenerating) {
      return true
    }

    if (isRetouchMode && canvasHasImage) {
      return false
    }

    if (!isRetouchMode && canvasHasImage) {
      return true
    }

    if (activeOption === 'ai-brush') {
      return true
    }

    return false
  }

  useEffect(() => {
    // Find the last message with imageGenerated === true
    if (Array.isArray(messages)) {
      for (let i = messages.length - 1; i >= 0; i--) {
        const msg = messages[i];
        if (msg.imageGenerated && Array.isArray(msg.images)) {
          setGalleryImages(
            msg.images.map((img, idx) => ({
              id: `${idx}-${Date.now()}`,
              url: img.url,
              title: 'Generated Image',
              category: 'AI Generated',
              prompt: img.prompt,
              quality: undefined,
              aspect_ratio: img.aspect_ratio,
              metadata: undefined,
            }))
          );
          break;
        }
      }
    }
  }, [messages, setGalleryImages]);

  return (
  <div>
    <div className={`flex ${isEditOpenMobileView ? 'hidden' : 'w-full'}`}>
      {/* Main Content Area - Scrollable */}
      <div className='flex flex-1 flex-col'>
        {/* Chat Area */}
        <div className='mx-auto flex h-[calc(100vh-85px)] max-w-[1100px] flex-col px-[15px]'>
          <div
            ref={chatContainerRef}
            className='scrollbar-hide flex flex-1 flex-col justify-end overflow-y-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          >
            <div className='scrollbar-hide mx-auto max-w-[1136px] overflow-y-auto py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
              {/* Messages */}
              {messages.map((message, index) => (
                <div key={index} className='mb-8'>
                  {message.sender === 'bot' ? (
                    <div>
                      {/* Bot message with icon and text */}
                      <div className='flex items-start gap-3'>
                        <div className='flex h-10 w-10 items-center justify-center text-white'>
                          <Image
                            src='/images/walter-icon-orange.svg'
                            alt='Walter'
                            width={24}
                            height={24}
                          />
                        </div>
                        <p className='flex-1 text-base leading-7 text-white'>
                          {message.text}
                        </p>
                      </div>

                        {/* Only show images for "You select to edit next image" messages */}
                        {message.images && message.images.length > 0 && (
                          <>
                            {/* Desktop: show if NOT imageGenerated OR if it's an edit message (imageEdit) */}
                            {(!message.imageGenerated || message.imageEdit) && (
                              <div className='mt-4 hidden md:block'>
                                <div className='grid grid-cols-2 gap-2'>
                                  {message.images.map((img, idx) => (
                                    <div
                                      key={idx}
                                      className='cursor-pointe group relative aspect-square h-full w-full overflow-hidden rounded-[16px] bg-[#FBFBFB0]'
                                      onClick={() => {
                                        setIsEditOpenMobile(true)
                                        if (handleEdit && isMobile) {
                                          handleEdit(img.url)
                                        }
                                      }}
                                    >
                                      <Image
                                        src={img.url}
                                        alt='Generated'
                                        width={500}
                                        height={500}
                                        className='h-full w-full object-cover'
                                        priority
                                      />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                            {/* Mobile: always show */}
                            <div className='mt-4 block md:hidden'>
                              <div className='grid grid-cols-2 gap-2 '>
                                {message.images.map((img, idx) => (
                                  <div
                                    key={idx}
                                    className='cursor-pointe group relative aspect-square h-full w-full overflow-hidden rounded-[16px] bg-[#FBFBFB0]'
                                    onClick={() => {
                                      setIsEditOpenMobile(true)
                                      if (handleEdit) {
                                        handleEdit(img.url)
                                      }
                                    }}
                                  >
                                    <Image
                                      src={img.url}
                                      alt='Generated'
                                      width={500}
                                      height={500}
                                      className='h-full w-full object-cover'
                                      priority
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    ) : (
                      // User message rendering stays the same
                      <div className='flex items-start justify-end gap-3'>
                        <div className='flex items-center gap-2 justify-end'>
                        <p className='rounded-lg bg-gray-800 px-4 py-2 text-base leading-7 text-white whitespace-pre-line max-w-[85%]'>
                          {message.text}
                        </p>
                      </div>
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

              <div ref={bottomRef} />
            </div>
          </div>

          {/* Input Area - Fixed at bottom */}
          <div className='w-full pt-3'>
            {isResizeOpen && (
              <ResizeModal
                onSelectResizeValue={onSelectResizeValue}
                aspectRatios={aspectRatios}
                selectedQuality={selectedQuality}
                selectedAspectRatio={selectedAspectRatio}
                imageCount={imageCount}
                onQualityChange={quality => setSelectedQuality(quality)}
                onAspectRatioChange={ratio => setSelectedAspectRatio(ratio)}
                onImageCountChange={count => setImageCount(count)}
                onClose={() => setIsResizeOpen(false)}
                onApplyCrop={onApplyCrop}
                onCancelCrop={onCancelCrop}
              />
            )}
            {isSettingsOpen && (
              <SettingsModal
                qualities={qualities}
                aspectRatios={aspectRatios}
                selectedQuality={selectedQuality}
                selectedAspectRatio={selectedAspectRatio}
                imageCount={imageCount}
                onQualityChange={quality => setSelectedQuality(quality)}
                onAspectRatioChange={ratio => setSelectedAspectRatio(ratio)}
                onImageCountChange={count => setImageCount(count)}
                onClose={() => setIsSettingsOpen(false)}
              />
            )}
            {isTextEditorOpen && (
              <TextEditModal
                onFontChange={onFontChange}
                onClose={() => setIsTextEditorOpen(false)}
                fontSize={fontSize}
                onFontSizeChange={onFontSizeChange}
                activeObject={activeObject}
                canvas={canvas}
                lineHeight={lineHeight}
                onLineHeightChange={onLineHeightChange}
                charSpacing={charSpacing}
                onCharspacingChange={onCharspacingChange}
                toggleTextStyle={toggleTextStyle}
                setTextAlign={setTextAlign}
                setListStyle={setListStyle}
                textColor={textColor}
                handleTextColor={handleTextColor}
              />
            )}
            <ChatInputArea
              prompt={prompt}
              setPrompt={setPrompt}
              isInputDisabled={isInputDisabled}
              error={error}
              isGenerating={isGenerating}
              isSettingsOpen={isSettingsOpen}
              isResizeOpen={isResizeOpen}
              isTextEditorOpen={isTextEditorOpen}
              isAIReplaceMode={isAIReplaceMode}
              isAIBrushMode={isAIBrushMode}
              isSettingsDisabled={!!isSettingsDisabled}
              areModelButtonsDisabled={areModelButtonsDisabled}
              handleGenerateImage={handleGenerateImage}
              handleAIReplaceClick={handleAIReplaceClick}
              handleAIBrushClick={handleAIBrushClick}
              closeAllOverlays={closeAllOverlays}
              setIsSettingsOpen={setIsSettingsOpen}
              setIsResizeOpen={setIsResizeOpen}
              setIsTextEditorOpen={setIsTextEditorOpen}
              onClickAddText={onClickAddText}
            />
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
      <div className={`${isEditOpenMobileView ? 'w-full absolute bottom-0 z-[999] px-[16px] pb-[16px]' : 'hidden'}`}>
        {isResizeOpen && (
          <ResizeModal
            onSelectResizeValue={onSelectResizeValue}
            aspectRatios={aspectRatios}
            selectedQuality={selectedQuality}
            selectedAspectRatio={selectedAspectRatio}
            imageCount={imageCount}
            onQualityChange={quality => setSelectedQuality(quality)}
            onAspectRatioChange={ratio => setSelectedAspectRatio(ratio)}
            onImageCountChange={count => setImageCount(count)}
            onClose={() => setIsResizeOpen(false)}
            onApplyCrop={onApplyCrop}
            onCancelCrop={onCancelCrop}
          />
        )}
        {isSettingsOpen && (
          <SettingsModal
            qualities={qualities}
            aspectRatios={aspectRatios}
            selectedQuality={selectedQuality}
            selectedAspectRatio={selectedAspectRatio}
            imageCount={imageCount}
            onQualityChange={quality => setSelectedQuality(quality)}
            onAspectRatioChange={ratio => setSelectedAspectRatio(ratio)}
            onImageCountChange={count => setImageCount(count)}
            onClose={() => setIsSettingsOpen(false)}
          />
        )}
        {isTextEditorOpen && (
          <TextEditModal
            onFontChange={onFontChange}
            onClose={() => setIsTextEditorOpen(false)}
            fontSize={fontSize}
            onFontSizeChange={onFontSizeChange}
            activeObject={activeObject}
            canvas={canvas}
            lineHeight={lineHeight}
            onLineHeightChange={onLineHeightChange}
            charSpacing={charSpacing}
            onCharspacingChange={onCharspacingChange}
            toggleTextStyle={toggleTextStyle}
            setTextAlign={setTextAlign}
            setListStyle={setListStyle}
            textColor={textColor}
            handleTextColor={handleTextColor}
          />
        )}
        <ChatInputArea
          prompt={prompt}
          setPrompt={setPrompt}
          isInputDisabled={isInputDisabled}
          error={error}
          isGenerating={isGenerating}
          isSettingsOpen={isSettingsOpen}
          isResizeOpen={isResizeOpen}
          isTextEditorOpen={isTextEditorOpen}
          isAIReplaceMode={isAIReplaceMode}
          isAIBrushMode={isAIBrushMode}
          isSettingsDisabled={!!isSettingsDisabled}
          areModelButtonsDisabled={areModelButtonsDisabled}
          handleGenerateImage={handleGenerateImage}
          handleAIReplaceClick={handleAIReplaceClick}
          handleAIBrushClick={handleAIBrushClick}
          closeAllOverlays={closeAllOverlays}
          setIsSettingsOpen={setIsSettingsOpen}
          setIsResizeOpen={setIsResizeOpen}
          setIsTextEditorOpen={setIsTextEditorOpen}
          onClickAddText={onClickAddText}
        />
      </div>
    </div>
  )
}