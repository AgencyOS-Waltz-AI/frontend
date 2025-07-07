'use client'
// import { useEffect, useRef, useState } from 'react'
import { Suspense } from 'react'
// import { useRouter } from 'next/navigation'
// import Image from 'next/image'
// import ImageModal from '../components/ImageModal'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import { RoleName } from '@prisma/client'
// import { User } from '@prisma/client'
// import ImageGenerationChat from '../components/ImageGenerationChat'
import ChatGeneration from '../components/ChatGeneration'
// import ImageEditorWrapper from '../image-editor/page'
import { useImageAssets } from '@/hooks/business-logic-hooks/useImageAssets'
import { useSettingsActions } from '@/context/settings-context/actions'
import {
  SettingsProvider,
  useSettings
} from '@/context/settings-context/SettingsContext'
// import { useImageAssets } from '@/hooks/business-logic-hooks/useImageAssets'
import { useToast } from '@/hooks/use-toast'
import * as fabric from 'fabric'
// import { Loader } from 'lucide-react'
// import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import {
  // Figtree,
  Inter,
  Lato,
  Montserrat,
  Open_Sans,
  Playfair_Display,
  Poppins,
  Raleway,
  Roboto
} from 'next/font/google'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import CancelImageModal from '../components/CancelImageModal'
// import ImageGenerationChat from '../components/ImageGenerationChat'
import SaveImageModal from '../components/SaveImageModal'
import axios from 'axios'
import { User } from '../lib/types'
import ImageModal from '../components/ImageModal'
import { useCredits } from '@/context/credits-context/Credits-context'
import { MainLoader } from '@/components/ui/loading_'
// import {
//   Tooltip,
//   TooltipArrow,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger
// } from '@/components/ui/tooltip'
// import Link from 'next/link'
import { useIsMobile } from '@/hooks/use-mobile'
import { CREDIT_COSTS, Feature } from '../lib/constants'

const inter = Inter({ subsets: ['latin'] })
const roboto = Roboto({ weight: ['400', '700'], subsets: ['latin'] })
const lato = Lato({ weight: ['400', '700'], subsets: ['latin'] })
const openSans = Open_Sans({ subsets: ['latin'] })
const poppins = Poppins({ weight: ['400', '500', '600'], subsets: ['latin'] })
const montserrat = Montserrat({ subsets: ['latin'] })
const playfairDisplay = Playfair_Display({ subsets: ['latin'] })
const raleway = Raleway({ subsets: ['latin'] })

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

interface TextObjectData {
  text: string
  [key: string]: string | number | boolean | object
}

interface CustomIText extends fabric.IText {
  listStyle?: 'bullet' | 'number'
  isUppercase?: boolean
}

interface CanvasState {
  objects: TextObjectData[]
  backgroundImage?: fabric.Image
}

interface ImageDimensions {
  original: { width: number; height: number }
  scaled: { width: number; height: number }
  scale: number
}

