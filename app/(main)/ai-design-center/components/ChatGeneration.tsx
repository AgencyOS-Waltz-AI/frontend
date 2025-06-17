'use client'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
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
interface ImageQuality {
  id: string
  label: string
  credits: string
}
const qualities: ImageQuality[] = [
  { id: 'super', label: 'Super', credits: '1 credit per image' },
  { id: 'ultra', label: 'Ultra', credits: '3 credit per image' }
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
  handleAIReplaceClick: () => void;
  handleAIBrushClick: () => void;
  isRetouchMode?: boolean;
  canvasHasImage?: boolean;
  applyAIReplace?: (prompt: string) => Promise<string | undefined>;
  activeOption?: string | null;
  selectedChatImage: ImageItem | null;
  setGalleryImages: (images: ImageItem[]) => void;
  setGalleryImagesLoading: (loading: boolean) => void;

  onSelectResizeValue: (value: AspectRatio) => void,
  onFontChange: (value: string) => void,
  fontSize: number,
  onFontSizeChange: (value: number) => void,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  activeObject: any,
  canvas: Canvas | null
  lineHeight: number
  onLineHeightChange: (value: number) => void
  charSpacing: number
  onCharspacingChange: (value: number) => void
  toggleTextStyle: (style: 'bold' | 'italic' | 'underline' | 'strikethrough' | 'case') => void
  setTextAlign: (text: 'left' | 'center' | 'right') => void
  setListStyle: (value: 'bullet' | 'number') => void
  textColor: string
  handleTextColor: (value: string) => void
  onClickAddText: () => void
  onApplyCrop: () => void
  onCancelCrop: () => void
  closeAllOverlays: () => void
  prompt: string;
  setPrompt: (value: string) => void;
  onRetouchSubmit: (prompt: string) => Promise<void>;
  isOverallGenerating: boolean;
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
  selectedChatImage, setGalleryImages, setGalleryImagesLoading,
  prompt, setPrompt,
  onRetouchSubmit,
  isOverallGenerating,

  onSelectResizeValue, onFontChange, fontSize, onFontSizeChange, activeObject, canvas, lineHeight, onLineHeightChange, charSpacing, onCharspacingChange, toggleTextStyle, setTextAlign, setListStyle, textColor, handleTextColor, onClickAddText,
  closeAllOverlays,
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

  const bottomRef = useRef<HTMLDivElement | null>(null);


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

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [JSON.stringify(messages)]);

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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [imageLoadingStates, setImageLoadingStates] = useState<LoadingState>({})
  const [isRebaseActive, setIsRebaseActive] = useState(false)
  const [isActiveBrush, setIsActiveBrush] = useState(false)


  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [latestImageMessageIndex, setLatestImageMessageIndex] =
    useState<number>(-1)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [currentUser, setCurrentUser] = useState<UserData | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [user, setUser] = useState<User | null>(null);

  const areModelButtonsDisabled = !canvasHasImage;
  const isSettingsDisabled = canvasHasImage;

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
      setMessages(prev => [
        ...prev,
        {
          text: "You select to edit next image",
          sender: 'bot',
          images: [{ url: selectedChatImage.url }]
        }
      ]);
    }
  }, [selectedChatImage]);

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
      // setError('Please enter a prompt')
      return
    }

    try {
      setIsGenerating(true)
      setGalleryImagesLoading(true);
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
        } catch (error) {
          console.error('Retouch error:', error)
          await sendBotMessage('Sorry, I encountered an error while retouching the image. Please try again.')
          throw error
        }
        return
      }

      // If not in retouch mode, proceed with normal image generation
      // await sendBotMessage('Here we go! Working on those images as we speak.')
      await sendBotMessage(`Hey, your image with ${selectedAspectRatio} ratio, ${selectedQuality} quality, are generating now...`)
      const agencyUser= getAgencyUser()

      const response = await generateImage({
        prompt: currentPrompt,
        go_fast: selectedQuality === 'super',
        megapixels: '1',
        num_outputs: imageCount,
        aspect_ratio: selectedAspectRatio,
        output_format: 'png',
        output_quality: selectedQuality === 'ultra' ? 100 : 30,
        num_inference_steps: selectedQuality === 'ultra' ? 4 : 4,
        agency_user_id:agencyUser?.agencyUserId?.id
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
          output_quality: item.output_quality,
          title: 'Generated Image',
          category: 'AI Generated'
        }))

        setGalleryImages(images || []);

        // Send message with generated images
        await sendBotMessage(
          `Please check the ${response?.count || '0'} images on canvas and select for editing one`,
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
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate images'
      // setError(errorMessage)

      await sendBotMessage(
        errorMessage === 'Image generation quota exceeded'
          ? 'You have reached your image generation quota limit. Please try again later.'
          : 'I apologize, but I encountered an error generating your images. Please try again.'
      )
    } finally {
      setIsGenerating(false);
      setGalleryImagesLoading(false);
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
      setGalleryImagesLoading(true);
      await sendBotMessage(`Hey, your image with ${aspectRatio} ratio, ${quality} quality, are generating now...`)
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
        agency_user_id:agencyUser?.agencyUserId?.id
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
          output_quality: quality === 'ultra' ? 100 : 30,
          title: 'Generated Image',
          category: 'AI Generated'
        }))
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
            }))
          }
        )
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
      setGalleryImagesLoading(false);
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
    return true;
  }

  if (isRetouchMode && canvasHasImage) {
        return false;
      }

  if (!isRetouchMode && canvasHasImage) {
    return true;
  }    

  if (activeOption === 'ai-brush') {
    return true;
  }

  return false;
};

  return (
    <div className='flex'>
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
                    // Bot message - Left side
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
                  ) : (
                    // User message - Right side
                    <div className='flex items-start justify-end gap-3'>
                      <div className='flex items-center gap-2'>
                        <p className='rounded-lg bg-gray-800 px-4 py-2 text-base leading-7 text-white'>
                          {message.text}
                        </p>
                        {/* {mounted && (
                          <div className='flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF0EB] text-sm font-medium text-[#FE6434]'>
                            {user?.email &&
                              user.email[0].toUpperCase() +
                              (
                                user.email.split('@')[0][1] || ''
                              ).toUpperCase()}
                          </div>
                        )} */}
                      </div>
                    </div>
                  )}

                  {/* {message.images && (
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
                          </div>
                        )
                      })}
                    </div>
                  )} */}
                  {selectedChatImage &&
                    message.sender === 'bot' &&
                    message.text === 'You select to edit next image' && (
                      <div className='mt-4'>
                        <div className='w-[240px]'>
                          <div className='bg-[#FBFBFB0 group relative ml-[50px] aspect-square overflow-hidden rounded-[16px]'>
                            <Image
                              src={selectedChatImage.url}
                              alt='Selected image'
                              width={260}
                              height={260}
                              className='h-[260px] w-[260px] object-cover'
                              priority
                            />
                            {imageLoadingStates[selectedChatImage.url] && (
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
            <div className='relative flex items-end'>
              <div className='flex flex-1 flex-col rounded-xl border border-gray-500 bg-gray-800 p-4'>
                <input
                  type='text'
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  disabled={isInputDisabled()}
                  placeholder='Ask Walter...'
                  className='h-[48px] min-w-[80px] flex-1 bg-gray-800 text-base text-white placeholder-gray-400 focus:outline-none'
                />
                <div className='mt-3 flex items-center justify-between gap-4'>
                  <div className='relative flex items-center gap-4'>
                  <div className={`${isSettingsOpen ? 'bg-[#5c6167] rounded-full' : ''}`}>
                      <Image
                        src='/images/settings-icon.svg'
                        alt='Settings'
                        width={24}
                        height={24}
                        className={`cursor-pointer text-white ${isSettingsDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => {
                          if (isSettingsDisabled) return;
                          closeAllOverlays();
                          setIsSettingsOpen(!isSettingsOpen)
                          setIsResizeOpen(false)
                          setIsActiveBrush(false)
                          setIsRebaseActive(false)
                          setIsTextEditorOpen(false)
                        }}
                      />
                    </div>

                    <div
                      className={`rounded-full ${isResizeOpen ? 'bg-[#5c6167] rounded-full' : ' '}`}
                    >
                      <Image
                        src='/images/crop.svg'
                        alt='Crop'
                        width={24}
                        height={24}
                        className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
                        onClick={() => {
                          if (areModelButtonsDisabled) return
                          closeAllOverlays()
                          setIsResizeOpen(!isResizeOpen)
                          setIsSettingsOpen(false)
                          setIsRebaseActive(false)
                          setIsActiveBrush(false)
                          setIsTextEditorOpen(false)
                        }}
                      />
                    </div>
                   
                    <div className={`${isRebaseActive ? 'bg-[#5c6167] rounded-full' : ''}`}>
                      <Image
                        src='/images/rebase.svg'
                        alt='Rebase'
                        width={24}
                        height={24}
                        className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
                        onClick={() => {
                          if (areModelButtonsDisabled) return
                          closeAllOverlays()
                          setIsSettingsOpen(false)
                          setIsResizeOpen(false)
                          setIsTextEditorOpen(false)
                          setIsActiveBrush(false)
                          setIsRebaseActive(!isRebaseActive)
                          handleAIReplaceClick()
                        }}
                      />
                    </div>

                     <div className={`${isActiveBrush ? 'bg-[#5c6167] rounded-full' : ''}`}>
                    <Image
                      src='/images/ai-brush.svg'
                      alt='AI-Brush'
                      width={24}
                      height={24}
                      className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
                      onClick={() => {
                        if (areModelButtonsDisabled) return
                        closeAllOverlays()
                        setIsActiveBrush(!isActiveBrush)
                        setIsSettingsOpen(false)
                        setIsResizeOpen(false)
                        setIsRebaseActive(false)
                        setIsTextEditorOpen(false)
                        handleAIBrushClick()
                      }}
                    />
                    </div>
                     <div className={` ${isTextEditorOpen ? 'bg-[#5c6167] rounded-full' : ''}`}>
                      <Image
                        src='/images/edit-text.svg'
                        alt='Edit Text'
                        width={24}
                        height={24}
                        className={`cursor-pointer text-white ${areModelButtonsDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => {
                          if (areModelButtonsDisabled) return;
                          closeAllOverlays()
                          setIsTextEditorOpen(!isTextEditorOpen)
                          setIsSettingsOpen(false)
                          setIsActiveBrush(false)
                          setIsRebaseActive(false)
                          setIsResizeOpen(false)
                          onClickAddText()
                        }}
                      />
                    </div>
                  </div>
                  <button
                    onClick={handleGenerateImage}
                    // disabled={isGenerating}
                    disabled={isInputDisabled() || isGenerating}
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                      isInputDisabled()
                        ? 'cursor-not-allowed bg-gray-400'
                        : 'bg-[#FE6434] hover:bg-[#e55a2f]'
                    } disabled:opacity-50`}
                  >
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 20 20'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M9.96784 1.87581C9.97849 1.87527 9.98921 1.875 10 1.875C10.16 1.875 10.3199 1.93602 10.4419 2.05806L12.9419 4.55806C13.186 4.80214 13.186 5.19786 12.9419 5.44194C12.6979 5.68602 12.3021 5.68602 12.0581 5.44194L10.625 4.00888V17.5C10.625 17.8452 10.3452 18.125 10 18.125C9.65482 18.125 9.375 17.8452 9.375 17.5V4.00888L7.94194 5.44194C7.69786 5.68602 7.30214 5.68602 7.05806 5.44194C6.81398 5.19786 6.81398 4.80214 7.05806 4.55806L9.55806 2.05806C9.61798 1.99814 9.68704 1.95292 9.76076 1.92242C9.82507 1.89576 9.8948 1.87952 9.96784 1.87581Z'
                        fill='white'
                      />
                    </svg>
                  </button>
                </div>
              </div>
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