interface AspectRatio {
  id: string
  label: string
  value: string
  w: number
  h: number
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

function GenerateImageComponent() {
  const searchParams = useSearchParams()
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hi, I'm Walter! I'm here to help you create your cool images. Just let me know what kind of image you'd like to create, and I'll get started for you!",
      sender: 'bot'
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const { creditsSummary, fetchCreditsSummary } = useCredits();
  // const router = useRouter()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [prompt, setPrompt] = useState('')
  const [selectedAspectRatio, setSelectedAspectRatio] = useState('1:1')
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  // const [isSettingsOpen, setIsSettingsOpen] = useState(true)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [error, setError] = useState<string | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [mounted, setMounted] = useState(false)
  //   const [messages, setMessages] = useState<Message[]>([
  //     {
  //       text: "Hi, I'm Walter! I'm here to help you create your cool images. Just let me know what kind of image you'd like to create, and I'll get started for you!",
  //       sender: 'bot'
  //     }
  //   ])
  const {
    assetFolders,
    isAssetFilesLoading,
    createAssetFolder,
    getPresignedUrl,
    createAssetFile,
    replaceTextInImage,
    removeObjectFromImage
    // preGeneratedImages, isPreGeneratedLoading, fetchPreGeneratedImages
  } = useImageAssets({
    shouldFetchFolders: true,
    disableOldFolderLogic: true
  })
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [imageLoadingStates, setImageLoadingStates] = useState<LoadingState>({})
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [latestImageMessageIndex, setLatestImageMessageIndex] =
    useState<number>(-1)
  const [currentUser, setCurrentUser] = useState<UserData | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [user, setUser] = useState<User | null>(null)
  const [selectedChatImage, setSelectedChatImage] = useState<ImageItem | null>(
    null
  )
  const [hasTextModifications, setHasTextModifications] = useState(false)

  // const [selectedChatImage, setSelectedChatImage] = useState<ImageItem | null>(null);

  const aspectRatios: AspectRatio[] = [
    { id: '1:1', label: '1:1', value: 'square', w: 25, h: 25 },
    { id: '9:16', label: '9:16', value: 'portrait', w: 25, h: 45 },
    { id: '4:3', label: '4:3', value: 'standard', w: 44, h: 34 },
    { id: '3:2', label: '3:2', value: 'classic', w: 45, h: 30 },
    { id: '16:9', label: '16:9', value: 'widescreen', w: 25, h: 45 },
    { id: '3:4', label: '3:4', value: 'portrait2', w: 45, h: 34 },
    { id: '2:3', label: '2:3', value: 'portrait3', w: 45, h: 30 }
  ]

  // const qualities: ImageQuality[] = [
  //   { id: 'super', label: 'Super', credits: '1 credit per image' },
  //   { id: 'ultra', label: 'Ultra', credits: '3 credit per image' }
  // ]

  // Editor states

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSaveImageModalOpen, setIsSaveImageModalOpen] = useState(false)
  const [activeOption, setActiveOption] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null)
  const [undoStack, setUndoStack] = useState<string[]>([])
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [redoStack, setRedoStack] = useState<string[]>([])
  const [backgroundImage, setBackgroundImage] = useState<fabric.Image | null>(
    null
  )
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  // let redoStackHistory: fabric.Object[] = []
  const [redoStackHistory, setRedoStackHistory] = useState<fabric.Object[]>([])
  const [maskRedoStackHistory, setMaskRedoStackHistory] = useState<fabric.Object[]>([])
  let isRedoing = false
  const [isCropMode, setIsCropMode] = useState(false)
  const [activeObject, setActiveObject] = useState<CustomIText | null>(null)
  const [textColor, setTextColor] = useState('#101919')
  const [maskCanvas, setMaskCanvas] = useState<fabric.Canvas | null>(null)
  const [brushSize, setBrushSize] = useState(20)
  const [isAIBrushMode, setIsAIBrushMode] = useState(false)
  const [isAIReplaceMode, setIsAIReplaceMode] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [replaceText, setReplaceText] = useState('')
  const [originalImageUrl, setOriginalImageUrl] = useState<string>('')
  const [modifiedImage, setModifiedImage] = useState<string | null>(null)
  // const [isGenerating, setIsGenerating] = useState(false)
  const [isCanvasLoading, setIsCanvasLoading] = useState(false)
  const maskCanvasRef = useRef<HTMLCanvasElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isSaving, setIsSaving] = useState(false)
  const [isCancel, setIsCancel] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isCropDimensions, setIsCropDimensions] = useState({})
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile && isEditOpen) {
      setIsEditOpenMobile(true)
    } else {
      setIsEditOpenMobile(false)
    }
  }, [isMobile, isEditOpen])
  // const router = useRouter()
  // const searchParams = useSearchParams()
  const { toast } = useToast()
  const imageUrl = searchParams.get('imageUrl')
  const [imageDimensions, setImageDimensions] =
    useState<ImageDimensions | null>(null)
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false)
  const [isCancelImageModalOpen, setIsCancelImageModalOpen] = useState(false)
  const [imageName, setImageName] = useState('')
  const [imageAltText, setImageAltText] = useState('')
  const [isEditOpenMobile, setIsEditOpenMobile] = useState(false)
  const [isEditHandleSelected, setIsEditHandleSelected] = useState(false)
  // const [selectedAspectRatio, setSelectedAspectRatio] = useState('1:1')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [resizeDimensions, setResizeDimensions] = useState({
    width: 1000,
    height: 1000
  })
  const [deleteIcon, setDeleteIcon] = useState<HTMLImageElement | null>(null)
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null)
  const [isRetouchMode, setIsRetouchMode] = useState(false)
  const [canvasHasImage, setCanvasHasImage] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isEraseSelected, setIsEraseSelected] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isReplaceSelected, setIsReplaceSelected] = useState(false)
  const [isCropSelected, setIsCropSelected] = useState(false)
  const [isManageHistory, setIsManageHistory] = useState<{
    undo: Array<{
      imageSrc: string | undefined;
      type: string;
      objects: fabric.Object[];
      maskCanvasObject: fabric.Object[];
    }>;
      // redo: fabric.Object[];
      redo: Array<{
        imageSrc: string | undefined;
        type: string;
        objects: fabric.Object[];
        maskCanvasObject: fabric.Object[];
      }>
  }>({ undo: [], redo: [] });



  const [value, setValue] = useState<number>(467)

  useLayoutEffect(() => {
    // defines what to do on each resize
    const handleResize = () => {
      setValue(window.innerWidth < 786 ? 343 : 467)
    }

    // run once immediately so we’re in sync before any paints
    handleResize()

    // subscribe to every resize event
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Initialize DELETE_ICON in useEffect
  useEffect(() => {
    const icon = document.createElement('img')
    // Set any properties for the icon here
    setDeleteIcon(icon)
  }, [])

  // const sidebarOptions = [
  //   {
  //     id: 'crop',
  //     label: 'Resize',
  //     icon: '/images/CropImage.svg'
  //   },
  //   {
  //     //   id: 'ai-brush',
  //     id: 'ai-replace',
  //     label: 'Retouch ',
  //     icon: '/images/AIReplaceText.svg'
  //   },
  //   {
  //     //   id: 'ai-replace',
  //     id: 'ai-brush',
  //     label: 'Erase',
  //     icon: '/images/AIBrush.svg'
  //   },
  //   {
  //     id: 'add-text',
  //     label: 'Add Text',
  //     icon: '/images/AddText.svg'
  //   },
  //   {
  //     id: 'settings',
  //     label: 'Settings',
  //     icon: '/images/Settings.svg'
  //   }
  // ]

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  // const {
  //   assetFolders,
  //   isAssetFilesLoading,
  //   createAssetFolder,
  //   getPresignedUrl,
  //   createAssetFile,
  //   // replaceTextInImage,
  //   removeObjectFromImage,
  //   preGeneratedImages, isPreGeneratedLoading, fetchPreGeneratedImages
  // } = useImageAssets({
  //   shouldFetchFolders: true
  // })

  const calculateAspectRatioFit = (
    srcWidth: number,
    srcHeight: number,
    maxWidth: number,
    maxHeight: number
  ) => {
    const ratio = Math.min(maxWidth / srcWidth, maxHeight / srcHeight)
    return {
      width: srcWidth * ratio,
      height: srcHeight * ratio,
      scale: ratio
    }
  }

  const closeAllOverlays = () => {
    // setIsCropMode(false);
    setIsAIBrushMode(false)
    setIsAIReplaceMode(false)
    // setIsSaveImageModalOpen(false);
    // setIsCancelImageModalOpen(false);
    // If you have any canvas modes active, reset them
  //   if (canvas) {
  //     canvas.isDrawingMode = false
  //   }
  //   if (maskCanvas) {
  //     maskCanvas.dispose()
  //   }
  //   setMaskCanvas(null)
  }

  // When setting activeObject, use type assertion
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [activeListStyle, setActiveListStyle] = useState('bullet') // Or 'number' by default

  const setListStyle = (style: 'bullet' | 'number') => {
    if (!canvas) return
    const activeObj = canvas?.getActiveObject() as CustomIText
    if (!activeObj || !activeObj.isType('i-text')) return

    const isActive = activeObj.listStyle === style

    if (isActive) {
      // Toggle off
      const lines = activeObj.text.split('\n')
      const cleanedLines = lines.map(line => line.replace(/^\d+\.\s|•\s/, ''))
      activeObj.set({ text: cleanedLines.join('\n'), listStyle: undefined })
      setActiveListStyle('')
    } else {
      // Apply style
      const lines = activeObj.text.split('\n')
      if (style === 'bullet') {
        const bulletLines = lines.map(
          line => `• ${line.replace(/^\d+\.\s|•\s/, '')}`
        )
        activeObj.set({ text: bulletLines.join('\n'), listStyle: 'bullet' })
      } else {
        const numberedLines = lines.map(
          (line, i) => `${i + 1}. ${line.replace(/^\d+\.\s|•\s/, '')}`
        )
        activeObj.set({ text: numberedLines.join('\n'), listStyle: 'number' })
      }
      setActiveListStyle(style)
    }

    canvas.renderAll()
  }

  const renderDeleteIcon = (
    ctx: CanvasRenderingContext2D,
    left: number,
    top: number
  ): void => {
    if (!deleteIcon) return
    const DELETE_ICON = document.createElement('img')
    DELETE_ICON.src =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'%3E%3C/circle%3E%3Cline x1='15' y1='9' x2='9' y2='15'%3E%3C/line%3E%3Cline x1='9' y1='9' x2='15' y2='15'%3E%3C/line%3E%3C/svg%3E"

    const size = 16
    ctx.save()
    ctx.translate(left, top)
    ctx.shadowColor = 'rgba(0,0,0,0.3)'
    ctx.shadowBlur = 4
    ctx.shadowOffsetX = 1
    ctx.shadowOffsetY = 1
    ctx.beginPath()
    ctx.fillStyle = '#F44336'
    ctx.arc(0, 0, size / 2, 0, 2 * Math.PI)
    ctx.fill()
    ctx.drawImage(DELETE_ICON, -size / 2, -size / 2, size, size)

    ctx.restore()
  }

  const addDeleteControl = (textObject: fabric.IText): fabric.IText => {
    const typedTextObject = textObject as CustomIText

    typedTextObject.controls = typedTextObject.controls || {}
    typedTextObject.controls.deleteControl = new fabric.Control({
      x: 0.5,
      y: -0.5,
      offsetY: -16,
      offsetX: 16,
      cursorStyle: 'pointer',
      mouseUpHandler: function (eventData, transform) {
        const canvas = transform.target.canvas
        saveCanvasStateForUndo()
        canvas?.remove(transform.target)
        canvas?.requestRenderAll()
        setIsModalOpen(false)
        saveCanvasState()
        return true
      },
      render: renderDeleteIcon
    })

    return typedTextObject as unknown as fabric.IText
  }

  const createTextWithDeleteControl = (
    options: fabric.TOptions<fabric.IText>
  ): fabric.IText => {
    const text = new fabric.IText('Your Text', options)
    return addDeleteControl(text)
  }

  useEffect(() => {
    if (!canvasRef.current) return
    // Use selectedImageUrl if available, otherwise fall back to imageUrl
    const currentImageUrl = selectedImageUrl || imageUrl
    if (!currentImageUrl) return

    const initCanvas = async () => {
      try {
        if (canvas) {
          canvas.dispose()
          setCanvas(null)
        }

        // Get original image dimensions first
        const dimensions = await getImageDimensions(currentImageUrl) // Use currentImageUrl here

        // Calculate height while maintaining aspect ratio with fixed width of 467
        // const fixedWidth = 467
        const fixedWidth = value
        const aspectRatio = dimensions.height / dimensions.width
        const calculatedHeight = Math.round(fixedWidth * aspectRatio)

        // Set canvas dimensions
        canvasRef.current!.width = fixedWidth
        canvasRef.current!.height = calculatedHeight
        canvasRef.current!.style.width = `${fixedWidth}px`
        canvasRef.current!.style.height = `${calculatedHeight}px`

        const newCanvas = new fabric.Canvas(canvasRef.current!, {
          width: fixedWidth,
          height: calculatedHeight,
          backgroundColor: 'transparent',
          selection: false
        })

        // Force dimensions after initialization
        newCanvas.setDimensions(
          {
            width: fixedWidth,
            height: calculatedHeight
          },
          {
            cssOnly: false
          }
        )

        return new Promise((resolve, reject) => {
          const img = document.createElement('img')
          img.crossOrigin = 'anonymous'
          img.src = currentImageUrl // Use currentImageUrl here

          img.onload = () => {
            // Calculate scale to fit width while maintaining aspect ratio
            const scale = fixedWidth / dimensions.width

            // Image will be scaled proportionally
            const scaledWidth = dimensions.width * scale
            const scaledHeight = dimensions.height * scale
            const left = 0 // Image will take full width
            const top = 0 // Image will take full height

            const fabricImage = new fabric.Image(img, {
              scaleX: scale,
              scaleY: scale,
              left: left,
              top: top,
              selectable: false,
              evented: false
            })
            setIsCropDimensions({
            imageInitDimensions:{width: fixedWidth,
            height: calculatedHeight,
            backgroundColor: 'transparent',
            selection: false},
            imageDimensions:{
              scaleX: scale,
                scaleY: scale,
                left: left,
                top: top,
                selectable: false,
                evented: false
          }
          
            })
            newCanvas.set('backgroundImage', fabricImage)
            newCanvas.on('object:added', () => {
              if (!isRedoing) {
                setRedoStackHistory([])
                setMaskRedoStackHistory([])
                // redoStackHistory = []
              }
              isRedoing = false
            })
            newCanvas.renderAll()
            setCanvas(newCanvas)
            setBackgroundImage(fabricImage)
            setOriginalImageUrl(currentImageUrl) // Use currentImageUrl here
            setImageDimensions({
              original: dimensions,
              scaled: { width: scaledWidth, height: scaledHeight },
              scale
            })

            // Force canvas element styles
            newCanvas.lowerCanvasEl.style.width = `${fixedWidth}px`
            newCanvas.lowerCanvasEl.style.height = `${calculatedHeight}px`
            newCanvas.upperCanvasEl.style.width = `${fixedWidth}px`
            newCanvas.upperCanvasEl.style.height = `${calculatedHeight}px`

            newCanvas.setZoom(1)
            newCanvas.calcOffset()

            saveCanvasState()
            setIsCanvasLoading(false)
            setCanvasHasImage(true)
            resolve(true)
          }

          img.onerror = error => {
            console.error('Error loading image:', error)
            setIsCanvasLoading(false)
            reject(error)
          }
        })
      } catch (error) {
        console.error('Error initializing canvas:', error)
        setIsCanvasLoading(false)
        throw error
      }
    }

    setIsCanvasLoading(true)
    initCanvas()

    return () => {
      if (canvas) {
        canvas.dispose()
        setCanvas(null)
      }
    }
  }, [imageUrl, selectedImageUrl, value, selectedChatImage])

  const setupMaskCanvas = () => {
    if (
      !maskCanvasRef.current ||
      !canvas ||
      !backgroundImage ||
      !imageDimensions
    )
      return
      const maskCanvasObject = maskCanvas?.getObjects().map(obj => obj)
    if (maskCanvas) {
      maskCanvas.dispose()
      setMaskCanvas(null)
    }

    // Get current background image for exact dimensions
    const currentBg = canvas.backgroundImage as fabric.Image
    const currentImgElement = currentBg.getElement() as HTMLImageElement

    // Use exact natural dimensions from the current image
    const originalWidth = currentImgElement.naturalWidth
    const originalHeight = currentImgElement.naturalHeight


    const displayWidth = canvas.width!
    const displayHeight = canvas.height!

    // Force canvas element size to match exact original image dimensions
    maskCanvasRef.current.width = originalWidth
    maskCanvasRef.current.height = originalHeight
    maskCanvasRef.current.style.width = `${displayWidth}px`
    maskCanvasRef.current.style.height = `${displayHeight}px`

    // Create mask canvas with exact original image dimensions
    const newMaskCanvas = new fabric.Canvas(maskCanvasRef.current, {
      width: originalWidth,
      height: originalHeight,
      isDrawingMode: true,
      backgroundColor: 'black'
    })

    // Set display dimensions
    newMaskCanvas.setDimensions(
      {
        width: `${displayWidth}px`,
        height: `${displayHeight}px`
      },
      {
        cssOnly: true
      }
    )

    // Calculate exact scale for brush size
    const exactScale = originalWidth / displayWidth
    const scaledBrushSize = brushSize * exactScale

    // Enhanced brush setup with optimized settings
    const maskBrush = new fabric.PencilBrush(newMaskCanvas)
    maskBrush.color = 'white'
    maskBrush.width = scaledBrushSize
    // Add these new properties to improve stroke quality
    maskBrush.decimate = 2 // Reduce point decimation for larger brushes
    maskBrush.strokeLineCap = 'round'
    maskBrush.strokeLineJoin = 'round'
    newMaskCanvas.freeDrawingBrush = maskBrush

    // Setup main canvas brush with matching settings
    canvas.isDrawingMode = true
    const mainBrush = new fabric.PencilBrush(canvas)
    mainBrush.color = '#D1050F80'
    mainBrush.width = brushSize
    mainBrush.decimate = 2
    mainBrush.strokeLineCap = 'round'
    mainBrush.strokeLineJoin = 'round'
    canvas.freeDrawingBrush = mainBrush

    // Optimize path creation with enhanced point handling
    canvas.on('path:created', e => {
      const path = e.path as fabric.Path
      if (path && newMaskCanvas) {
        // Use exact scaling based on current dimensions
        const pathPoints = path.path.map(cmd => {
          return cmd.map((val, idx) => {
            if (idx === 0) return val
            return typeof val === 'number' ? val * exactScale : val
          })
        })

        // Add interpolation points for large brush sizes
        if (brushSize > 25) {
          pathPoints.forEach((cmd, i) => {
            if (i > 0 && cmd[0] === 'L') {
              const prevCmd = pathPoints[i - 1]
              const x1 = prevCmd[1] as number
              const y1 = prevCmd[2] as number
              const x2 = cmd[1] as number
              const y2 = cmd[2] as number

              // Add intermediate points for smoother curves
              const midX = (x1 + x2) / 2
              const midY = (y1 + y2) / 2
              pathPoints.splice(i, 0, ['L', midX, midY])
            }
          })
        }

        const pathString = pathPoints.map(cmd => cmd.join(' ')).join(' ')

        const maskPath = new fabric.Path(pathString, {
          stroke: 'white',
          strokeWidth: path.strokeWidth * exactScale,
          fill: undefined,
          left: path.left! * exactScale,
          top: path.top! * exactScale,
          scaleX: 1,
          scaleY: 1,
          selectable: false,
          evented: false,
          strokeLineCap: 'round',
          strokeLineJoin: 'round'
        })

        newMaskCanvas.add(maskPath)
        newMaskCanvas.renderAll()
      }
    })
    if(maskCanvasObject?.length)
      {
      
        maskCanvasObject?.forEach((objData: fabric.Object) => {
          newMaskCanvas?.add(objData)
      })
    }
    setMaskCanvas(newMaskCanvas)
    newMaskCanvas.renderAll()
  }

  const setupMainCanvas = () => {
    if (!canvas) return
    canvas.isDrawingMode = true
    const mainBrush = new fabric.PencilBrush(canvas)
    mainBrush.color = '#D1050F80' // Semi-transparent red
    mainBrush.width = brushSize
    canvas.freeDrawingBrush = mainBrush
  }

  const saveCanvasState = () => {
    if (!canvas) return
    const objects = canvas?.getObjects()
    const state: CanvasState = {
      objects: objects.map(obj => obj.toJSON()),
      backgroundImage: canvas.backgroundImage as fabric.Image
    }
    setUndoStack(prev => [...prev, JSON.stringify(state)])
    setRedoStack([])
  }

  const saveCanvasStateForUndo = () => {
    if (!canvas) return

    try {
      const currentState = {
        objects: canvas?.getObjects().map(obj => obj.toJSON()),
        backgroundImage: {
          src:
            (canvas.backgroundImage as fabric.Image)?.getSrc() ||
            originalImageUrl,
          scaleX: (canvas.backgroundImage as fabric.Image)?.scaleX || 1,
          scaleY: (canvas.backgroundImage as fabric.Image)?.scaleY || 1,
          left: (canvas.backgroundImage as fabric.Image)?.left || 0,
          top: (canvas.backgroundImage as fabric.Image)?.top || 0,
          ...canvas.backgroundImage?.toObject()
        },
        modifiedImage: modifiedImage // Store the current modifiedImage state
      }

      setUndoStack(prev => [...prev, JSON.stringify(currentState)])
      setRedoStack([]) // Clear redo stack when new action is performed
    } catch (error) {
      console.error('Error saving canvas state:', error)
    }
  }

  const cleanupPreviousOption = () => {
    // Clear AI brush mode
    if (isAIBrushMode) {
      setIsAIBrushMode(false)
      if (canvas) {
        canvas.isDrawingMode = false
        canvas.renderAll()
      }
    }

    // Clear AI replace mode
    if (isAIReplaceMode) {
      setIsAIReplaceMode(false)
    }

    // Clear crop mode
    if (isCropMode) {
      setIsCropMode(false)
    }

    // Reset canvas cursor
    if (canvas) {
      canvas.defaultCursor = 'default'
      canvas.hoverCursor = 'move'
      canvas.renderAll()
    }

    if (
      canvas &&
      canvas.getActiveObject() &&
      canvas.getActiveObject()?.type === 'i-text'
    ) {
      canvas.discardActiveObject()
      canvas.renderAll()
    }
  }

  const { settingsState } = useSettings()
  const { fetchUserUsage } = useSettingsActions()
  const { data: usageData } = settingsState.userUsage

  useEffect(() => {
    fetchUserUsage()
  }, [])

  const imageGenerationQuota = usageData?.quotas?.imageGeneration
  const imageEditingQuota = usageData?.quotas?.imageEditing

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const isImageGenerationLimitReached =
    imageGenerationQuota && imageGenerationQuota.remaining <= 0
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const isImageEditingLimitReached =
    imageEditingQuota && imageEditingQuota.remaining <= 0

  // Check if AI features should be disabled based on credits
  const isAIDisabled = !creditsSummary || creditsSummary.remaining === 0

  useEffect(() => {
    fetchUserUsage()
  }, [toast, isGenerating])

  useEffect(() => {
    if (!canvas) return

    canvas.on('selection:created', () => {
      const obj = canvas.getActiveObject()
      if (obj && obj.type === 'i-text') {
        addDeleteControl(obj as fabric.IText)
        setActiveObject(obj.isType('i-text') ? (obj as CustomIText) : null)
        canvas.requestRenderAll()
      }
    })

    canvas.on('selection:updated', () => {
      const obj = canvas.getActiveObject()
      if (obj && obj.type === 'i-text') {
        addDeleteControl(obj as fabric.IText)
        setActiveObject(obj.isType('i-text') ? (obj as CustomIText) : null)
        canvas.requestRenderAll()
      }
    })
    canvas.on('object:added', () => {
      // if we're not in a redo operation, clear the redo history
      if (!isRedoing) {
        setRedoStackHistory([])
        setMaskRedoStackHistory([])
      }
      // reset the flag every time an object is added
      isRedoing = false
      if(isManageHistory?.redo?.length){
        setIsManageHistory({
          undo: [],
          redo: []
        });
      }
      
    })
    canvas.on('selection:cleared', () => setActiveObject(null))

    return () => {
      canvas.off('selection:created')
      canvas.off('selection:updated')
      canvas.off('selection:cleared')
    }
  }, [canvas])


  const handleUndoHistory = () => {
    if (!canvas ) return
    if(isManageHistory?.undo?.length){
      const undoState = isManageHistory.undo.pop();
      /* eslint-disable  @typescript-eslint/no-explicit-any */
      const currentState = {
        imageSrc: checkUrlType((canvas.backgroundImage as any)?._element?.src || '') || undefined,
        type: checkStringType((canvas.backgroundImage as any)?._element?.src || '') || undefined,
        objects: canvas.getObjects().map(obj => obj),
        maskCanvasObject:maskCanvas?.getObjects().map(obj => obj),
        canvasState: {
          width: canvas.width,
          height: canvas.height,
          viewportTransform: [...(canvas.viewportTransform || [1, 0, 0, 1, 0, 0])],
          imageObject: {
            scaleX: (canvas.backgroundImage as fabric.Image).scaleX,
            scaleY: (canvas.backgroundImage as fabric.Image).scaleY,
            left: (canvas.backgroundImage as fabric.Image).left,
            top: (canvas.backgroundImage as fabric.Image).top,
            selectable: false,
            evented: false
          }
        }
      };
      // Update history state
      
      setIsManageHistory({
          undo: isManageHistory.undo.slice(0, -1), // Remove last item from undo
          // @ts-expect-error external-lib-types: incorrect overload signature
          redo: [currentState]
      });

      // Restore the background image from the previous state
      if (undoState?.imageSrc) {
        const img = document.createElement('img')
        img.crossOrigin = 'anonymous';
        img.src = undoState.imageSrc;

        
        
        img.onload = () => {
         let  fabribImageObject = {
            scaleX: (canvas.backgroundImage as fabric.Image).scaleX,
            scaleY: (canvas.backgroundImage as fabric.Image).scaleY,
            left: (canvas.backgroundImage as fabric.Image).left,
            top: (canvas.backgroundImage as fabric.Image).top,
            selectable: false,
            evented: false
          }
          if(isCropSelected){
            // @ts-expect-error external-lib-types: incorrect overload signature
            fabribImageObject = undoState?.canvasState?.imageObject || {};
            // @ts-expect-error external-lib-types: incorrect overload signature
            if (undoState?.canvasState) {
              canvas.setDimensions({
                // @ts-expect-error external-lib-types: incorrect overload signature
                width: undoState?.canvasState?.width,
                // @ts-expect-error external-lib-types: incorrect overload signature
                height: undoState?.canvasState?.height
              });
              // @ts-expect-error external-lib-types: incorrect overload signature
              if (undoState?.canvasState?.viewportTransform) {
                // @ts-expect-error external-lib-types: incorrect overload signature
                canvas.setViewportTransform(undoState?.canvasState?.viewportTransform);
              }
            } 
            
          }
          const fabricImage = new fabric.Image(img, {
            ...fabribImageObject
            
          });
          if(canvas.toObject()?.length)
            {
              canvas.toObject().forEach((objData: fabric.Object) => {
              canvas.remove(objData)  
            });
          }
          if(maskCanvas?.toObject()?.length)
            {
              maskCanvas?.toObject()?.forEach((objData: fabric.Object) => {
              maskCanvas.remove(objData)  
            });
            maskCanvas.clear()
          }
           // Restore canvas objects if any
            if (undoState?.objects && Array.isArray(undoState?.objects) && undoState?.objects?.length) {
            undoState?.objects?.forEach(objData => {
              // fabric.util.enlivenObjects([objData], (objects) => {
              //   objects.forEach(obj => canvas.add(obj));
              // });
              canvas.add(objData)            
            });
          }
          if(undoState?.maskCanvasObject?.length)
            {
              undoState?.maskCanvasObject?.forEach(objData => {
              maskCanvas?.add(objData)  
            });
          }
          // if(isCropSelected){
          //   const dimensions = await getImageDimensions(currentImageUrl) // Use currentImageUrl here
    
          //   // Calculate height while maintaining aspect ratio with fixed width of 467
          //   // const fixedWidth = 467
          //   const fixedWidth = value
          //   const aspectRatio = dimensions.height / dimensions.width
          //   const calculatedHeight = Math.round(fixedWidth * aspectRatio)
    
          //   // Set canvas dimensions
          //   canvas.width = fixedWidth
          //   canvas.height = calculatedHeight
          //   canvas.style.width = `${fixedWidth}px`
          //   canvas.style.height = `${calculatedHeight}px`
    
          //   const newCanvas = new fabric.Canvas(canvasRef.current!, {
          //     width: fixedWidth,
          //     height: calculatedHeight,
          //     backgroundColor: 'transparent',
          //     selection: false
          //   })
    
          //   // Force dimensions after initialization
          //   newCanvas.setDimensions(
          //     {
          //       width: fixedWidth,
          //       height: calculatedHeight
          //     },
          //     {
          //       cssOnly: false
          //     }
          //   )
          // }
          canvas.set('backgroundImage', fabricImage);
          // let  fabribImageDimensions = {
          //   scaleX: (canvas.backgroundImage as fabric.Image).scaleX,
          //   scaleY: (canvas.backgroundImage as fabric.Image).scaleY,
          //   left: (canvas.backgroundImage as fabric.Image).left,
          //   top: (canvas.backgroundImage as fabric.Image).top,
          //   selectable: false,
          //   evented: false
          // }
          // if(isCropSelected){ 
          //   const newCanvas = new fabric.Canvas(canvas!, {
          //     ...isCropDimensions?.imageInitDimensions
          // })
            
            // newCanvas.setDimensions({
            //   width: isCropDimensions?.imageInitDimensions?.fixedWidth,
            //   height: isCropDimensions?.imageInitDimensions?.calculatedHeight
            // },
            // {
            //   cssOnly: false
            // })
            // if(isCropSelected){
            //   canvas.setDimensions({
            //     ...imageDimensions?.original
            //   })
            // }
            
            
            // canvas.set('dimensions',newCanvas) 
            
          // }
          setModifiedImage(undoState?.imageSrc || null)
          setBackgroundImage(fabricImage);
          canvas.renderAll();
          if(isCropSelected){
            setupMaskCanvas()
          }else{
            maskCanvas?.renderAll();

          }
        };
      }

     
    }
    else {
    
      const objs = [...canvas.getObjects()]
      const maskObjs = canvas ? [...canvas.getObjects()] : []
      const abc = objs.pop()
    if (maskObjs.length > 0 && abc?.type !== 'i-text') {
       
      const canvasStateObject = [...redoStackHistory, canvas._objects.pop()] ;
      const maskStateObjects = [...maskRedoStackHistory, maskCanvas?._objects.pop()];
      // @ts-expect-error external-lib-types: incorrect overload signature
      setMaskRedoStackHistory(maskStateObjects)
      canvas.renderAll()
      maskCanvas?.renderAll()

      // @ts-expect-error external-lib-types: incorrect overload signature
      setRedoStackHistory(canvasStateObject)  
     
      setModifiedImage(null)
      setIsCropSelected(false)
      setIsManageHistory({
        undo: [],
        redo: []
    });

    }else if(maskObjs.length > 0) {
       
      const canvasStateObject = [...redoStackHistory, canvas._objects.pop()] ;
      canvas.renderAll()

      // @ts-expect-error external-lib-types: incorrect overload signature
      setRedoStackHistory(canvasStateObject)
     
      // setModifiedImage(null)
      setIsCropSelected(false)
      setIsManageHistory({
        undo: [],
        redo: []
    });
    }
    
  }
  }

  const handleRedoHistory = () => {
      if (!canvas) return

      if (isManageHistory?.redo?.length) {
        const redoState = isManageHistory.redo.pop();
        /* eslint-disable  @typescript-eslint/no-explicit-any */
        const currentState = {
          imageSrc: checkUrlType((canvas.backgroundImage as any)?._element?.src || ''),
          type: checkStringType((canvas.backgroundImage as any)?._element?.src || ''),
          objects: canvas.getObjects().map(obj => obj),
          maskCanvasObject:maskCanvas?.getObjects().map(obj => obj),
          canvasState: {
            width: canvas.width,
            height: canvas.height,
            viewportTransform: [...(canvas.viewportTransform || [1, 0, 0, 1, 0, 0])],
            imageObject: {
              scaleX: (canvas.backgroundImage as fabric.Image).scaleX,
              scaleY: (canvas.backgroundImage as fabric.Image).scaleY,
              left: (canvas.backgroundImage as fabric.Image).left,
              top: (canvas.backgroundImage as fabric.Image).top,
              selectable: false,
              evented: false
            }
          }
        };
        
        // Update history state
        setIsManageHistory({
          // @ts-expect-error external-lib-types: incorrect overload signature
            undo: [currentState],
            redo: isManageHistory.redo.slice(0, -1) // Remove last item from redo
        });

        // Restore the background image from the redo state
        // @ts-expect-error external-lib-types: incorrect overload signature
        if (redoState.imageSrc) {
          const img = document.createElement('img')
          img.crossOrigin = 'anonymous';
          // @ts-expect-error external-lib-types: incorrect overload signature
          img.src = redoState.imageSrc;
          // @ts-expect-error external-lib-types: incorrect overload signature
          setModifiedImage(redoState.imageSrc);
           // setImageDimensions({
            //   original: { width: cropWidth, height: cropHeight },
            //   scaled: { width: scaledWidth, height: scaledHeight },
            //   scale
            // })
            // let fabricObject = isCropSelected?{
            //    ...imageDimensions.scale
            // }:{
            //   scaleX: (canvas.backgroundImage as fabric.Image).scaleX,
            //   scaleY: (canvas.backgroundImage as fabric.Image).scaleY,
            //   left: (canvas.backgroundImage as fabric.Image).left,
            //   top: (canvas.backgroundImage as fabric.Image).top,
            //   selectable: false,
            //   evented: false
            // }
            let fabricImageObject = {
              scaleX: (canvas.backgroundImage as fabric.Image).scaleX,
                scaleY: (canvas.backgroundImage as fabric.Image).scaleY,
                left: (canvas.backgroundImage as fabric.Image).left,
                top: (canvas.backgroundImage as fabric.Image).top,
                selectable: false,
                evented: false
            };
            if(isCropSelected){
              // @ts-expect-error external-lib-types: incorrect overload signature
              fabricImageObject = redoState?.canvasState?.imageObject || '';
              // @ts-expect-error external-lib-types: incorrect overload signature
              if (redoState?.canvasState) {
                canvas.setDimensions({
                  // @ts-expect-error external-lib-types: incorrect overload signature
                  width: redoState?.canvasState?.width,
                  // @ts-expect-error external-lib-types: incorrect overload signature
                  height: redoState?.canvasState?.height
                });
                // @ts-expect-error external-lib-types: incorrect overload signature
                if (redoState?.canvasState?.viewportTransform) {
                  // @ts-expect-error external-lib-types: incorrect overload signature
                  canvas.setViewportTransform(redoState?.canvasState?.viewportTransform);
                }
              } 
              
            }
          img.onload = () => {
            
            const fabricImage = new fabric.Image(img, {
              ...fabricImageObject
            });
            // @ts-expect-error external-lib-types: incorrect overload signature
            if (redoState.objects && Array.isArray(redoState.objects) && redoState.objects.length) {
              // canvas.clear();
              // canvas.set('backgroundImage', fabricImage);
              if (redoState?.objects?.length) {
                redoState?.objects?.forEach(objData => {
                  canvas.add(objData)
                });
              } else {
                // Clear all objects from canvas except background
                const objects = canvas.getObjects();
                objects?.forEach(obj => {
                  canvas.remove(obj);
                });
              }
              if (redoState?.maskCanvasObject?.length) {
                redoState?.maskCanvasObject?.forEach(objData => {
                  maskCanvas?.add(objData)
                });
              } else {
                const objectsMask = maskCanvas?.getObjects();
                objectsMask?.map(obj => {

                  maskCanvas?.remove(obj);
                })
              }
              
            }else {
              canvas.getObjects().map(obj => {
                
                canvas.remove(obj);
              })
              maskCanvas?.getObjects().map(obj => {
                
                maskCanvas?.remove(obj);
              })
            }
            
            // if(isCropSelected){
            // canvas.setDimensions({
            //   ...imageDimensions.scaled
            // })}
            // setImageDimensions({
            //   original: { width: cropWidth, height: cropHeight },
            //   scaled: { width: scaledWidth, height: scaledHeight },
            //   scale
            // })
            canvas.set('backgroundImage', fabricImage);
            setBackgroundImage(fabricImage);
            
            // Restore canvas objects if any
            // if (redoState.objects && Array.isArray(redoState.objects)) {
            //   canvas.clear();
            //   canvas.set('backgroundImage', fabricImage);
            //   redoState.objects.forEach(objData => {
            //     fabric.util.enlivenObjects([objData], (objects) => {
            //       objects.forEach(obj => canvas.add(obj));
            //     });
            //   });
            // }
            
            setModifiedImage(redoState?.imageSrc || null);
            canvas.renderAll();
            maskCanvas?.renderAll();
            if(isCropSelected){
              setupMaskCanvas()
            }
          };
        }
      }
      else {
        const objs = [...redoStackHistory]
        const typeMask = objs?.pop()

        if (redoStackHistory.length > 0 && typeMask?.type !== 'i-text') {
          const canvasObjectState = redoStackHistory
          const maskCanvasObject = maskRedoStackHistory
          isRedoing = true
          // @ts-expect-error external-lib-types: incorrect overload signature
          canvas.add(canvasObjectState.pop())
          const maskObj = maskCanvasObject.pop();
          if (maskObj) {
            maskCanvas?.add(maskObj);
          }
          canvas.renderAll()
          maskCanvas?.renderAll()
          setRedoStackHistory(canvasObjectState)
          setMaskRedoStackHistory(maskCanvasObject)

          setIsCropSelected(false)
          setModifiedImage(null)
          setIsManageHistory({
            undo: [],
            redo: []
        });
        // setupMaskCanvas();

        }else if (redoStackHistory.length > 0){
          const canvasObjectState = redoStackHistory
          isRedoing = true
          // @ts-expect-error external-lib-types: incorrect overload signature
          canvas.add(canvasObjectState.pop())
          canvas.renderAll()
          setRedoStackHistory(canvasObjectState)
          console.log("typeMask?.type",typeMask?.type)
          setIsCropSelected(false)
          // setModifiedImage(null)
          setIsManageHistory({
            undo: [],
            redo: []
        });
        // setupMaskCanvas()
        }
           
      }
  }

      

  const handleAddText = async (): Promise<void> => {
    if (!canvas) return
    cleanupPreviousOption()
    saveCanvasStateForUndo()
    setupMaskCanvas()
    // setRedoStackHistory([])
    // setMaskRedoStackHistory([])
    setIsEditHandleSelected(true)
    setIsManageHistory({
      undo: [],
      redo: []
    });

    if (canvas) {
      canvas.isDrawingMode = false
      canvas.defaultCursor = 'default'
      canvas.hoverCursor = 'move'
  
      // Remove paths from main canvas only if there are objects
      const mainCanvasPaths = canvas.getObjects().filter(obj => obj.type === 'path')
      if (mainCanvasPaths.length > 0) {
        mainCanvasPaths.forEach(path => canvas.remove(path))
        canvas.renderAll()
      }
    }
  
    // Remove paths from mask canvas only if it exists and has objects
    if (maskCanvas) {
      maskCanvas.isDrawingMode = false
      const maskCanvasPaths = maskCanvas.getObjects().filter(obj => obj.type === 'path')
      if (maskCanvasPaths.length > 0) {
        maskCanvasPaths.forEach(path => maskCanvas.remove(path))
        maskCanvas.renderAll()
      }
    }


    const text = createTextWithDeleteControl({
      left: canvas.width! / 2,
      top: canvas.height! / 2,
      fontSize: 40,
      fill: '#000000',
      fontFamily: 'Inter',
      textAlign: 'center',
      originX: 'center',
      originY: 'center'
    })

    canvas.add(text)
    canvas.setActiveObject(text)
    canvas.renderAll()
    saveCanvasState() // Save state after adding text
    setHasTextModifications(true)
  }


  const urlToBase64 = async (url: string): Promise<string> => {
    const response = await fetch(url)
    const blob = await response.blob()
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(reader.result as string)
      reader.onerror = reject
      reader.readAsDataURL(blob)
    })
  }

  const handleSaveAndReturn = async () => {
    if (!canvas) return

    let finalImageData: string

    if (modifiedImage) {
      // Draw modified background
      const img = document.createElement('img')
      await new Promise((resolve, reject) => {
        img.onload = resolve
        img.onerror = reject
        img.src = modifiedImage
      })

      const tempCanvas = document.createElement('canvas')
      tempCanvas.width = img.naturalWidth // Use natural (original) width
      tempCanvas.height = img.naturalHeight // Use natural (original) height
      const ctx = tempCanvas.getContext('2d')!

      // Draw modified background at original size
      ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight)

      // Add text overlays if any exist
      const objects = canvas?.getObjects() || []
      if (objects.length > 0) {
        const objCanvas = new fabric.Canvas(document.createElement('canvas'), {
          width: img.naturalWidth,
          height: img.naturalHeight
        })

        // Scale factor to match original dimensions
        const scaleX = img.naturalWidth / canvas.width!
        const scaleY = img.naturalHeight / canvas.height!

        for (const obj of objects) {
          const clonedObj = await obj.clone()
          // Scale the object to match original dimensions
          clonedObj.set({
            left: clonedObj.left! * scaleX,
            top: clonedObj.top! * scaleY,
            scaleX: clonedObj.scaleX! * scaleX,
            scaleY: clonedObj.scaleY! * scaleY
          })
          objCanvas.add(clonedObj)
        }

        const objDataUrl = objCanvas.toDataURL()
        const objImg = document.createElement('img')
        await new Promise((resolve, reject) => {
          objImg.onload = resolve
          objImg.onerror = reject
          objImg.src = objDataUrl
        })
        ctx.drawImage(objImg, 0, 0)

        objCanvas.dispose()
      }

      finalImageData = tempCanvas.toDataURL('image/png')
    } else {
      if (!canvas) return
      // For original image with text overlays
      const bgImage = canvas?.backgroundImage as fabric.Image
      if (bgImage) {
        if (!canvas) return
        // Convert background image URL to base64
        const base64Background = await urlToBase64(bgImage.getSrc())

        const img = document.createElement('img')
        await new Promise((resolve, reject) => {
          img.onload = resolve
          img.onerror = reject
          img.src = base64Background
        })

        // Create new canvas with base64 image
        const tempCanvas = document.createElement('canvas')
        tempCanvas.width = img.naturalWidth
        tempCanvas.height = img.naturalHeight
        const ctx = tempCanvas.getContext('2d')!

        ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight)

        // Add text overlays if any exist
        const objects = canvas?.getObjects() || []
        if (objects.length > 0) {
          const objCanvas = new fabric.Canvas(
            document.createElement('canvas'),
            {
              width: img.naturalWidth,
              height: img.naturalHeight
            }
          )

          const scaleX = img.naturalWidth / canvas.width!
          const scaleY = img.naturalHeight / canvas.height!

          for (const obj of objects) {
            const clonedObj = await obj.clone()
            clonedObj.set({
              left: clonedObj.left! * scaleX,
              top: clonedObj.top! * scaleY,
              scaleX: clonedObj.scaleX! * scaleX,
              scaleY: clonedObj.scaleY! * scaleY
            })
            objCanvas.add(clonedObj)
          }

          const objDataUrl = objCanvas.toDataURL()
          const objImg = document.createElement('img')
          await new Promise((resolve, reject) => {
            objImg.onload = resolve
            objImg.onerror = reject
            objImg.src = objDataUrl
          })
          ctx.drawImage(objImg, 0, 0)

          objCanvas.dispose()
        }

        finalImageData = tempCanvas.toDataURL('image/png')
      } else {
        throw new Error('No background image available')
      }
    }

    setModifiedImage(finalImageData)
    setIsSaveImageModalOpen(true)
    setHasTextModifications(false)
  }

  const handleFontChange = (font: string) => {
    if (!canvas) return
    const activeObject = canvas.getActiveObject()
    if (activeObject && activeObject.type === 'i-text') {
      ;(activeObject as fabric.IText).set('fontFamily', font)
      switch (font) {
        case 'Roboto':
          activeObject.set('fontFamily', roboto.style.fontFamily)
          break
        case 'Lato':
          activeObject.set('fontFamily', lato.style.fontFamily)
          break
        case 'Open Sans':
          activeObject.set('fontFamily', openSans.style.fontFamily)
          break
        case 'Poppins':
          activeObject.set('fontFamily', poppins.style.fontFamily)
          break
        case 'Montserrat':
          activeObject.set('fontFamily', montserrat.style.fontFamily)
          break
        case 'Playfair Display':
          activeObject.set('fontFamily', playfairDisplay.style.fontFamily)
          break
        case 'Raleway':
          activeObject.set('fontFamily', raleway.style.fontFamily)
          break
      }
      canvas.renderAll()
      setHasTextModifications(true)
    }
  }

  const [fontSize, setFontSize] = useState(40)

  useEffect(() => {
    if (activeObject && activeObject.type === 'i-text') {
      setFontSize(activeObject.fontSize || 40)
    }
  }, [activeObject])

  const handleFontSize = (size: number) => {
    if (!canvas) return
    const obj = canvas.getActiveObject()
    if (obj && obj.type === 'i-text') {
      ;(obj as fabric.IText).set('fontSize', size)
      canvas.renderAll()
      setFontSize(size)
      setHasTextModifications(true)
    }
  }

  const [lineHeight, setLineHeight] = useState(1)
  useEffect(() => {
    if (activeObject && activeObject.type === 'i-text') {
      setLineHeight(activeObject.lineHeight || 1)
    }
  }, [activeObject])

  const handleLineHeight = (height: number) => {
    if (!canvas) return
    const activeObject = canvas.getActiveObject()
    if (activeObject && activeObject.type === 'i-text') {
      activeObject.set('lineHeight', height)
      canvas.renderAll()
    }
  }

  const [charSpacing, setCharSpacing] = useState(32)
  useEffect(() => {
    if (activeObject && activeObject.type === 'i-text') {
      setCharSpacing(activeObject.charSpacing || 32)
    }
  }, [activeObject])

  const handleCharSpacing = (spacing: number) => {
    if (!canvas) return
    const activeObject = canvas.getActiveObject()
    if (activeObject && activeObject.type === 'i-text') {
      ;(activeObject as fabric.IText).set('charSpacing', spacing)
      canvas.renderAll()
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [textStyles, setTextStyles] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false,
    case: false
  })
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const toggleTextStyle = (
    style: 'bold' | 'italic' | 'underline' | 'strikethrough' | 'case'
  ) => {
    if (!canvas) return
    const activeObject = canvas.getActiveObject()
    if (activeObject && activeObject.type === 'i-text') {
      const text = activeObject as fabric.IText
      const customText = text as CustomIText

      switch (style) {
        case 'bold':
          text.set('fontWeight', text.fontWeight === 'bold' ? 'normal' : 'bold')
          break
        case 'italic':
          text.set(
            'fontStyle',
            text.fontStyle === 'italic' ? 'normal' : 'italic'
          )
          break
        case 'underline':
          text.set('underline', !text.underline)
          break
        case 'strikethrough':
          text.set('linethrough', !text.linethrough)
          break
        case 'case':
          customText.set({
            text: customText.isUppercase
              ? customText.text.toLowerCase()
              : customText.text.toUpperCase(),
            isUppercase: !customText.isUppercase
          })
          break
      }

      // Update state based on new values
      setTextStyles({
        bold: text.fontWeight === 'bold',
        italic: text.fontStyle === 'italic',
        underline: !!text.underline,
        strikethrough: !!text.linethrough,
        case: !!customText.isUppercase
      })

      canvas.renderAll()
      setHasTextModifications(true)
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [textAlign, setTextAlignState] = useState<'left' | 'center' | 'right'>(
    'left'
  )
  useEffect(() => {
    if (!canvas) return

    const updateTextAlign = () => {
      const activeObj = canvas.getActiveObject() as fabric.IText
      if (activeObj && activeObj.isType('i-text')) {
        setTextAlignState(activeObj.textAlign as 'left' | 'center' | 'right')
      }
    }

    canvas.on('selection:created', updateTextAlign)
    canvas.on('selection:updated', updateTextAlign)

    return () => {
      canvas.off('selection:created', updateTextAlign)
      canvas.off('selection:updated', updateTextAlign)
    }
  }, [canvas])

  const setTextAlign = (align: 'left' | 'center' | 'right') => {
    if (!canvas) return
    const activeObj = canvas.getActiveObject() as fabric.IText
    if (activeObj && activeObj.isType('i-text')) {
      activeObj.set('textAlign', align)
      canvas.renderAll()
      setTextAlignState(align)
    }
  }

  const handleTextColor = (color: string) => {
    if (!canvas) return
    setTextColor(color)
    const activeObj = canvas.getActiveObject() as fabric.IText
    if (activeObj && activeObj.isType('i-text')) {
      activeObj.set('fill', color)
      canvas.renderAll()
      setHasTextModifications(true)
    }
  }

  // const handleCropClick = () => {
  //   if (!canvas || !backgroundImage) return
  //   closeAllOverlays();
  //   setIsCropMode(true);
  //   setActiveOption('crop')
  //   setIsRetouchMode(false);

  //   // Remove any existing crop rectangle
  //   const existingCropRect = canvas
  //     .getObjects()
  //     .find(obj => (obj as CropRect).data?.type === 'cropRect')
  //   if (existingCropRect) {
  //     canvas.remove(existingCropRect)
  //   }

  //   // Remove any existing crop rectangle
  //   const existingCropRect = canvas
  //     .getObjects()
  //     .find(obj => (obj as CropRect).data?.type === 'cropRect')
  //   if (existingCropRect) {
  //     canvas.remove(existingCropRect)
  //   }

  //   // Get current image dimensions
  //   const bg = canvas.backgroundImage as fabric.Image
  //   if (bg) {
  //     setResizeDimensions({
  //       width: Math.round(bg.width! * (bg.scaleX || 1)),
  //       height: Math.round(bg.height! * (bg.scaleY || 1))
  //     })
  //   }

  //   canvas.renderAll()
  // }

  const handleResize = () => {
    if (!canvas || !backgroundImage) return

    const objects = canvas
      .getObjects()
      .filter(obj => (obj as CropRect).data?.type !== 'cropRect')
    const bg = canvas.backgroundImage as fabric.Image
    const cropRect = canvas
      .getObjects()
      .find(obj => (obj as CropRect).data?.type === 'cropRect') as fabric.Rect

    if (!bg || !cropRect) return

    const imgElement = bg.getElement() as HTMLImageElement
    const tempCanvas = document.createElement('canvas')
    const ctx = tempCanvas.getContext('2d')
    if (!ctx) return

    // Calculate crop dimensions in original image coordinates
    const scaleX = imgElement.naturalWidth / (bg.width! * (bg.scaleX || 1))
    const scaleY = imgElement.naturalHeight / (bg.height! * (bg.scaleY || 1))

    const cropX = (cropRect.left! - (bg.left || 0)) * scaleX
    const cropY = (cropRect.top! - (bg.top || 0)) * scaleY
    const cropWidth = cropRect.width! * cropRect.scaleX! * scaleX
    const cropHeight = cropRect.height! * cropRect.scaleY! * scaleY

    // Set temp canvas to cropped dimensions
    tempCanvas.width = cropWidth
    tempCanvas.height = cropHeight

    try {
      // Draw cropped portion
      ctx.drawImage(
        imgElement,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
        0,
        0,
        cropWidth,
        cropHeight
      )

      // Get cropped data URL
      const croppedDataUrl = tempCanvas.toDataURL('image/png')

      // Create new image with cropped dimensions
      const croppedImg = document.createElement('img')
      croppedImg.crossOrigin = 'anonymous'
      croppedImg.src = croppedDataUrl

      croppedImg.onload = () => {
        // Calculate new dimensions that maintain aspect ratio and fit the screen
        const maxWidth = window.innerWidth - 160 // 120px sidebar + 40px padding
        const maxHeight = window.innerHeight - 120 // navbar + padding

        const {
          width: scaledWidth,
          height: scaledHeight,
          scale
        } = calculateAspectRatioFit(cropWidth, cropHeight, maxWidth, maxHeight)

        // Update canvas dimensions with scaled values
        canvas.setDimensions({
          width: scaledWidth,
          height: scaledHeight
        })

        // Create new background image
        const newBg = new fabric.Image(croppedImg, {
          selectable: false,
          evented: false,
          left: 0,
          top: 0,
          scaleX: scale,
          scaleY: scale
        })

        // Clear and set new background
        canvas.clear()
        canvas.set('backgroundImage', newBg)

        // Re-add objects with adjusted positions and scaling
        objects.forEach(obj => {
          obj.set({
            left: (obj.left! - cropRect.left!) * (scale / cropRect.scaleX!),
            top: (obj.top! - cropRect.top!) * (scale / cropRect.scaleY!),
            selectable: true,
            evented: true
          })
          canvas.add(obj)
        })

        canvas.renderAll()
        setBackgroundImage(newBg)
        setImageDimensions({
          original: { width: cropWidth, height: cropHeight },
          scaled: { width: scaledWidth, height: scaledHeight },
          scale
        })

        // Exit crop mode
        setIsCropMode(false)
        setActiveOption(null)
        saveCanvasState()
        setModifiedImage(croppedDataUrl)
      }

      croppedImg.onerror = error => {
        console.error('Error loading cropped image:', error)
        toast({
          title: 'Error',
          description: 'Failed to crop image. Please try again.',
          variant: 'destructive'
        })
      }
    } catch (error) {
      console.error('Error during crop:', error)
      toast({
        title: 'Error',
        description: 'Failed to crop image. Please try again.',
        variant: 'destructive'
      })
    }
  }

  // const resizeBase64Image = (
  //   base64Str: string,
  //   targetWidth: number,
  //   targetHeight: number
  // ): Promise<string> => {
  //   return new Promise((resolve, reject) => {
  //     const img = new window.Image()
  //     img.crossOrigin = 'anonymous'
  //     img.src = base64Str

  //     img.onload = () => {
  //       const canvas = document.createElement('canvas')
  //       canvas.width = targetWidth
  //       canvas.height = targetHeight

  //       const ctx = canvas.getContext('2d')
  //       if (!ctx) {
  //         reject(new Error('Failed to get canvas context'))
  //         return
  //       }

  //       // Clear canvas with black background
  //       ctx.fillStyle = 'black'
  //       ctx.fillRect(0, 0, targetWidth, targetHeight)

  //       // Draw image maintaining aspect ratio
  //       ctx.drawImage(img, 0, 0, targetWidth, targetHeight)

  //       resolve(canvas.toDataURL('image/png', 1.0))
  //     }

  //     img.onerror = () => reject(new Error('Failed to load image'))
  //   })
  // }

  const applyCrop = () => {
    if (!canvas || !backgroundImage) return
    setIsCropSelected(true);

    const currentState = {
      imageSrc: checkUrlType((canvas.backgroundImage as any)?._element?.src || ''),
      type: checkStringType((canvas.backgroundImage as any)?._element?.src || ''),
      objects: canvas.getObjects().map(obj => obj),
      // objects: canvas._objects
      maskCanvasObject:maskCanvas?.getObjects().map(obj => obj),
      canvasState: {
        width: canvas.width,
        height: canvas.height,
        viewportTransform: [...(canvas.viewportTransform || [1, 0, 0, 1, 0, 0])],
        imageObject:{
          scaleX: (canvas.backgroundImage as fabric.Image).scaleX,
          scaleY: (canvas.backgroundImage as fabric.Image).scaleY,
          left: (canvas.backgroundImage as fabric.Image).left,
          top: (canvas.backgroundImage as fabric.Image).top,
          selectable: false,
          evented: false
        }
      }

    };

    // Update history state with current state
    setIsManageHistory({
      ...isManageHistory,
     // @ts-expect-error external-lib-types: incorrect overload signature
      undo: [currentState],
      redo: []
    });
  
    const objects = canvas
      .getObjects()
      .filter(obj => (obj as CropRect).data?.type !== 'cropRect')
    const bg = canvas.backgroundImage as fabric.Image
    const cropRect = canvas
      .getObjects()
      .find(obj => (obj as CropRect).data?.type === 'cropRect') as fabric.Rect

    if (!bg || !cropRect) return

    const imgElement = bg.getElement() as HTMLImageElement
    const tempCanvas = document.createElement('canvas')
    const ctx = tempCanvas.getContext('2d')
    if (!ctx) return

    // Calculate crop dimensions in original image coordinates
    const scaleX = imgElement.naturalWidth / (bg.width! * (bg.scaleX || 1))
    const scaleY = imgElement.naturalHeight / (bg.height! * (bg.scaleY || 1))

    const cropX = (cropRect.left! - (bg.left || 0)) * scaleX
    const cropY = (cropRect.top! - (bg.top || 0)) * scaleY
    const cropWidth = cropRect.width! * cropRect.scaleX! * scaleX
    const cropHeight = cropRect.height! * cropRect.scaleY! * scaleY

    // Set temp canvas to cropped dimensions
    tempCanvas.width = cropWidth
    tempCanvas.height = cropHeight

    try {
      // Draw cropped portion
      ctx.drawImage(
        imgElement,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
        0,
        0,
        cropWidth,
        cropHeight
      )


      // Get cropped data URL
      const croppedDataUrl = tempCanvas.toDataURL('image/png')

      // Create new image with cropped dimensions
      const croppedImg = document.createElement('img')
      croppedImg.crossOrigin = 'anonymous'
      croppedImg.src = croppedDataUrl

      croppedImg.onload = () => {
        const maxWidth = window.innerWidth - 160
        const maxHeight = window.innerHeight - 120
  
        const {
          width: scaledWidth,
          height: scaledHeight,
          scale
        } = calculateAspectRatioFit(cropWidth, cropHeight, maxWidth, maxHeight)

        // Update canvas dimensions with scaled values
        canvas.setDimensions({
          width: scaledWidth,
          height: scaledHeight
        })
        maskCanvas?.setDimensions({
          width: scaledWidth,
          height: scaledHeight
        });
        maskCanvas?.renderAll()
        // Create new background image
        const newBg = new fabric.Image(croppedImg, {
          selectable: false,
          evented: false,
          left: 0,
          top: 0,
          scaleX: scale,
          scaleY: scale
        })

        // Clear and set new background
        canvas.clear()
        canvas.set('backgroundImage', newBg)

        // Re-add objects with adjusted positions and scaling
        objects.forEach(obj => {
          obj.set({
            left: (obj.left! - cropRect.left!) * (scale / cropRect.scaleX!),
            top: (obj.top! - cropRect.top!) * (scale / cropRect.scaleY!),
            selectable: true,
            evented: true
          })
          canvas.add(obj)
        })
        
        // Update image dimensions state
        setBackgroundImage(newBg)
        setImageDimensions({
          original: { width: cropWidth, height: cropHeight },
          scaled: { width: scaledWidth, height: scaledHeight },
          scale
        })
  
        // Important: Reset the mask canvas with new dimensions
        // if (maskCanvas) {
        //   maskCanvas?.dispose()
        //   setMaskCanvas(null)
        // }
        
        // // Call setupMaskCanvas after a short delay to ensure all states are updated
        // setTimeout(() => {
        //   setupMaskCanvas()
        // }, 100)
  
        // Exit crop mode
        setIsCropMode(false)
        setActiveOption(null)
        saveCanvasState()
        setModifiedImage(croppedDataUrl)
        
        canvas?.renderAll()
      }

      croppedImg.onerror = error => {
        console.error('Error loading cropped image:', error)
        toast({
          title: 'Error',
          description: 'Failed to crop image. Please try again.',
          variant: 'destructive'
        })
      }
    } catch (error) {
      console.error('Error during crop:', error)
      toast({
        title: 'Error',
        description: 'Failed to crop image. Please try again.',
        variant: 'destructive'
      })
    }
  }

  const cancelCrop = () => {
    if (!canvas) return

    // Remove crop rectangle
    const cropRect = canvas
      .getObjects()
      .find(obj => (obj as CropRect).data?.type === 'cropRect')
    if (cropRect) {
      canvas.remove(cropRect)
    }

    // Re-enable all objects
    canvas.getObjects().forEach(obj => {
      obj.set({
        selectable: true,
        evented: true
      })
    })

    setIsCropMode(false)
    setActiveOption(null)
    canvas.renderAll()
  }
  const applyAIBrush = async () => {
    if (!canvas || !maskCanvas || !backgroundImage) return
    setRedoStackHistory([])
    setIsEraseSelected(true)
    setIsCropSelected(false)
    try {

      const currentState = {
        imageSrc: checkUrlType((canvas.backgroundImage as any)?._element?.src || '') || undefined,
        type: checkStringType((canvas.backgroundImage as any)?._element?.src || ''),
        objects: canvas.getObjects().map(obj => obj),
        // objects: canvas._objects
        maskCanvasObject:maskCanvas.getObjects().map(obj => obj)

      };

      // Update history state with current state
      setIsManageHistory({
        undo: [currentState],
        redo: []
      });

      const currentBg = canvas.backgroundImage as fabric.Image
      const currentImgElement = currentBg.getElement() as HTMLImageElement

      // Get mask image at original resolution
      const maskImageData = maskCanvas.toDataURL({
        format: 'png',
        quality: 1,
        // multiplier: 1
        multiplier: currentImgElement.naturalWidth / maskCanvas.width!
      })

      const sourceImageUrl = modifiedImage || originalImageUrl

      // const getImgDimesions = await getImageDimensions(sourceImageUrl)

      setIsGenerating(true)
      setIsCanvasLoading(true)

      // const resizedMaskData = await resizeBase64Image(
      //   maskImageData,
      //   getImgDimesions?.width,
      //   getImgDimesions?.height
      // )

      const response = await removeObjectFromImage(
        // sourceImageUrl,
        checkUrlType((canvas.backgroundImage as any)?._element?.src || '') || '',

        maskImageData
      )
      fetchCreditsSummary()

      const modifiedImageBlob = new Blob([response], { type: 'image/jpeg' })
      const url = URL.createObjectURL(modifiedImageBlob) // Convert Blob to base64
      const base64Data = await new Promise(resolve => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result)
        reader.readAsDataURL(modifiedImageBlob)
      })

      // console.log('modified base64', base64Data)
      setModifiedImage(base64Data as string)
      // Create and load image
      const img = document.createElement('img')
      img.crossOrigin = 'anonymous';
      img.src = url

      img.onload = () => {
        // Use existing canvas dimensions and scale
        const currentBackgroundImage = canvas.backgroundImage as fabric.Image

        const fabricImage = new fabric.Image(img, {
          scaleX: currentBackgroundImage.scaleX,
          scaleY: currentBackgroundImage.scaleY,
          left: currentBackgroundImage.left,
          top: currentBackgroundImage.top,
          selectable: false,
          evented: false
        })

        // Save current state for undo/redo
        const currentObjects = canvas?.getObjects()
        const currentState = {
          objects: currentObjects.map(obj => obj.toJSON()),
          backgroundImage: canvas.backgroundImage,
          maskCanvasObject:maskCanvas.getObjects().map(obj => obj)
        }
        setUndoStack(prev => [...prev, JSON.stringify(currentState)])
        setRedoStack([])

        canvas.set('backgroundImage', fabricImage)
        canvas.renderAll()
        setBackgroundImage(fabricImage)
        cleanupCanvas()
      }
    } catch (error) {
      console.error('Error applying AI brush:', error)
      toast({
        title: 'Error',
        description: 'Failed to remove object from image',
        variant: 'destructive'
      })
    } finally {
      setIsGenerating(false)
      setIsCanvasLoading(false)
    }
  }

  const cleanupCanvas = () => {
    // Clean up main canvas
    if (canvas) {
      // canvas.off('path:created')
      // canvas.isDrawingMode = false
      const paths = canvas?.getObjects().filter(obj => obj.type === 'path')
      paths.forEach(path => canvas.remove(path))
      canvas.renderAll()
    }
    // Clean up mask canvas
    if (maskCanvas) {
      const paths = maskCanvas?.getObjects().filter(obj => obj.type === 'path')
      paths.forEach(path => maskCanvas.remove(path))
      maskCanvas.renderAll()
      // maskCanvas.dispose()
      // setMaskCanvas(null)
    }

    // Reset states
    setIsAIBrushMode(false)
    setIsAIReplaceMode(false)
    setReplaceText('')
    setActiveOption(null)
    setIsModalOpen(false)
  }

  const handleAIBrushClick = async () => {
    setIsCropSelected(false);
    setIsEditHandleSelected(false)

    setIsManageHistory({
      undo: [],
      redo: []
    });
    saveCanvasStateForUndo()
    cleanupPreviousOption()
    // await cleanupCanvas()
    closeAllOverlays()
    setIsAIBrushMode(!isAIBrushMode)
    setActiveOption('ai-brush')
    setIsRetouchMode(false)

    setupMainCanvas()
    setupMaskCanvas()
  }

  const handleAIReplaceClick = async () => {
    setIsCropSelected(false);
    setIsEditHandleSelected(false)

    setIsManageHistory({
      undo: [],
      redo: []
    });
    // await cleanupCanvas()
    saveCanvasStateForUndo()
    closeAllOverlays()
    setIsAIReplaceMode(!isAIReplaceMode)
    setIsRetouchMode(true)
    setActiveOption('ai-replace')

    setupMainCanvas()
    setupMaskCanvas()
  }

  const getImageDimensions = (
    imageUrl: string
  ): Promise<{ width: number; height: number }> => {
    return new Promise((resolve, reject) => {
      const img = document.createElement('img')

      img.onload = () => {
        resolve({
          width: img.width,
          height: img.height
        })
      }

      img.onerror = () => {
        reject('Failed to load image')
      }

      img.src = imageUrl
    })
  }

  const applyAIReplace = async (prompt: string) => {
    if (!canvas || !maskCanvas) return
    setIsReplaceSelected(true)
    setIsCropSelected(false)

    const currentState = {
      imageSrc: checkUrlType((canvas.backgroundImage as any)?._element?.src || '') || undefined,
      type: checkStringType((canvas.backgroundImage as any)?._element?.src || ''),
      objects: canvas.getObjects().map(obj => obj),
      maskCanvasObject:maskCanvas.getObjects().map(obj => obj),
      // objects: canvas._objects

    };
    // Update history state with current state
    setIsManageHistory({
      ...isManageHistory,
      undo: [currentState],
      redo: []
    });

      const CanvesDimesion = {
        width: canvas.width,
        height: canvas.height,
        viewportTransform: [...(canvas.viewportTransform || [1, 0, 0, 1, 0, 0])],
        imageObject:{
          scaleX: (canvas.backgroundImage as fabric.Image).scaleX,
          scaleY: (canvas.backgroundImage as fabric.Image).scaleY,
          left: (canvas.backgroundImage as fabric.Image).left,
          top: (canvas.backgroundImage as fabric.Image).top,
          selectable: false,
          evented: false
        }
      }
    try {
      // Check if user has drawn anything on the mask canvas
      const maskObjects = maskCanvas.getObjects()
      const hasDrawing = maskObjects.some(obj => obj.type === 'path')
      if (!hasDrawing) {
        toast({
          title: 'No area selected',
          description: 'Please highlight the area you want to modify first.',
          variant: 'destructive'
        })
        return
      }

      setReplaceText(prompt)
      // const maskImageData = maskCanvas.toDataURL()
      // const getImgDimesions = await getImageDimensions(sourceImageUrl)
      // const resizedMaskData = await resizeBase64Image(
      //   maskImageData,
      //   getImgDimesions?.width,
      //   getImgDimesions?.height
      // )

      // Get the current image dimensions
      const currentBg = canvas.backgroundImage as fabric.Image
      const currentImgElement = currentBg.getElement() as HTMLImageElement

      // Get mask at original resolution
      const maskImageData = maskCanvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: currentImgElement.naturalWidth / maskCanvas.width!
      })
      setIsGenerating(true)
      setIsCanvasLoading(true)
      const response = await replaceTextInImage(
        checkUrlType((canvas.backgroundImage as any)?._element?.src || '') || '',
        // resizedMaskData,
        maskImageData,
        prompt
      )
      fetchCreditsSummary()
      const modifiedImageBlob = new Blob([response], { type: 'image/jpeg' })
      const url = URL.createObjectURL(modifiedImageBlob) // Convert Blob to base64
      const base64Data = await new Promise(resolve => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result)
        reader.readAsDataURL(modifiedImageBlob)
      })
// Function to get the image dimensions from base64
// function getBase64ImageDimensions(base64String, callback) {
//   const img = new Image();
//   img.onload = function() {
//       callback({
//           width: img.width,
//           height: img.height
//       });
//   };
//   img.src = base64String;
// }

// // Assuming currentImageUrl is a base64 image string or URL
// const currentImageUrl:any = base64Data; // Replace with your base64 string or URL

// async function setCanvasDimensions(currentImageUrl) {
//   // First, get the dimensions of the image
//   const dimensions = await new Promise((resolve) => {
//       getBase64ImageDimensions(currentImageUrl, resolve);
//   });

//   // Calculate height while maintaining the aspect ratio
//   const fixedWidth = value;
//   const aspectRatio = dimensions.height / dimensions.width;
//   const calculatedHeight = Math.round(fixedWidth * aspectRatio);
// }
//          // Image will take full height

            // const fabricImage = new fabric.Image(img, {
            //   scaleX: scale,
            //   scaleY: scale,
            //   left: left,
            //   top: top,
            //   selectable: false,
            //   evented: false
            // })
      setModifiedImage(base64Data as string)
      const img = document.createElement('img')
      img.src = url
      await new Promise((resolve, reject) => {
        img.onload = () => {
          // Use existing canvas dimensions and scale
          const currentBackgroundImage = canvas.backgroundImage as fabric.Image
  
          const fabricImage = new fabric.Image(img, {
            scaleX: currentBackgroundImage.scaleX,
            scaleY: currentBackgroundImage.scaleY,
            left: currentBackgroundImage.left,
            top: currentBackgroundImage.top,
            selectable: false,
            evented: false
          })
  
          // Save current state for undo/redo
          const currentObjects = canvas?.getObjects()
          const currentState = {
            objects: currentObjects.map(obj => obj.toJSON()),
            backgroundImage: canvas.backgroundImage,
            maskCanvasObject:maskCanvas.getObjects().map(obj => obj)
          }
          setUndoStack(prev => [...prev, JSON.stringify(currentState)])
          setRedoStack([])
  
          canvas.set('backgroundImage', fabricImage)
          canvas.renderAll()
          setBackgroundImage(fabricImage)
          cleanupCanvas()
          resolve(null)
        }
        img.onerror = () => reject(new Error('Failed to load modified image'))
      })
      await sendBotMessage(
        'Retouching completed! Your image has been updated.'
      )
      return base64Data as string
    } catch (error) {
      console.error('Error replacing text:', error)
      await sendBotMessage(
        'Sorry, I encountered an error while retouching the image. Please try again.'
      )
    } finally {
      setIsGenerating(false)
      setIsCanvasLoading(false)
      setIsRetouchMode(false)
      setIsReplaceSelected(false)
    }
  }

  const handleAspectRatioSelect = (ratio: {
    label: string
    w: number
    h: number
  }) => {
    setSelectedAspectRatio(ratio.label)

    if (!canvas) return

    // Remove any existing crop rect
    const existingCropRect = canvas
      .getObjects()
      .find(obj => (obj as CropRect).data?.type === 'cropRect') as CropRect
    if (existingCropRect) {
      canvas.remove(existingCropRect)
    }

    // Calculate initial crop rectangle size
    const canvasWidth = canvas.width || 0
    const canvasHeight = canvas.height || 0
    const aspectRatio = ratio.w / ratio.h

    let rectWidth = canvasWidth * 0.8
    let rectHeight = rectWidth / aspectRatio

    // Adjust if height is too large
    if (rectHeight > canvasHeight * 0.8) {
      rectHeight = canvasHeight * 0.8
      rectWidth = rectHeight * aspectRatio
    }

    // Create crop rectangle with aspect ratio
    const cropRect = new fabric.Rect({
      width: rectWidth,
      height: rectHeight,
      left: (canvasWidth - rectWidth) / 2,
      top: (canvasHeight - rectHeight) / 2,
      fill: 'transparent',
      stroke: '#2E6CFF',
      strokeWidth: 2,
      strokeDashArray: [5, 5],
      lockRotation: true,
      hasControls: true,
      hasBorders: true,
      lockUniScaling: true,
      data: { type: 'cropRect' }
    }) as CropRect

    canvas.add(cropRect)
    canvas.setActiveObject(cropRect)
    canvas.renderAll()
  }
  // Add this interface if not already present
  interface CropRect extends fabric.Rect {
    data?: { type: string }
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

  // const [currentUser, setCurrentUser] = useState<User | null>(null);
  const MAX_FILE_SIZE_MB = 15

  const agencyId = currentUser?.Agency?.id || ''
  const agencyUserId = currentUser?.Agency?.AgencyUser[0]?.id || ''

  const handleUpload = async (
    selectedFile: File | string | null,
    imageName: string,
    selectedAssetId: string
  ) => {
    if (!selectedFile || !selectedAssetId) {
      toast({
        title: 'Error',
        description: 'Please select a file and folder',
        variant: 'destructive'
      })
      return
    }
    if (!agencyUserId) return

    // 1) Size check only makes sense for File objects
    if (
      selectedFile instanceof File &&
      selectedFile.size / (1024 * 1024) > MAX_FILE_SIZE_MB
    ) {
      toast({
        title: 'Error',
        description: `File size must be < ${MAX_FILE_SIZE_MB}MB`,
        variant: 'destructive'
      })
      return
    }

    // 2) Normalize to a File
    let file: File
    if (selectedFile instanceof File) {
      // already a File
      file = selectedFile
    } else if (
      typeof selectedFile === 'string' &&
      selectedFile.startsWith('data:')
    ) {
      // Base64 data URL → fetch it as a Blob
      const response = await fetch(selectedFile)
      const blob = await response.blob()
      // give it a name (you could parse it out of metadata if you like)
      const ext = blob.type.split('/')[1] || 'png'
      file = new File([blob], `upload.${ext}`, { type: blob.type })
    } else {
      // assume it's a remote URL
      const response = await axios.get(selectedFile as string, {
        responseType: 'blob'
      })
      file = new File(
        [response.data],
        selectedFile.split('/').pop() || 'file',
        {
          type: response.headers['content-type']
        }
      )
    }

    try {
      setIsSaving(true)

      // 3) get presigned URL
      const presignedUrl = await getPresignedUrl({
        agency_id: agencyId,
        asset_id: selectedAssetId,
        file_name: imageName,
        file_type: file.type
      })

      // 4) upload directly to S3
      await axios.put(presignedUrl, file, {
        headers: { 'Content-Type': file.type }
      })

      // 5) record it in your own DB
      const url = new URL(presignedUrl)
      await createAssetFile({
        asset_id: selectedAssetId,
        url: url.pathname,
        type: file.type,
        size: file.size,
        extension: file.name.split('.').pop() || '',
        alt: '',
        metadata: {}
      })

      toast({
        variant: 'success',
        title: 'Success',
        description: 'Image uploaded successfully'
      })
      // router.push("/ai-design-center/manage-assets");
    } catch (error) {
      console.error('Error while uploading image', error)
      toast({
        title: 'Error',
        description: 'Failed to upload image',
        variant: 'destructive'
      })
    } finally {
      setIsSaving(false)
      setIsSaveImageModalOpen(false)
    }
  }

  const handleCreateFolder = async (folderName: string) => {
    const response = await createAssetFolder({
      agency_id: agencyId,
      folder_name: folderName,
      agency_user_id: agencyUserId
    })

    toast({
      title: response?.message ? 'Success' : 'Error',
      description: response?.message,
      variant: response?.message ? 'default' : 'destructive',
      duration: 3000
    })
  }

  // const handleImageClickMobile = (imageUrl: string) => {
  //   const image = galleryImages.find(img => img.url === imageUrl);
  //   console.log("image is as",image,imageUrl)
  //   if (image) {
  //     setSelectedImage(image);
  //   }
  // }

  const handleEdit = (imageUrl: string) => {
    const selectedImage = galleryImages.find(img => img.url === imageUrl)
    if (selectedImage) {
      setSelectedChatImage(selectedImage)
    }

    // Cleanup existing canvas
    if (canvas) {
      canvas.off() // Remove all fabric event listeners
      canvas.dispose()
      setCanvas(null)
    }
    if (maskCanvas) {
      maskCanvas.off() // Remove all fabric event listeners
      maskCanvas.dispose()
      setMaskCanvas(null)
    }

    // Reset modified image state when selecting new image
    // setModifiedImage(null);

    // Reset the image URL to null first, then set it to the new URL
    // This will force the useEffect to trigger

    // Reset all relevant states
    setModifiedImage(null)
    setSelectedImageUrl(null) // Reset to null first
    setCanvasHasImage(false)

    Promise.resolve().then(() => {
      // Set new states after a brief delay
      setTimeout(() => {
        setSelectedImageUrl(imageUrl)
        setIsEditOpen(true)
        setIsEditOpenMobile(true)
      }, 50)
    })
  }

  useEffect(() => {
    const imageUrl = searchParams.get('imageUrl')
    if (imageUrl) {
      setIsEditOpen(true)
      setSelectedImageUrl(imageUrl)
    }
  }, [searchParams])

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

  function checkStringType(str: string) {
    if (str.startsWith("http")) {
      return "url";
    } else if (str.startsWith("data:image")) {
      return "base64";
    } else if (str.startsWith("blob:")){
      return "base64";
    }else {
      return "unknown"; // Handle any other cases
    }
  }
  function checkUrlType(str: string) {
    if (str.startsWith("http")) {
      return str;
    } else if (str.startsWith("data:image")) {
      return str;
    } else if (str.startsWith("blob:")){
      return modifiedImage;
    }else {
      return "unknown"; // Handle any other cases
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

  // const { preGeneratedImages, isPreGeneratedLoading, fetchPreGeneratedImages } =
  // useImageAssets({ shouldFetchFolders: false });
  const [galleryImages, setGalleryImages] = useState<ImageItem[]>([])
  const [galleryImagesLoading, setGalleryImagesLoading] = useState(false)

  const handleRetouchSubmission = async (submittedPrompt: string) => {
    if (!submittedPrompt.trim()) {
      toast({
        description: 'Please enter a prompt for retouching.',
        variant: 'destructive'
      })
      return
    }

    try {
      setIsGenerating(true)
      setIsCanvasLoading(true)
      const currentPrompt = prompt
      setPrompt('')
      setMessages(prev => [...prev, { text: currentPrompt, sender: 'user' }])
      await sendBotMessage('Retouching the selected area...')
      await applyAIReplace(submittedPrompt)
    } catch (error) {
      console.error('Error during retouch submission:', error)
      toast({
        title: 'Error',
        description: 'Failed to apply retouch. Please try again.',
        variant: 'destructive'
      })
    } finally {
      setIsGenerating(false)
      setIsCanvasLoading(false)
      setPrompt('')
    }
  }
  const handleCancel = () => {
    setIsEditOpen(false)
    setIsCancel(true)
    setIsAIBrushMode(false)
    setIsAIReplaceMode(false)
    setIsRetouchMode(false)
    setCanvasHasImage(false)
    setIsEditOpen(false)
    setIsEditOpenMobile(false)
  }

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

  return (
    <div className='flex'>
      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
        handleEdit={handleEdit}
        // onImageGenerated={handleImageGenerated}
        // onImageDelete={handleImageDelete}
      />
      {/* Main Content Area */}
      <div
        className={`border-r border-gray-800 bg-heading-black md:block md:w-[392px]`}
      >
        {' '}
        <ChatGeneration
          prompt={prompt}
          setPrompt={setPrompt}
          onRetouchSubmit={handleRetouchSubmission}
          isOverallGenerating={isGenerating}
          handleAIReplaceClick={handleAIReplaceClick}
          handleAIBrushClick={handleAIBrushClick}
          handleResizeClick={setupMaskCanvas}
          isRetouchMode={isRetouchMode}
          isAIBrushMode={isAIBrushMode}
          isAIReplaceMode={isAIReplaceMode}
          canvasHasImage={canvasHasImage}
          applyAIReplace={applyAIReplace}
          isCancel={isCancel}
          onCancelChange={setIsCancel}
          activeOption={activeOption}
          selectedChatImage={selectedChatImage}
          setGalleryImages={setGalleryImages}
          setGalleryImagesLoading={setGalleryImagesLoading}
          onSelectResizeValue={(value: AspectRatio) =>
            handleAspectRatioSelect(value)
          }
          onFontChange={handleFontChange}
          fontSize={fontSize}
          onFontSizeChange={handleFontSize}
          activeObject={activeObject}
          canvas={canvas}
          //  handleEdit={handleImageClickMobile}
          handleEdit={handleEdit}
          lineHeight={lineHeight}
          onLineHeightChange={(value: number) => {
            setLineHeight(value)
            handleLineHeight(value)
          }}
          charSpacing={charSpacing}
          onCharspacingChange={(value: number) => {
            setCharSpacing(value)
            handleCharSpacing(value)
          }}
          toggleTextStyle={toggleTextStyle}
          setTextAlign={setTextAlign}
          setListStyle={setListStyle}
          textColor={textColor}
          handleTextColor={handleTextColor}
          onClickAddText={handleAddText}
          onApplyCrop={applyCrop}
          onCancelCrop={cancelCrop}
          closeAllOverlays={closeAllOverlays}
          isEditOpenMobileView={isEditOpenMobile}
          isMobile={isMobile}
          messages={messages}
          setMessages={setMessages}
          sendBotMessage={sendBotMessage}
          isTyping={isTyping}
        />
        <div>
          {isCropMode && (
            <div className='w-[775px] rounded-[8px] border border-[#D3D6DA] bg-white p-4'>
              {/* <ResizePanel/>
               */}
              <div className='mb-4 flex w-full justify-between gap-2'>
                {aspectRatios.map((ratio, i) => (
                  <div key={i} className='flex w-full flex-col items-center'>
                    <button
                      onClick={() => handleAspectRatioSelect(ratio)}
                      className={`flex h-[64px] w-full items-center justify-center rounded-[8px] border text-xs ${
                        selectedAspectRatio === ratio.label
                          ? 'border border-orange-500 bg-[#FFF0EB]'
                          : 'text-gray-700'
                      }`}
                    >
                      <div
                        className={`rounded-[4px] ${
                          selectedAspectRatio === ratio.label
                            ? 'bg-orange-500'
                            : 'bg-[#F4F5F6]'
                        }`}
                        style={{
                          width: `${ratio.w}px`,
                          height: `${ratio.h}px`
                        }}
                      ></div>
                    </button>
                    <p className='text-center text-[12px] font-normal leading-[18px]'>
                      {ratio.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className='flex w-full items-center justify-between'>
                <div>
                  <h2 className='mb-1 mt-2 text-sm font-semibold text-gray-800'>
                    Resize
                  </h2>
                  <p className='mb-4 text-sm font-normal text-gray-500'>
                    Choose the appropriate aspect ratio.
                  </p>
                </div>
                <div className='flex gap-4'>
                  <button
                    onClick={() => setIsCropMode(false)}
                    // onClick={handleSaveAndReturn}
                    // disabled={isSaving}
                    className={`${inter.className} flex items-center justify-center gap-2 rounded-[48px] border border-[#D3D6DA] px-5 py-2 text-base font-medium leading-6 text-[#5C6167] disabled:opacity-50`}
                  >
                    <span>Cancel</span>
                  </button>
                  <button
                    className='flex w-full items-center justify-center rounded-full bg-orange-500 px-5 py-2 text-[14px] font-semibold text-white hover:bg-orange-600'
                    onClick={handleResize}
                  >
                    <span className='pr-2'>Resize</span>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='17'
                      height='16'
                      viewBox='0 0 17 16'
                      fill='none'
                    >
                      <path
                        d='M10.5 9.99984C10.5 12.209 8.70914 13.9998 6.5 13.9998C4.29086 13.9998 2.5 12.209 2.5 9.99984C2.5 7.7907 4.29086 5.99984 6.5 5.99984C8.70914 5.99984 10.5 7.7907 10.5 9.99984Z'
                        fill='white'
                      />
                      <path
                        d='M11.1261 10.6178C13.0378 10.3173 14.5 8.66264 14.5 6.6665C14.5 4.45736 12.7091 2.6665 10.5 2.6665C8.75637 2.6665 7.27331 3.78214 6.72572 5.33853C9.19822 5.45628 11.1667 7.49818 11.1667 9.99984C11.1667 10.2093 11.1529 10.4156 11.1261 10.6178Z'
                        fill='white'
                      />
                    </svg>
                    <span>1</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {isAIReplaceMode && (
            <div className='absolute bottom-[153px] left-[15px] z-[999] w-[360px] rounded-[20px] border border-[#5C6167] bg-[#2D3239] p-4 px-4 text-white'>
              {/* Brush Size Control */}
              <div className='mb-4'>
                <div className='flex justify-between'>
                  <label className='mb-2 block text-nowrap text-[16px] font-semibold'>
                    Retouch
                  </label>
                  <button
                    onClick={() => {
                      setIsAIReplaceMode(false)
                      if (canvas) {
                        canvas.isDrawingMode = false
                      }
                      // if (maskCanvas) {
                      //   maskCanvas.dispose()
                      // }
                      // setMaskCanvas(null)
                    }}
                    className='text-gray-400 hover:text-white'
                  >
                    <Image
                      src='/images/cross.svg'
                      alt='Close'
                      width={24}
                      height={24}
                      className='cursor-pointer'
                    />
                  </button>
                </div>
                <p className='text-[14px] font-normal text-[#E3E5E8]'>
                  Select area on image with brush and describe to Walter how you
                  want to retouch your image
                </p>
              </div>

              <div className=''>
                <p className='mb-2 block text-nowrap text-sm font-semibold'>
                  Brush Size
                </p>
                <div className='mb-4 flex items-center justify-between gap-2'>
                  <input
                    type='range'
                    min='1'
                    max='50'
                    value={brushSize.toString()} // Convert number to string for the value attribute
                    onChange={e => {
                      // Remove any non-numeric characters and parse
                      const size = parseInt(e.target.value.replace(/\D/g, ''))
                      // Ensure we have a valid number
                      if (!isNaN(size)) {
                        setBrushSize(size)
                        if (canvas?.freeDrawingBrush) {
                          canvas.freeDrawingBrush.width = size
                        }
                        if (maskCanvas?.freeDrawingBrush) {
                          maskCanvas.freeDrawingBrush.width = size
                        }
                      }
                    }}
                    className='/* Firefox thumb */ pointer-events-auto relative z-10 h-5 w-full max-w-[200px] cursor-pointer appearance-none rounded-full bg-black bg-gradient-to-r from-[#FE6434] to-black [&::-moz-range-thumb]:h-16 [&::-moz-range-thumb]:w-16 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#FE6434] [&::-moz-range-thumb]:outline [&::-moz-range-thumb]:outline-[6px] [&::-moz-range-thumb]:outline-[#2D3239] [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#FE6434] [&::-webkit-slider-thumb]:outline [&::-webkit-slider-thumb]:outline-[6px] [&::-webkit-slider-thumb]:outline-[#2D3239]'
                    style={{
                      background: `linear-gradient(to right, #FE6434 0%, #FE6434 ${((brushSize - 1) / 49) * 100}%, #1D2126 ${((brushSize - 1) / 49) * 100}%, #1D2126 100%)`
                    }}
                  />
                  <button
                    // onClick={applyAIReplace}
                    // onClick={() => applyAIReplace(prompt)}
                    onClick={() => handleRetouchSubmission(prompt)}
                    disabled={isGenerating || isAIDisabled}
                    className={`flex items-center justify-center rounded-[40px] px-3 py-2 text-white transition-colors ${
                      !isAIDisabled && !isGenerating
                        ? 'bg-[#FE6434] hover:bg-[#FE6434]/90'
                        : 'cursor-not-allowed bg-[#FE6434]/50'
                    } disabled:bg-gray-300`}
                  >
                    {isGenerating ? (
                      <>
                        <span>Retouching...</span>
                      </>
                    ) : (
                      <>
                        <span className='pr-2'>Retouch</span>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='17'
                          height='16'
                          viewBox='0 0 17 16'
                          fill='none'
                        >
                          <path
                            d='M10.5 9.99984C10.5 12.209 8.70914 13.9998 6.5 13.9998C4.29086 13.9998 2.5 12.209 2.5 9.99984C2.5 7.7907 4.29086 5.99984 6.5 5.99984C8.70914 5.99984 10.5 7.7907 10.5 9.99984Z'
                            fill='white'
                          />
                          <path
                            d='M11.1261 10.6178C13.0378 10.3173 14.5 8.66264 14.5 6.6665C14.5 4.45736 12.7091 2.6665 10.5 2.6665C8.75637 2.6665 7.27331 3.78214 6.72572 5.33853C9.19822 5.45628 11.1667 7.49818 11.1667 9.99984C11.1667 10.2093 11.1529 10.4156 11.1261 10.6178Z'
                            fill='white'
                          />
                        </svg>
                        <span>{CREDIT_COSTS[Feature.IMAGE_EDITING_RETOUCH]}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {isAIBrushMode && (
            <div className='absolute bottom-[153px] left-[15px] z-[999] w-[360px] rounded-[20px] border border-[#5C6167] bg-[#2D3239] p-4 px-4 text-white'>
              {/* Brush Size Control */}
              <div className='mb-4'>
                <div className='flex justify-between'>
                  <label className='mb-2 block text-nowrap text-[16px] font-semibold'>
                    Erase
                  </label>
                  <button
                    onClick={() => {
                      setIsAIBrushMode(false)
                      if (canvas) {
                        canvas.isDrawingMode = false
                      }
                      // if (maskCanvas) {
                      //   maskCanvas.dispose()
                      // }
                      // setMaskCanvas(null)
                    }}
                    className='text-gray-400 hover:text-white'
                  >
                    <Image
                      src='/images/cross.svg'
                      alt='Close'
                      width={24}
                      height={24}
                      className='cursor-pointer'
                    />
                  </button>
                </div>
                <p className='text-[14px] font-normal text-[#E3E5E8]'>
                  Select with brush object that you want to erase and click on
                  erase button here
                </p>
              </div>

              <div className=''>
                <p className='mb-2 block text-nowrap text-sm font-semibold'>
                  Brush Size
                </p>
                <div className='mb-4 flex items-center justify-between gap-2'>
                  <input
                    type='range'
                    min='1'
                    max='50'
                    value={brushSize}
                    onChange={e => {
                      const size = parseInt(e.target.value)
                      setBrushSize(size)
                      if (canvas?.freeDrawingBrush) {
                        canvas.freeDrawingBrush.width = size
                      }
                      if (maskCanvas?.freeDrawingBrush) {
                        maskCanvas.freeDrawingBrush.width = size
                      }
                    }}
                    className='/* Firefox thumb */ pointer-events-auto relative z-10 h-5 w-full max-w-[200px] cursor-pointer appearance-none rounded-full bg-black bg-gradient-to-r from-[#FE6434] to-black [&::-moz-range-thumb]:h-16 [&::-moz-range-thumb]:w-16 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#FE6434] [&::-moz-range-thumb]:outline [&::-moz-range-thumb]:outline-[6px] [&::-moz-range-thumb]:outline-[#2D3239] [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#FE6434] [&::-webkit-slider-thumb]:outline [&::-webkit-slider-thumb]:outline-[6px] [&::-webkit-slider-thumb]:outline-[#2D3239]'
                    style={{
                      background: `linear-gradient(to right, #FE6434 0%, #FE6434 ${((brushSize - 1) / 49) * 100}%, #1D2126 ${((brushSize - 1) / 49) * 100}%, #1D2126 100%)`
                    }}
                  />
                  <button
                    onClick={applyAIBrush}
                    disabled={isGenerating || isAIDisabled}
                    className={`flex items-center justify-center rounded-[40px] px-4 py-2 text-white transition-colors ${
                      !isAIDisabled && !isGenerating
                        ? 'bg-[#FE6434] hover:bg-[#FE6434]/90'
                        : 'cursor-not-allowed bg-[#FE6434]/50'
                    } disabled:bg-gray-300`}
                  >
                    {isGenerating ? (
                      <>
                        <span>Erasing...</span>
                      </>
                    ) : (
                      <>
                        <span className='pr-2'>Erase</span>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='17'
                          height='16'
                          viewBox='0 0 17 16'
                          fill='none'
                        >
                          <path
                            d='M10.5 9.99984C10.5 12.209 8.70914 13.9998 6.5 13.9998C4.29086 13.9998 2.5 12.209 2.5 9.99984C2.5 7.7907 4.29086 5.99984 6.5 5.99984C8.70914 5.99984 10.5 7.7907 10.5 9.99984Z'
                            fill='white'
                          />
                          <path
                            d='M11.1261 10.6178C13.0378 10.3173 14.5 8.66264 14.5 6.6665C14.5 4.45736 12.7091 2.6665 10.5 2.6665C8.75637 2.6665 7.27331 3.78214 6.72572 5.33853C9.19822 5.45628 11.1667 7.49818 11.1667 9.99984C11.1667 10.2093 11.1529 10.4156 11.1261 10.6178Z'
                            fill='white'
                          />
                        </svg>
                        <span>{CREDIT_COSTS[Feature.IMAGE_EDITING_ERASE]}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div
        className={` ${isMobile && isEditOpenMobile ? 'w-full' : 'hidden'} md:flex md:flex-1 md:justify-center md:bg-[#1D2126]`}
      >
        {isEditOpen && (
          <div className='flex h-[calc(100vh-65px)] w-full flex-col overflow-y-auto'>
            <div className='flex flex-1 overflow-hidden'>
              {/* Main Canvas */}

              <div className='flex w-full flex-col items-center justify-start overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden h-full'>
                <div className='flex w-full justify-center gap-4 pb-[76px] pr-[24px] pt-[24px]'>
                  <div className='flex items-center gap-2'>
                    <button
                      className='rounded-md p-2 text-[#E3E5E8]'
                      onClick={handleUndoHistory}
                      disabled={undoStack.length === 0}
                    >
                      <Image
                        src='/images/Undo.svg'
                        alt='Undo'
                        width={24}
                        height={24}
                      />
                    </button>
                    <button
                      className='rounded-md p-2 text-[#E3E5E8]'
                      onClick={handleRedoHistory}
                      // disabled={redoStack.length === 0}
                    >
                      <Image
                        src='/images/Redo.svg'
                        alt='Redo'
                        width={24}
                        height={24}
                      />
                    </button>
                  </div>
                </div>
                {/* </div> */}
                <div
                  className='relative'
                  style={{
                    width: '467px  !important',
                    height: imageDimensions?.scaled.height
                      ? `${imageDimensions.scaled.height}px`
                      : '480px'
                  }}
                >
                  <canvas
                    ref={canvasRef}
                    className='absolute left-0 top-0 h-full w-full'
                    style={{
                      width: '467px  !important',
                      height: imageDimensions?.scaled.height
                        ? `${imageDimensions.scaled.height}px`
                        : 'auto'
                    }}
                  />
                  <div className='absolute'
                    style={{
                      width: `${value}px !important`,
                      height: imageDimensions?.scaled.height
                        ? `${imageDimensions.scaled.height}px`
                        : 'auto'
                    }}
                  >
                    <canvas
                      ref={maskCanvasRef}
                      className='pointer-events-none absolute left-0 top-0 opacity-0'
                      style={{
                        width: '467px  !important',
                        height: imageDimensions?.scaled.height
                          ? `${imageDimensions.scaled.height}px`
                          : 'auto',
                        position: 'absolute',
                        visibility: 'hidden'
                      }}
                    />
                  </div>
                  {(isCanvasLoading || isGenerating) && (
                    <div
                      className='absolute inset-0 z-50 flex items-center justify-center bg-black/50'
                      style={{
                        width: '467px  !important',
                        height: imageDimensions?.scaled.height
                          ? `${imageDimensions.scaled.height}px`
                          : 'auto'
                      }}
                    >
                      <MainLoader />
                    </div>
                  )}
                </div>
                <div className='relative z-10 mt-14 flex gap-4'>
                  <button
                    // onClick={() => setIsCancelImageModalOpen(true)}
                    onClick={handleCancel}
                    // disabled={isSaving}
                    className={`${inter.className} flex items-center justify-center gap-2 rounded-[48px] border border-[#2D3239] px-5 py-2 text-base font-medium leading-6 text-[#E3E5E8] disabled:opacity-50`}
                  >
                    <span>Cancel</span>
                  </button>
                  <button
                    onClick={() => {
                      if (!isSaveImageModalOpen) handleSaveAndReturn()
                      setIsSaveImageModalOpen(!isSaveImageModalOpen)
                    }}
                    // onClick={() => setIsSaveImageModalOpen(!isSaveImageModalOpen)}
                    disabled={!modifiedImage && !hasTextModifications}
                    className={`${inter.className} flex items-center justify-center gap-2 rounded-[48px] bg-[#FE6434] px-5 py-2 text-base font-medium leading-6 text-[#EDEDED] hover:bg-[#FE6434]/90 disabled:opacity-50`}
                  >
                    <Image
                      src='/images/SaveImage.svg'
                      alt='Save'
                      width={20}
                      height={17}
                    />
                    <span>Save</span>
                  </button>
                  {isSaveImageModalOpen && (
                    <SaveImageModal
                      selectedFile={modifiedImage}
                      assetFolders={assetFolders}
                      isAssetFilesLoading={isAssetFilesLoading}
                      handleCreateFolder={handleCreateFolder}
                      onUpload={handleUpload}
                      onClose={() => setIsSaveImageModalOpen(false)}
                      defaultFolderId={searchParams.get('folderId') || ''}
                    />
                  )}
                </div>
              </div>

              {/* {activeOption === 'ai-replace' && (
             <div className='w-[376px] border-l border-gray-200 bg-white'>
               <ImageGenerationChat
               // isRetouchMode={true}
               // onRetouchApply={async (prompt) => {
               //   const retouchedImageUrl = await applyAIReplace(prompt)
               //   setActiveOption('ai-replace')
               //   return retouchedImageUrl
               // }}
               // onImageGenerated={({ url }) => {
               //   // Keep the chat open by not changing activeOption
               //   console.log('Image generated:', url)
               // }}
               // className="h-full"
               />
             </div>
           )} */}

              {/* Text Editor Modal */}
              {isModalOpen && activeOption === 'add-text' && (
                <div className='absolute left-[10px] top-[150px] h-[484px] w-[326px] gap-4 rounded-[8px] bg-white px-4 pb-6 pt-3 shadow-lg'>
                  {/* Header */}

                  <div className='flex justify-end'>
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className='self-end'
                    >
                      <svg
                        width='14'
                        height='14'
                        viewBox='0 0 14 14'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M0.46967 0.46967C0.762563 0.176777 1.23744 0.176777 1.53033 0.46967L7 5.93934L12.4697 0.46967C12.7626 0.176777 13.2374 0.176777 13.5303 0.46967C13.8232 0.762563 13.8232 1.23744 13.5303 1.53033L8.06066 7L13.5303 12.4697C13.8232 12.7626 13.8232 13.2374 13.5303 13.5303C13.2374 13.8232 12.7626 13.8232 12.4697 13.5303L7 8.06066L1.53033 13.5303C1.23744 13.8232 0.762563 13.8232 0.46967 13.5303C0.176777 13.2374 0.176777 12.7626 0.46967 12.4697L5.93934 7L0.46967 1.53033C0.176777 1.23744 0.176777 0.762563 0.46967 0.46967Z'
                          fill='#363538'
                        />
                      </svg>
                    </button>
                  </div>
                  <div className='relative'>
                    <div className='my-4 flex h-[100px] w-[294px] items-center rounded-[16px] bg-[#F6F6F6]'>
                      <div className='h-[100px] w-[100px]'>
                        <Image
                          src='/images/add-text-image.png'
                          alt='Add Text'
                          width={100}
                          height={100}
                          className='h-full w-full rounded-l-[16px] object-cover'
                        />
                      </div>
                      <div className='px-3'>
                        <h3 className='text-base font-semibold text-black'>
                          Add & Edit Text
                        </h3>
                        <p className='text-sm text-gray-500'>
                          Easily place text on your image and tweak it however
                          you like.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Font Family */}
                  <div className='mb-2'>
                    <select
                      className='w-full rounded-lg border border-gray-200 p-2.5'
                      onChange={e => handleFontChange(e.target.value)}
                      defaultValue='Inter'
                    >
                      <option value='Inter'>Inter</option>
                      <option value='Arial'>Arial</option>
                      <option value='Times New Roman'>Times New Roman</option>
                      <option value='Courier New'>Courier New</option>
                      <option value='Georgia'>Georgia</option>
                      <option value='Comic Sans MS'>Comic Sans MS</option>
                      <option value='Trebuchet MS'>Trebuchet MS</option>
                      <option value='Verdana'>Verdana</option>
                      <option value='Roboto'>Roboto</option>
                      <option value='Lato'>Lato</option>
                      <option value='Open Sans'>Open Sans</option>
                      <option value='Poppins'>Poppins</option>
                      <option value='Montserrat'>Montserrat</option>
                      <option value='Playfair Display'>Playfair Display</option>
                      <option value='Raleway'>Raleway</option>
                    </select>
                  </div>

                  {/* Text Controls */}
                  <div className='mb-2 flex h-[40px] items-center gap-2'>
                    {/* Font Size */}
                    <div className='flex h-[40px] items-center gap-1 rounded-lg border border-gray-200 px-2'>
                      <button
                        className='text-gray-400 hover:text-gray-600'
                        onClick={() =>
                          handleFontSize(Math.max(10, fontSize - 1))
                        } // Minimum font size is 10
                      >
                        −
                      </button>
                      <input
                        type='number'
                        value={fontSize}
                        className='w-12 text-center focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'
                        readOnly
                      />
                      <button
                        className='text-gray-400 hover:text-gray-600'
                        onClick={() =>
                          handleFontSize(Math.min(100, fontSize + 1))
                        } // Maximum font size is 100
                      >
                        +
                      </button>
                    </div>

                    {/* Line Height */}
                    <div className='flex h-[40px] items-center gap-1 rounded-lg border border-gray-200 px-2'>
                      <span className='text-[#363538]'>↕</span>
                      <input
                        type='number'
                        value={lineHeight}
                        step='0.1'
                        className='w-14 text-center focus:outline-none'
                        onChange={e => {
                          const newHeight = Number(e.target.value)
                          setLineHeight(newHeight)
                          handleLineHeight(newHeight)
                        }}
                      />
                    </div>

                    {/* Letter Spacing */}
                    {/* Letter Spacing */}
                    <div className='flex h-[40px] items-center gap-1 rounded-lg border border-gray-200 px-2'>
                      <span className='text-[#363538]'>↔</span>
                      <input
                        type='number'
                        value={charSpacing}
                        step={1}
                        className='w-14 text-center focus:outline-none'
                        onChange={e => {
                          const newSpacing = Number(e.target.value)
                          setCharSpacing(newSpacing)
                          handleCharSpacing(newSpacing)
                        }}
                      />
                    </div>
                  </div>

                  {/* Text Style Controls */}

                  <div className='mb-2 flex h-[40px] w-[294px] items-center justify-between rounded-lg border border-gray-200'>
                    <button
                      onClick={() => toggleTextStyle('bold')}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-base font-bold ${
                        activeObject?.fontWeight === 'bold' &&
                        canvas?.getActiveObject() === activeObject
                          ? 'bg-[#EAF0FF]'
                          : ''
                      }`}
                    >
                      <svg
                        width='20'
                        height='20'
                        viewBox='0 0 20 20'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M10.8335 2.70801H5.8335C5.48832 2.70801 5.2085 2.98783 5.2085 3.33301V16.6663C5.2085 17.0115 5.48832 17.2913 5.8335 17.2913H10.8335C13.0196 17.2913 14.7918 15.5191 14.7918 13.333C14.7918 11.9334 14.0655 10.7035 12.9692 9.99968C14.0655 9.29581 14.7918 8.0659 14.7918 6.66634C14.7918 4.48021 13.0196 2.70801 10.8335 2.70801ZM10.8335 10.6247L6.4585 10.6247L6.4585 16.0413H10.8335C12.3293 16.0413 13.5418 14.8288 13.5418 13.333C13.5418 11.8372 12.3293 10.6247 10.8335 10.6247ZM10.8335 9.37467C12.3293 9.37467 13.5418 8.16211 13.5418 6.66634C13.5418 5.17057 12.3293 3.95801 10.8335 3.95801L6.4585 3.95801L6.4585 9.37467L10.8335 9.37467Z'
                          fill='#132D6B'
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => toggleTextStyle('italic')}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-base italic ${
                        activeObject?.fontStyle === 'italic' &&
                        canvas?.getActiveObject() === activeObject
                          ? 'bg-[#EAF0FF]'
                          : ''
                      }`}
                    >
                      <svg
                        width='20'
                        height='20'
                        viewBox='0 0 20 20'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          d='M8.33317 2.70801C7.98799 2.70801 7.70817 2.98783 7.70817 3.33301C7.70817 3.67819 7.98799 3.95801 8.33317 3.95801H10.1252L8.61477 16.0413H6.6665C6.32133 16.0413 6.0415 16.3212 6.0415 16.6663C6.0415 17.0115 6.32133 17.2913 6.6665 17.2913H11.6665C12.0117 17.2913 12.2915 17.0115 12.2915 16.6663C12.2915 16.3212 12.0117 16.0413 11.6665 16.0413H9.87449L11.3849 3.95801H13.3332C13.6783 3.95801 13.9582 3.67819 13.9582 3.33301C13.9582 2.98783 13.6783 2.70801 13.3332 2.70801H8.33317Z'
                          fill='#363538'
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => toggleTextStyle('underline')}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-base underline ${
                        activeObject?.underline &&
                        canvas?.getActiveObject() === activeObject
                          ? 'bg-[#EAF0FF]'
                          : ''
                      }`}
                    >
                      <svg
                        width='14'
                        height='16'
                        viewBox='0 0 14 16'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          d='M3.45817 1.33301C3.45817 0.98783 3.17835 0.708008 2.83317 0.708008C2.48799 0.708008 2.20817 0.98783 2.20817 1.33301V8.83301C2.20817 11.4794 4.35347 13.6247 6.99984 13.6247C9.6462 13.6247 11.7915 11.4794 11.7915 8.83301V1.33301C11.7915 0.98783 11.5117 0.708008 11.1665 0.708008C10.8213 0.708008 10.5415 0.98783 10.5415 1.33301V8.83301C10.5415 10.789 8.95585 12.3747 6.99984 12.3747C5.04383 12.3747 3.45817 10.789 3.45817 8.83301V1.33301Z'
                          fill='#363538'
                        />
                        <path
                          d='M1.1665 14.0413C0.821326 14.0413 0.541504 14.3212 0.541504 14.6663C0.541504 15.0115 0.821326 15.2913 1.1665 15.2913H12.8332C13.1783 15.2913 13.4582 15.0115 13.4582 14.6663C13.4582 14.3212 13.1783 14.0413 12.8332 14.0413H1.1665Z'
                          fill='#363538'
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => toggleTextStyle('strikethrough')}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-base line-through ${
                        activeObject?.linethrough &&
                        canvas?.getActiveObject() === activeObject
                          ? 'bg-[#EAF0FF]'
                          : ''
                      }`}
                    >
                      <svg
                        width='16'
                        height='16'
                        viewBox='0 0 16 16'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          d='M3.20843 4.66634C3.20843 2.48021 4.98064 0.708008 7.16676 0.708008H10.3034C11.6821 0.708008 12.9425 1.48698 13.5591 2.72017C13.7135 3.0289 13.5883 3.40432 13.2796 3.55869C12.9709 3.71306 12.5954 3.58792 12.4411 3.27918C12.0362 2.46948 11.2086 1.95801 10.3034 1.95801H7.16676C5.67099 1.95801 4.45843 3.17057 4.45843 4.66634C4.45843 5.50402 4.83874 6.25288 5.43611 6.74967H3.80039C3.42511 6.14455 3.20843 5.43075 3.20843 4.66634Z'
                          fill='#363538'
                        />
                        <path
                          d='M10.5641 9.24967H12.1998C12.5751 9.8548 12.7918 10.5686 12.7918 11.333C12.7918 13.5191 11.0196 15.2913 8.83343 15.2913H5.69682C4.31808 15.2913 3.05767 14.5124 2.44108 13.2792C2.28671 12.9704 2.41185 12.595 2.72059 12.4407C3.02932 12.2863 3.40474 12.4114 3.55911 12.7202C3.96396 13.5299 4.79154 14.0413 5.69682 14.0413H8.83343C10.3292 14.0413 11.5418 12.8288 11.5418 11.333C11.5418 10.4953 11.1615 9.74647 10.5641 9.24967Z'
                          fill='#363538'
                        />
                        <path
                          d='M1.3335 7.37467C0.988318 7.37467 0.708496 7.6545 0.708496 7.99967C0.708496 8.34485 0.988318 8.62467 1.3335 8.62467H14.6668C15.012 8.62467 15.2918 8.34485 15.2918 7.99967C15.2918 7.6545 15.012 7.37467 14.6668 7.37467H1.3335Z'
                          fill='#363538'
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => toggleTextStyle('case')}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-base ${
                        activeObject?.isUppercase &&
                        canvas?.getActiveObject() === activeObject
                          ? 'bg-[#EAF0FF]'
                          : ''
                      }`}
                    >
                      <svg
                        width='20'
                        height='20'
                        viewBox='0 0 20 20'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M8.07652 5.23687C7.77006 4.2661 6.3963 4.26609 6.08983 5.23687L4.14477 11.3982L2.73992 15.6364C2.63131 15.964 2.80888 16.3177 3.13653 16.4263C3.46418 16.5349 3.81783 16.3573 3.92643 16.0297L5.1907 12.2156H8.97566L10.2399 16.0297C10.3485 16.3573 10.7022 16.5349 11.0298 16.4263C11.3575 16.3177 11.535 15.964 11.4264 15.6364L10.0216 11.3983L8.07652 5.23687ZM7.08318 6.24249L8.57422 10.9656H5.59214L7.08318 6.24249Z'
                          fill='#363538'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M13.0802 11.5609C13.3663 10.8456 14.0286 10.5767 14.7126 10.6312C15.0552 10.6586 15.3543 10.7677 15.5504 10.9042C15.7513 11.0441 15.7746 11.1552 15.7746 11.1943V11.6183C15.0737 11.5864 14.2245 11.6256 13.4944 11.8355C12.9951 11.9791 12.4739 12.2243 12.1201 12.6578C11.7395 13.1241 11.6217 13.7223 11.7901 14.3969C11.9456 15.02 12.242 15.5154 12.6997 15.8182C13.1578 16.1212 13.6838 16.1693 14.1736 16.0856C14.7123 15.9934 15.263 15.7347 15.7746 15.3862V15.4955C15.7746 15.8407 16.0544 16.1205 16.3996 16.1205C16.7448 16.1205 17.0246 15.8407 17.0246 15.4955V11.1943C17.0246 10.604 16.6646 10.1568 16.2645 9.87828C15.8597 9.59646 15.3401 9.4273 14.8119 9.38519C13.7544 9.30088 12.4668 9.72873 11.9196 11.0967C11.7914 11.4172 11.9473 11.7809 12.2678 11.9091C12.5883 12.0373 12.952 11.8814 13.0802 11.5609ZM13.8398 13.0368C14.4229 12.8692 15.1575 12.8374 15.7746 12.8698V13.7789C15.1622 14.3666 14.4864 14.7639 13.9628 14.8535C13.6918 14.8998 13.5119 14.8567 13.3894 14.7757C13.2664 14.6943 13.1073 14.5126 13.0028 14.0941C12.9161 13.7466 12.9912 13.5674 13.0885 13.4482C13.2127 13.2961 13.4545 13.1476 13.8398 13.0368Z'
                          fill='#363538'
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Text Alignment and List Controls */}
                  <div className='mb-2 flex h-[40px] w-[294px] gap-2'>
                    {/* Text Alignment */}
                    <div className='flex flex-1 items-center justify-center gap-1 rounded-lg border border-gray-200'>
                      <button
                        onClick={() => setTextAlign('left')}
                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                          activeObject?.textAlign === 'left' &&
                          canvas?.getActiveObject() === activeObject
                            ? 'bg-[#EAF0FF]'
                            : ''
                        }`}
                      >
                        <svg
                          width='21'
                          height='20'
                          viewBox='0 0 21 20'
                          fill='none'
                          xmlns='http://www.w3.org/2000/svg'
                        >
                          <path
                            d='M2.0415 4.16699C2.0415 3.82181 2.32133 3.54199 2.6665 3.54199H17.6665C18.0117 3.54199 18.2915 3.82181 18.2915 4.16699C18.2915 4.51217 18.0117 4.79199 17.6665 4.79199H2.6665C2.32133 4.79199 2.0415 4.51217 2.0415 4.16699Z'
                            fill='#132D6B'
                          />
                          <path
                            d='M2.0415 10.0003C2.0415 9.65515 2.32133 9.37533 2.6665 9.37533H12.6665C13.0117 9.37533 13.2915 9.65515 13.2915 10.0003C13.2915 10.3455 13.0117 10.6253 12.6665 10.6253H2.6665C2.32133 10.6253 2.0415 10.3455 2.0415 10.0003Z'
                            fill='#132D6B'
                          />
                          <path
                            d='M2.6665 15.2087C2.32133 15.2087 2.0415 15.4885 2.0415 15.8337C2.0415 16.1788 2.32133 16.4587 2.6665 16.4587H14.3332C14.6783 16.4587 14.9582 16.1788 14.9582 15.8337C14.9582 15.4885 14.6783 15.2087 14.3332 15.2087H2.6665Z'
                            fill='#132D6B'
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => setTextAlign('center')}
                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                          // activeObject?.textAlign === 'center' ? 'bg-[#EAF0FF]' : ''
                          activeObject?.textAlign === 'center' &&
                          canvas?.getActiveObject() === activeObject
                            ? 'bg-[#EAF0FF]'
                            : ''
                        }`}
                      >
                        <svg
                          width='21'
                          height='20'
                          viewBox='0 0 21 20'
                          fill='none'
                          xmlns='http://www.w3.org/2000/svg'
                        >
                          <path
                            d='M2.0415 4.16699C2.0415 3.82181 2.32133 3.54199 2.6665 3.54199H17.6665C18.0117 3.54199 18.2915 3.82181 18.2915 4.16699C18.2915 4.51217 18.0117 4.79199 17.6665 4.79199H2.6665C2.32133 4.79199 2.0415 4.51217 2.0415 4.16699Z'
                            fill='#132D6B'
                          />
                          <path
                            d='M2.0415 10.0003C2.0415 9.65515 2.32133 9.37533 2.6665 9.37533H12.6665C13.0117 9.37533 13.2915 9.65515 13.2915 10.0003C13.2915 10.3455 13.0117 10.6253 12.6665 10.6253H2.6665C2.32133 10.6253 2.0415 10.3455 2.0415 10.0003Z'
                            fill='#132D6B'
                          />
                          <path
                            d='M2.6665 15.2087C2.32133 15.2087 2.0415 15.4885 2.0415 15.8337C2.0415 16.1788 2.32133 16.4587 2.6665 16.4587H14.3332C14.6783 16.4587 14.9582 16.1788 14.9582 15.8337C14.9582 15.4885 14.6783 15.2087 14.3332 15.2087H2.6665Z'
                            fill='#132D6B'
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => setTextAlign('right')}
                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                          // activeObject?.textAlign === 'right' ? 'bg-[#EAF0FF]' : ''
                          activeObject?.textAlign === 'right' &&
                          canvas?.getActiveObject() === activeObject
                            ? 'bg-[#EAF0FF]'
                            : ''
                        }`}
                      >
                        <svg
                          width='21'
                          height='20'
                          viewBox='0 0 21 20'
                          fill='none'
                          xmlns='http://www.w3.org/2000/svg'
                        >
                          <path
                            d='M2.0415 4.16699C2.0415 3.82181 2.32133 3.54199 2.6665 3.54199H17.6665C18.0117 3.54199 18.2915 3.82181 18.2915 4.16699C18.2915 4.51217 18.0117 4.79199 17.6665 4.79199H2.6665C2.32133 4.79199 2.0415 4.51217 2.0415 4.16699Z'
                            fill='#132D6B'
                          />
                          <path
                            d='M2.0415 10.0003C2.0415 9.65515 2.32133 9.37533 2.6665 9.37533H12.6665C13.0117 9.37533 13.2915 9.65515 13.2915 10.0003C13.2915 10.3455 13.0117 10.6253 12.6665 10.6253H2.6665C2.32133 10.6253 2.0415 10.3455 2.0415 10.0003Z'
                            fill='#132D6B'
                          />
                          <path
                            d='M2.6665 15.2087C2.32133 15.2087 2.0415 15.4885 2.0415 15.8337C2.0415 16.1788 2.32133 16.4587 2.6665 16.4587H14.3332C14.6783 16.4587 14.9582 16.1788 14.9582 15.8337C14.9582 15.4885 14.6783 15.2087 14.3332 15.2087H2.6665Z'
                            fill='#132D6B'
                          />
                        </svg>
                      </button>
                    </div>

                    {/* List Controls */}
                    <div className='flex flex-1 items-center justify-between gap-0 rounded-lg border border-gray-200'>
                      <button
                        onClick={() => setListStyle('number')}
                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${activeObject?.listStyle === 'number' ? 'bg-[#EAF0FF]' : ''}`}
                      >
                        <svg
                          width='18'
                          height='17'
                          viewBox='0 0 18 17'
                          fill='none'
                          xmlns='http://www.w3.org/2000/svg'
                        >
                          <path
                            d='M2.6192 4.04096V0.101562H1.83632L0.861091 0.719017V1.45765L1.76323 0.892134H1.78631V4.04096H2.6192Z'
                            fill='#363538'
                          />
                          <path
                            d='M6.41936 3.20763L16.4194 3.20762C16.7645 3.20762 17.0444 2.9278 17.0444 2.58262C17.0444 2.23745 16.7645 1.95762 16.4194 1.95762L6.41936 1.95763C6.07418 1.95763 5.79436 2.23745 5.79436 2.58262C5.79436 2.9278 6.07418 3.20763 6.41936 3.20763Z'
                            fill='#363538'
                          />
                          <path
                            d='M6.41936 9.04096L16.4194 9.04096C16.7645 9.04096 17.0444 8.76113 17.0444 8.41596C17.0444 8.07078 16.7645 7.79096 16.4194 7.79096L6.41936 7.79096C6.07418 7.79096 5.79436 8.07078 5.79436 8.41596C5.79436 8.76114 6.07418 9.04096 6.41936 9.04096Z'
                            fill='#363538'
                          />
                          <path
                            d='M16.4194 14.8743L6.41936 14.8743C6.07418 14.8743 5.79436 14.5945 5.79436 14.2493C5.79436 13.9041 6.07418 13.6243 6.41936 13.6243L16.4194 13.6243C16.7645 13.6243 17.0444 13.9041 17.0444 14.2493C17.0444 14.5945 16.7645 14.8743 16.4194 14.8743Z'
                            fill='#363538'
                          />
                          <path
                            d='M0.488666 9.87429V9.27415L1.89092 7.97576C2.01018 7.86035 2.1102 7.75648 2.19099 7.66415C2.27306 7.57182 2.33526 7.48142 2.37757 7.39293C2.41989 7.30317 2.44105 7.20635 2.44105 7.10248C2.44105 6.98707 2.41476 6.88769 2.36219 6.80433C2.30961 6.7197 2.2378 6.65494 2.14675 6.61006C2.0557 6.56389 1.95247 6.54081 1.83706 6.54081C1.71652 6.54081 1.61137 6.56517 1.5216 6.6139C1.43184 6.66263 1.36259 6.73252 1.31386 6.82357C1.26513 6.91462 1.24077 7.02297 1.24077 7.14864H0.450195C0.450195 6.89089 0.508543 6.66712 0.625237 6.47733C0.741931 6.28754 0.905431 6.14071 1.11574 6.03684C1.32604 5.93297 1.56841 5.88104 1.84283 5.88104C2.12495 5.88104 2.37052 5.93105 2.57955 6.03107C2.78985 6.12981 2.95335 6.26703 3.07005 6.44271C3.18674 6.61839 3.24509 6.81972 3.24509 7.0467C3.24509 7.19545 3.21559 7.34228 3.15661 7.48719C3.0989 7.63209 2.99567 7.79303 2.84692 7.96999C2.69816 8.14568 2.4885 8.35662 2.21792 8.60284L1.64279 9.16643V9.19336H3.29702V9.87429H0.488666Z'
                            fill='#363538'
                          />
                          <path
                            d='M1.17729 16.03C1.4017 16.1288 1.65753 16.1782 1.94478 16.1782C2.23972 16.1782 2.50132 16.1281 2.72958 16.0281C2.95784 15.9281 3.13673 15.7909 3.26625 15.6165C3.39705 15.4421 3.46181 15.2427 3.46052 15.0183C3.46181 14.7733 3.38615 14.5694 3.23355 14.4066C3.08223 14.2424 2.86166 14.1418 2.57185 14.1046V14.0738C2.79242 14.0341 2.9713 13.9404 3.10852 13.793C3.24701 13.6455 3.31562 13.4615 3.31433 13.2409C3.31562 13.0332 3.25919 12.846 3.14506 12.6792C3.03222 12.5113 2.87385 12.3779 2.66995 12.2792C2.46606 12.1804 2.22818 12.131 1.95632 12.131C1.68703 12.131 1.4453 12.1804 1.23115 12.2792C1.01828 12.3766 0.849008 12.5119 0.723337 12.685C0.597666 12.8581 0.532907 13.0582 0.52906 13.2852H1.32733C1.33117 13.1851 1.36131 13.0979 1.41773 13.0236C1.47416 12.9492 1.54917 12.8921 1.64279 12.8524C1.7364 12.8113 1.83963 12.7908 1.95247 12.7908C2.06404 12.7908 2.1615 12.812 2.24485 12.8543C2.32949 12.8966 2.39489 12.9556 2.44105 13.0313C2.4885 13.1056 2.51222 13.1922 2.51222 13.2909C2.51222 13.3948 2.48529 13.4858 2.43143 13.5641C2.37757 13.641 2.30192 13.7013 2.20446 
                       13.7449C2.10828 13.7885 1.99736 13.8103 1.87169 13.8103H1.50429V14.422H1.87169C2.02044 14.422 2.14867 14.445 2.25639 14.4912C2.36539 14.5374 2.44875 14.6015 2.50645 14.6836C2.56544 14.7644 2.59493 14.8573 2.59493 14.9625C2.59493 15.0663 2.56736 15.158 2.51222 15.2375C2.45708 15.317 2.38078 15.3792 2.28332 15.4241C2.18586 15.469 2.07366 15.4914 1.9467 15.4914C1.82488 15.4914 1.71524 15.4716 1.61778 15.4318C1.52032 15.3921 1.4421 15.3363 1.38311 15.2645C1.3254 15.1914 1.29398 15.1067 1.28886 15.0106H0.450195C0.454042 15.2401 0.520084 15.4427 0.648319 15.6184C0.777837 15.7928 0.954161 15.93 1.17729 16.03Z'
                            fill='#363538'
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => setListStyle('bullet')}
                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${activeObject?.listStyle === 'bullet' ? 'bg-[#EAF0FF]' : ''}`}
                      >
                        <svg
                          width='21'
                          height='20'
                          viewBox='0 0 21 20'
                          fill='none'
                          xmlns='http://www.w3.org/2000/svg'
                        >
                          <path
                            d='M3.48324 5.62467C4.28865 5.62467 4.94157 4.97176 4.94157 4.16634C4.94157 3.36093 4.28865 2.70801 3.48324 2.70801C2.67782 2.70801 2.0249 3.36093 2.0249 4.16634C2.0249 4.97176 2.67782 5.62467 3.48324 5.62467Z'
                            fill='#363538'
                          />
                          <path
                            d='M7.85824 4.79134L17.8582 4.79134C18.2034 4.79134 18.4832 4.51152 18.4832 4.16634C18.4832 3.82116 18.2034 3.54134 17.8582 3.54134L7.85824 3.54134C7.51306 3.54134 7.23324 3.82117 7.23324 4.16634C7.23324 4.51152 7.51306 4.79134 7.85824 4.79134Z'
                            fill='#363538'
                          />
                          <path
                            d='M7.85824 10.6247L17.8582 10.6247C18.2034 10.6247 18.4832 10.3449 18.4832 9.99967C18.4832 9.6545 18.2034 9.37467 17.8582 9.37467L7.85824 9.37468C7.51306 9.37468 7.23324 9.6545 7.23324 9.99967C7.23324 10.3449 7.51306 10.6247 7.85824 10.6247Z'
                            fill='#363538'
                          />
                          <path
                            d='M17.8582 16.458L7.85824 16.458C7.51306 16.458 7.23324 16.1782 7.23324 15.833C7.23324 15.4878 7.51306 15.208 7.85824 15.208L17.8582 15.208C18.2034 15.208 18.4832 15.4878 18.4832 15.833C18.4832 16.1782 18.2034 16.458 17.8582 16.458Z'
                            fill='#363538'
                          />
                          <path
                            d='M4.94157 15.833C4.94157 16.6384 4.28865 17.2913 3.48324 17.2913C2.67782 17.2913 2.0249 16.6384 2.0249 15.833C2.0249 15.0276 2.67782 14.3747 3.48324 14.3747C4.28865 14.3747 4.94157 15.0276 4.94157 15.833Z'
                            fill='#363538'
                          />
                          <path
                            d='M3.48324 11.458C4.28865 11.458 4.94157 10.8051 4.94157 9.99967C4.94157 9.19426 4.28865 8.54134 3.48324 8.54134C2.67782 8.54134 2.0249 9.19426 2.0249 9.99967C2.0249 10.8051 2.67782 11.458 3.48324 11.458Z'
                            fill='#363538'
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Color Picker */}
                  <div className='flex h-[40px] w-[294px] items-center justify-between rounded-[8px] border border-gray-200 px-1'>
                    <div className='flex items-center gap-2 pl-[4px]'>
                      <input
                        type='color'
                        value={textColor}
                        onChange={e => handleTextColor(e.target.value)}
                        className='h-6 w-6 cursor-pointer rounded-lg'
                      />
                      <input
                        type='text'
                        value={textColor}
                        className='border-none bg-transparent text-sm outline-none'
                        onChange={e => handleTextColor(e.target.value)}
                      />
                    </div>
                    <div className='flex items-center gap-2'>
                      <div className='h-5 w-[1px] bg-gray-200'></div>
                      <span className='pr-2 text-sm font-medium'>100%</span>
                    </div>
                  </div>

                  <div className='absolute bottom-6 left-4 right-4'>
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className='w-full rounded-lg bg-[#2E6CFF] py-2.5 text-white hover:bg-[#2E6CFF]/90'
                    >
                      Place it
                    </button>
                  </div>
                </div>
              )}

              {isSettingsModalOpen && (
                <div className='absolute left-[128px] top-[164px] h-[356px] w-[323px] rounded-[8px] bg-white px-4 pb-6 pt-3 shadow-lg'>
                  {/* Header with close button */}
                  <div className='flex justify-end'>
                    <button
                      onClick={() => setIsSettingsModalOpen(false)}
                      className='self-end bg-[#F4F5F6] p-4'
                    >
                      <svg
                        width='14'
                        height='14'
                        viewBox='0 0 14 14'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M0.46967 0.46967C0.762563 0.176777 1.23744 0.176777 1.53033 0.46967L7 5.93934L12.4697 0.46967C12.7626 0.176777 13.2374 0.176777 13.5303 0.46967C13.8232 0.762563 13.8232 1.23744 13.5303 1.53033L8.06066 7L13.5303 12.4697C13.8232 12.7626 13.8232 13.2374 13.5303 13.5303C13.2374 13.8232 12.7626 13.8232 12.4697 13.5303L7 8.06066L1.53033 13.5303C1.23744 13.8232 0.762563 13.8232 0.46967 13.5303C0.176777 13.2374 0.176777 12.7626 0.46967 12.4697L5.93934 7L0.46967 1.53033C0.176777 1.23744 0.176777 0.762563 0.46967 0.46967Z'
                          fill='#363538'
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Info Section */}
                  <div className='relative'>
                    <div className='my-4 flex h-[80px] w-[291px] items-center rounded-[16px] bg-[#F6F6F6]'>
                      <div className='h-[80px] w-[80px]'>
                        <Image
                          src='/images/Settings-icon.png'
                          alt='Settings'
                          width={80}
                          height={80}
                          className='h-full w-full rounded-l-[16px] object-cover'
                        />
                      </div>
                      <div className='px-3'>
                        <h3 className='text-base font-semibold text-black'>
                          Settings
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Input Fields */}
                  <div className='w-full space-y-4'>
                    <div>
                      <label className='mb-2 block text-sm font-medium text-gray-700'>
                        Assign a clear, descriptive name to easily identify this
                        image.
                      </label>
                      <input
                        type='text'
                        placeholder='Ex. My text...'
                        value={imageName}
                        onChange={e => setImageName(e.target.value)}
                        className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none'
                      />
                    </div>
                    <div>
                      <label className='mb-2 block text-sm font-medium text-gray-700'>
                        Provide alternative text describing the image for
                        accessibility and SEO purposes.
                      </label>
                      <input
                        type='text'
                        placeholder='Ex. My text...'
                        value={imageAltText}
                        onChange={e => setImageAltText(e.target.value)}
                        className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none'
                      />
                    </div>
                  </div>
                </div>
              )}

              {isCancelImageModalOpen && (
                <CancelImageModal
                  // type={deleteType}
                  onClose={() => setIsCancelImageModalOpen(false)}
                  onSubmit={() => {
                    setIsCancelImageModalOpen(false)
                  }}
                  title='Are you sure you want to close editing mode without saving?'
                  confirmLabel='Once you will close editing mode, you can back for image generations'
                />
              )}
            </div>
          </div>
        )}

        {!isEditOpen && (
          <div className='w-full px-8 pt-8'>
            {/* <ImageEditorWrapper /> */}
            {galleryImagesLoading && (
              <div className='flex h-[260px] w-full items-center justify-center py-8'>
                <MainLoader />
              </div>
            )}

            {!galleryImagesLoading && galleryImages.length <= 0 && (
              <div className='mt-[200px] flex flex-col items-center justify-center text-center'>
                <Image
                  src='/images/walter-icon-orange.svg'
                  alt='Your creations will appear here'
                  width={40}
                  height={40}
                />
                <p className='mt-4 text-xl font-semibold text-white'>
                  Your creations will appear here
                </p>
                <p className='mt-2 text-base text-[#9A9A9A]'>
                  Start creating amazing images with your words
                </p>
              </div>
            )}
            {!galleryImagesLoading && galleryImages.length > 0 && (
              <>
                <div className='mt-4 grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                  {galleryImages.map(image => (
                    <div key={image?.id} className='w-full'>
                      <div
                        className='group relative aspect-square cursor-pointer overflow-hidden rounded-lg bg-[#FBFBFB]'
                        onClick={() => setSelectedImage(image)}
                      >
                        <Image
                          src={image?.url}
                          alt={image?.title}
                          fill
                          className='object-cover transition-transform group-hover:scale-105'
                        />

                        {/* Icons overlay */}
                        <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 transition-opacity'>
                          <div className='flex items-center justify-between'>
                            <button
                              onClick={e => {
                                e.stopPropagation()
                                handleDownloadImage(image.url)
                              }}
                              className='p-2 text-white hover:text-gray-200'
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
                                  fill='currentColor'
                                />
                                <path
                                  d='M2.5 10C2.5 9.17157 3.17157 8.5 4 8.5C4.27614 8.5 4.5 8.27614 4.5 8C4.5 7.72386 4.27614 7.5 4 7.5C2.61929 7.5 1.5 8.61929 1.5 10V11.3333C1.5 13.0822 2.91777 14.5 4.66667 14.5H11.3333C13.0822 14.5 14.5 13.0822 14.5 11.3333V10C14.5 8.61929 13.3807 7.5 12 7.5C11.7239 7.5 11.5 7.72386 11.5 8C11.5 8.27614 11.7239 8.5 12 8.5C12.8284 8.5 13.5 9.17157 13.5 10V11.3333C13.5 12.53 12.53 13.5 11.3333 13.5H4.66667C3.47005 13.5 2.5 12.53 2.5 11.3333V10Z'
                                  fill='currentColor'
                                />
                              </svg>
                            </button>
                            <div className='flex gap-1'>
                              <button
                                onClick={e => {
                                  e.stopPropagation()
                                  // handleEditImage(image.url);

                                  handleEdit(image.url)
                                }}
                                className='p-2 text-white hover:text-gray-200'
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
                                    fill='currentColor'
                                  />
                                  <path
                                    d='M8 12.8336C7.72386 12.8336 7.5 13.0574 7.5 13.3336C7.5 13.6097 7.72386 13.8336 8 13.8336H12.6667C12.9428 13.8336 13.1667 13.6097 13.1667 13.3336C13.1667 13.0574 12.9428 12.8336 12.6667 12.8336H8Z'
                                    fill='currentColor'
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
        {/* <div className='flex flex-1 items-center justify-center'>
     <div className='flex flex-col items-center justify-center text-center'>
       <Image
         src='/images/walter-icon-orange.svg'
         alt='Your creations will appear here'
         width={40}
         height={40}
       />
       <p className='mt-4 text-xl font-semibold text-white'>
         Your creations will appear here
       </p>
       <p className='mt-2 text-base text-[#9A9A9A]'>
         Start creating amazing images with your words
       </p>
     </div> */}
      </div>
    </div>
  )
}

export default function GenerateImage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SettingsProvider>
        <GenerateImageComponent />
      </SettingsProvider>
    </Suspense>
  )
}