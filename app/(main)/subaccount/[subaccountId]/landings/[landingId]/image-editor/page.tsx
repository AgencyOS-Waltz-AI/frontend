'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import {
  Figtree,
  Inter,
  Roboto,
  Lato,
  Open_Sans,
  Poppins,
  Montserrat,
  Playfair_Display,
  Raleway
} from 'next/font/google'
import * as fabric from 'fabric'
import { useRouter, useSearchParams } from 'next/navigation'
import { useImageAssets } from '@/hooks/business-logic-hooks/useImageAssets'
import { useToast } from '@/hooks/use-toast'
import { Loader } from 'lucide-react'
import { EmailCredits1, getEmailsMyUsage } from '@/lib/email-services'
import { useSettings } from '@/context/settings-context/SettingsContext'

import { useSettingsActions } from '@/context/settings-context/actions'
import { SettingsProvider } from '@/context/settings-context/SettingsContext'

const figtree = Figtree({ subsets: ['latin'] })
const inter = Inter({ subsets: ['latin'] })
const roboto = Roboto({ weight: ['400', '700'], subsets: ['latin'] })
const lato = Lato({ weight: ['400', '700'], subsets: ['latin'] })
const openSans = Open_Sans({ subsets: ['latin'] })
const poppins = Poppins({ weight: ['400', '500', '600'], subsets: ['latin'] })
const montserrat = Montserrat({ subsets: ['latin'] })
const playfairDisplay = Playfair_Display({ subsets: ['latin'] })
const raleway = Raleway({ subsets: ['latin'] })

interface TextObjectData {
  text: string
  [key: string]: string | number | boolean | object
}

interface CropRect extends fabric.Rect {
  data?: { type: string }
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
interface CropRect extends fabric.Rect {
  data?: { type: string }
}

const DELETE_ICON = document.createElement('img')
DELETE_ICON.src =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'%3E%3C/circle%3E%3Cline x1='15' y1='9' x2='9' y2='15'%3E%3C/line%3E%3Cline x1='9' y1='9' x2='15' y2='15'%3E%3C/line%3E%3C/svg%3E"

const ImageEditor = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeOption, setActiveOption] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null)
  const [undoStack, setUndoStack] = useState<string[]>([])
  const [redoStack, setRedoStack] = useState<string[]>([])
  const [backgroundImage, setBackgroundImage] = useState<fabric.Image | null>(
    null
  )
  const [isCropMode, setIsCropMode] = useState(false)
  const [activeObject, setActiveObject] = useState<CustomIText | null>(null)
  const [textColor, setTextColor] = useState('#101919')
  const [maskCanvas, setMaskCanvas] = useState<fabric.Canvas | null>(null)
  const [brushSize, setBrushSize] = useState(20)
  const [isAIBrushMode, setIsAIBrushMode] = useState(false)
  const [isAIReplaceMode, setIsAIReplaceMode] = useState(false)
  const [replaceText, setReplaceText] = useState('')
  const [originalImageUrl, setOriginalImageUrl] = useState<string>('')
  const [modifiedImage, setModifiedImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isCanvasLoading, setIsCanvasLoading] = useState(false)
  const maskCanvasRef = useRef<HTMLCanvasElement>(null)
  const [isSaving, setIsSaving] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const imageUrl = searchParams.get('imageUrl')
  const [imageDimensions, setImageDimensions] =
    useState<ImageDimensions | null>(null)
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false)
  const [imageName, setImageName] = useState('')
  const [imageAltText, setImageAltText] = useState('')

  const sidebarOptions = [
    {
      id: 'crop',
      label: 'Crop',
      icon: '/images/CropImage.svg'
    },
    {
      id: 'ai-brush',
      label: 'AI Brush ',
      icon: '/images/AIBrush.svg'
    },
    {
      id: 'ai-replace',
      label: 'AI Replace',
      icon: '/images/AIReplaceText.svg'
    },
    {
      id: 'add-text',
      label: 'Add Text',
      icon: '/images/AddText.svg'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: '/images/Settings.svg'
    }
  ]

  const { replaceTextInImage, removeObjectFromImage, handleUploadImage } =
    useImageAssets()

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

  // When setting activeObject, use type assertion
  const [activeListStyle, setActiveListStyle] = useState('bullet') // Or 'number' by default

  const setListStyle = (style: 'bullet' | 'number') => {
    if (!canvas) return
    const activeObj = canvas.getActiveObject() as CustomIText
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
    if (!canvasRef.current || !imageUrl) return

    const initCanvas = async () => {
      try {
        if (canvas) {
          canvas.dispose()
          setCanvas(null)
        }

        // Get original image dimensions
        const dimensions = await getImageDimensions(imageUrl)

        // Calculate maximum available space (accounting for padding and sidebar)
        const maxWidth = window.innerWidth - 160 // 120px sidebar + 40px padding
        const maxHeight = window.innerHeight - 120 // navbar + padding

        // Calculate scaled dimensions while maintaining aspect ratio
        const { width, height, scale } = calculateAspectRatioFit(
          dimensions.width,
          dimensions.height,
          maxWidth,
          maxHeight
        )

        // Store both original and scaled dimensions
        setImageDimensions({
          original: dimensions,
          scaled: { width, height },
          scale
        })

        // Initialize main canvas with scaled dimensions
        const newCanvas = new fabric.Canvas(canvasRef.current!, {
          width,
          height,
          backgroundColor: 'transparent'
        })

        const img = new window.Image() as HTMLImageElement
        img.crossOrigin = 'anonymous'
        img.src = imageUrl

        img.onload = () => {
          const fabricImage = new fabric.Image(img, {
            scaleX: scale,
            scaleY: scale,
            left: 0,
            top: 0,
            selectable: false,
            evented: false
          })

          newCanvas.set('backgroundImage', fabricImage)
          newCanvas.renderAll()
          setBackgroundImage(fabricImage)
          setOriginalImageUrl(imageUrl)
          saveCanvasState()
        }

        setCanvas(newCanvas)
        setIsCanvasLoading(false)
      } catch (error) {
        console.error('Error initializing canvas:', error)
        setIsCanvasLoading(false)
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
  }, [imageUrl])

  const setupMaskCanvas = () => {
    if (
      !maskCanvasRef.current ||
      !canvas ||
      !backgroundImage ||
      !imageDimensions
    )
      return

    if (maskCanvas) {
      maskCanvas.dispose()
      setMaskCanvas(null)
    }

    // Create mask canvas with original dimensions for accuracy
    const newMaskCanvas = new fabric.Canvas(maskCanvasRef.current, {
      width: imageDimensions.original.width,
      height: imageDimensions.original.height,
      isDrawingMode: true,
      backgroundColor: 'black'
    })

    // Setup brushes with proper scaling
    const scaledBrushSize = brushSize / imageDimensions.scale

    const maskBrush = new fabric.PencilBrush(newMaskCanvas)
    maskBrush.color = 'white'
    maskBrush.width = scaledBrushSize
    newMaskCanvas.freeDrawingBrush = maskBrush

    // Setup main canvas brush
    canvas.isDrawingMode = true
    const mainBrush = new fabric.PencilBrush(canvas)
    mainBrush.color = '#D1050F80'
    mainBrush.width = brushSize
    canvas.freeDrawingBrush = mainBrush

    // Sync strokes between canvases with proper scaling
    canvas.on('path:created', e => {
      const path = e.path as fabric.Path
      if (path && newMaskCanvas) {
        const maskPath = new fabric.Path(path.path, {
          stroke: 'white',
          strokeWidth: path.strokeWidth / imageDimensions.scale,
          fill: undefined,
          left: path.left! / imageDimensions.scale,
          top: path.top! / imageDimensions.scale,
          scaleX: path.scaleX! / imageDimensions.scale,
          scaleY: path.scaleY! / imageDimensions.scale,
          selectable: false,
          evented: false
        })

        newMaskCanvas.add(maskPath)
        newMaskCanvas.renderAll()
      }
    })

    setMaskCanvas(newMaskCanvas)
  }

  const saveCanvasState = () => {
    if (!canvas) return
    const objects = canvas.getObjects()
    const state: CanvasState = {
      objects: objects.map(obj => obj.toJSON()),
      backgroundImage: canvas.backgroundImage as fabric.Image
    }
    setUndoStack(prev => [...prev, JSON.stringify(state)])
    setRedoStack([])
  }

  // const handleUndo = () => {
  //   if (!canvas || undoStack.length === 0) return

  //   // Save current state for redo
  //   const currentObjects = canvas.getObjects()
  //   const currentState = {
  //     objects: currentObjects.map(obj => obj.toJSON())
  //   }
  //   setRedoStack(prev => [...prev, JSON.stringify(currentState)])

  //   // Load previous state
  //   const previousState = JSON.parse(undoStack[undoStack.length - 1])
  //   setUndoStack(prev => prev.slice(0, -1))

  //   // Clear canvas and reload objects
  //   canvas.remove(...canvas.getObjects())

  //   if (backgroundImage) {
  //     canvas.set('backgroundImage', backgroundImage)
  //   }

  //   previousState.objects.forEach((objData: TextObjectData) => {
  //     const text = new fabric.IText(objData.text, {
  //       left: objData.left as number,
  //       top: objData.top as number,
  //       fontSize: objData.fontSize as number,
  //       fontFamily: objData.fontFamily as string,
  //       fill: objData.fill as string,
  //       textAlign: objData.textAlign as string,
  //       originX: objData.originX as 'center' | 'left' | 'right',
  //       originY: objData.originY as 'center' | 'top' | 'bottom'
  //     })
  //     canvas.add(text)
  //   })

  //   canvas.renderAll()
  // }

  const handleUndo = () => {
    if (!canvas || undoStack.length === 0) return

    try {
      // Save current state for redo
      const currentObjects = canvas.getObjects()
      const currentState = {
        objects: currentObjects.map(obj => obj.toJSON()),
        backgroundImage: canvas.backgroundImage
          ? {
              src: (canvas.backgroundImage as fabric.Image).getSrc(),
              ...canvas.backgroundImage.toObject()
            }
          : null,
        modifiedImage: modifiedImage // Store current modifiedImage
      }
      setRedoStack(prev => [...prev, JSON.stringify(currentState)])

      // Load previous state
      const previousState = JSON.parse(undoStack[undoStack.length - 1])
      setUndoStack(prev => prev.slice(0, -1))

      // Clear canvas and reload objects
      canvas.remove(...canvas.getObjects())

      if (previousState.backgroundImage && previousState.backgroundImage.src) {
        let imgSrc = previousState.backgroundImage.src
        if (imgSrc.startsWith('blob:')) {
          imgSrc = previousState.modifiedImage || originalImageUrl
        }

        const imgElement = document.createElement('img')
        imgElement.crossOrigin = 'anonymous'
        imgElement.src = imgSrc
        imgElement.onload = () => {
          const fabricImage = new fabric.Image(imgElement, {
            ...previousState.backgroundImage,
            selectable: false,
            evented: false
          })

          canvas.set('backgroundImage', fabricImage)
          setBackgroundImage(fabricImage)

          // Restore text objects if they exist
          if (previousState.objects && Array.isArray(previousState.objects)) {
            previousState.objects.forEach((objData: TextObjectData) => {
              if (objData.type === 'i-text' && objData.text) {
                const text = new fabric.IText(objData.text, {
                  left: objData.left as number,
                  top: objData.top as number,
                  fontSize: objData.fontSize as number,
                  fontFamily: objData.fontFamily as string,
                  fill: objData.fill as string,
                  textAlign: objData.textAlign as string,
                  originX: objData.originX as 'center' | 'left' | 'right',
                  originY: objData.originY as 'center' | 'top' | 'bottom'
                })
                canvas.add(text)
              }
            })
          }

          canvas.renderAll()

          // Restore the modifiedImage from the previous state
          setModifiedImage(previousState.modifiedImage || null)
        }
      }
    } catch (error) {
      console.error('Error during undo:', error)
      toast({
        title: 'Error',
        description: 'Failed to undo changes',
        variant: 'destructive'
      })
    }
  }

  const saveCanvasStateForUndo = () => {
    if (!canvas) return

    try {
      const currentState = {
        objects: canvas.getObjects().map(obj => obj.toJSON()),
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

  const handleRedo = () => {
    if (!canvas || redoStack.length === 0) return

    try {
      // Save current state for undo
      const currentState = {
        objects: canvas.getObjects().map(obj => obj.toJSON()),
        backgroundImage: canvas.backgroundImage
          ? {
              src: (canvas.backgroundImage as fabric.Image).getSrc(),
              ...canvas.backgroundImage.toObject()
            }
          : null,
        modifiedImage: modifiedImage // Store current modifiedImage
      }
      setUndoStack(prev => [...prev, JSON.stringify(currentState)])

      // Get next state from redo stack
      const nextState = JSON.parse(redoStack[redoStack.length - 1])
      setRedoStack(prev => prev.slice(0, -1))

      // Clear canvas
      canvas.remove(...canvas.getObjects())

      if (nextState.backgroundImage && nextState.backgroundImage.src) {
        let imgSrc = nextState.backgroundImage.src
        if (imgSrc.startsWith('blob:')) {
          imgSrc = nextState.modifiedImage || originalImageUrl
        }

        const imgElement = document.createElement('img')
        imgElement.crossOrigin = 'anonymous'
        imgElement.src = imgSrc

        imgElement.onload = () => {
          const fabricImage = new fabric.Image(imgElement, {
            scaleX: nextState.backgroundImage.scaleX,
            scaleY: nextState.backgroundImage.scaleY,
            left: nextState.backgroundImage.left,
            top: nextState.backgroundImage.top,
            selectable: false,
            evented: false
          })

          canvas.set('backgroundImage', fabricImage)
          setBackgroundImage(fabricImage)
          setModifiedImage(nextState.modifiedImage || null)
          restoreTextObjects()
        }
      } else {
        // If no background image in next state, use current background
        if (backgroundImage) {
          canvas.set('backgroundImage', backgroundImage)
        }
        restoreTextObjects()
      }

      function restoreTextObjects() {
        if (!canvas) return

        // Restore text objects if they exist
        if (nextState.objects && Array.isArray(nextState.objects)) {
          nextState.objects.forEach((objData: TextObjectData) => {
            if (objData.type === 'i-text' && objData.text) {
              const text = new fabric.IText(objData.text, {
                left: objData.left as number,
                top: objData.top as number,
                fontSize: objData.fontSize as number,
                fontFamily: objData.fontFamily as string,
                fill: objData.fill as string,
                textAlign: objData.textAlign as string,
                originX: objData.originX as 'center' | 'left' | 'right',
                originY: objData.originY as 'center' | 'top' | 'bottom'
              })
              canvas.add(text)
            }
          })
        }
        canvas.renderAll()
      }
    } catch (error) {
      console.error('Error during redo:', error)
      toast({
        title: 'Error',
        description: 'Failed to redo changes',
        variant: 'destructive'
      })
    }
  }

  // const handleRedo = () => {
  //   if (!canvas || redoStack.length === 0) return

  //   // Save current state for undo
  //   const currentObjects = canvas.getObjects()
  //   const currentState = {
  //     objects: currentObjects.map(obj => obj.toJSON())
  //   }
  //   setUndoStack(prev => [...prev, JSON.stringify(currentState)])

  //   // Load next state
  //   const nextState = JSON.parse(redoStack[redoStack.length - 1])
  //   setRedoStack(prev => prev.slice(0, -1))

  //   // Clear canvas and reload objects
  //   canvas.remove(...canvas.getObjects())

  //   if (backgroundImage) {
  //     canvas.set('backgroundImage', backgroundImage)
  //   }

  //   nextState?.objects?.forEach((objData: TextObjectData) => {
  //     const text = new fabric.IText(objData.text, {
  //       left: objData.left as number,
  //       top: objData.top as number,
  //       fontSize: objData.fontSize as number,
  //       fontFamily: objData.fontFamily as string,
  //       fill: objData.fill as string,
  //       textAlign: objData.textAlign as string,
  //       originX: objData.originX as 'center' | 'left' | 'right',
  //       originY: objData.originY as 'center' | 'top' | 'bottom'
  //     })
  //     canvas.add(text)
  //   })

  //   canvas.renderAll()
  // }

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
  const [loading, setLoading] = useState(true)
  const [emailCredits, setEmailCredits] = useState<EmailCredits1 | null>(null)
  const [showComingSoonModal, setShowComingSoonModal] = useState(false)
  const { settingsState } = useSettings()
  const { fetchUserUsage } = useSettingsActions()
  const { data: usageData } = settingsState.userUsage

  useEffect(() => {
    fetchUserUsage()
  }, [])

  console.log('usage data is as ', settingsState.userUsage)

  const imageGenerationQuota = usageData?.quotas?.imageGeneration
  const imageEditingQuota = usageData?.quotas?.imageEditing
  const isImageGenerationLimitReached =
    imageGenerationQuota && imageGenerationQuota.remaining <= 0
  const isImageEditingLimitReached =
    imageEditingQuota && imageEditingQuota.remaining <= 0

  console.log(
    'image data is as ',

    usageData,
    imageEditingQuota,
    imageGenerationQuota,
    isImageEditingLimitReached,
    isImageGenerationLimitReached
  )

  useEffect(() => {
    // const fetchEmailCredits = async () => {
    //   setLoading(true)
    //   try {
    //     const credits = await getEmailsMyUsage()
    //     if (credits) {
    //       setEmailCredits(credits as unknown as EmailCredits1)
    //     } else {
    //       toast({
    //         title: 'Error',
    //         description: 'Failed to load email usage data',
    //         variant: 'destructive'
    //       })
    //     }
    //   } catch (error) {
    //     console.error('Error fetching email credits:', error)
    //     toast({
    //       title: 'Error',
    //       description: 'Failed to load email usage data',
    //       variant: 'destructive'
    //     })
    //   } finally {
    //     setLoading(false)
    //   }
    // }
    fetchUserUsage()

    // fetchEmailCredits()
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

    canvas.on('selection:cleared', () => setActiveObject(null))

    return () => {
      canvas.off('selection:created')
      canvas.off('selection:updated')
      canvas.off('selection:cleared')
    }
  }, [canvas])

  const handleAddText = (): void => {
    if (!canvas) return
    cleanupPreviousOption()
    saveCanvasStateForUndo()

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
  }

  // Utility function for URL to base64 conversion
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
    try {
      setIsSaving(true)

      const folderName = searchParams.get('folderName')
      const agencyUserId = searchParams.get('agencyUserId')

      if (!folderName || !agencyUserId || !canvas) {
        toast({
          title: 'Error',
          description: 'Missing required parameters',
          variant: 'destructive'
        })
        return
      }

      let finalImageData: string

      if (modifiedImage) {
        // For modified image (from AI operations) with potential text overlays
        const tempCanvas = document.createElement('canvas')
        tempCanvas.width = canvas.width!
        tempCanvas.height = canvas.height!
        const ctx = tempCanvas.getContext('2d')!

        // Draw modified background
        const img = document.createElement('img')
        await new Promise((resolve, reject) => {
          img.onload = resolve
          img.onerror = reject
          img.src = modifiedImage
        })
        ctx.drawImage(img, 0, 0, tempCanvas.width, tempCanvas.height)

        // Add text overlays if any exist
        const objects = canvas.getObjects()
        if (objects.length > 0) {
          const objCanvas = new fabric.Canvas(
            document.createElement('canvas'),
            {
              width: canvas.width,
              height: canvas.height
            }
          )

          for (const obj of objects) {
            const clonedObj = await obj.clone()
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
        // For original image with text overlays
        const bgImage = canvas.backgroundImage as fabric.Image
        if (bgImage) {
          // Convert background image URL to base64
          const base64Background = await urlToBase64(bgImage.getSrc())

          // Create new canvas with base64 image
          const tempCanvas = document.createElement('canvas')
          tempCanvas.width = canvas.width!
          tempCanvas.height = canvas.height!
          const ctx = tempCanvas.getContext('2d')!

          // Draw background
          const img = document.createElement('img')
          await new Promise((resolve, reject) => {
            img.onload = resolve
            img.onerror = reject
            img.src = base64Background
          })
          ctx.drawImage(img, 0, 0, tempCanvas.width, tempCanvas.height)

          // Add text overlays if any exist
          const objects = canvas.getObjects()
          if (objects.length > 0) {
            const objCanvas = new fabric.Canvas(
              document.createElement('canvas'),
              {
                width: canvas.width,
                height: canvas.height
              }
            )

            for (const obj of objects) {
              const clonedObj = await obj.clone()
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

      const response = await handleUploadImage(
        folderName,
        finalImageData,
        agencyUserId,
        {
          image_name: imageName,
          alt_text: imageAltText
        }
      )

      if (response) {
        toast({
          title: 'Success',
          description: 'Image saved successfully',
          duration: 3000
        })
        router.back()
      }
    } catch (error) {
      console.error('Error saving:', error)
      toast({
        title: 'Error',
        description: 'Failed to save image',
        variant: 'destructive'
      })
    } finally {
      setIsSaving(false)
    }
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
      setFontSize(size) // 👈 Update local state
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

  const [textStyles, setTextStyles] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false,
    case: false
  })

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
    }
  }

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
      setTextAlignState(align) // <== add this
    }
  }

  const handleTextColor = (color: string) => {
    if (!canvas) return
    const activeObj = canvas.getActiveObject() as fabric.IText
    if (activeObj && activeObj.isType('i-text')) {
      activeObj.set('fill', color)
      setTextColor(color)
      canvas.renderAll()
    }
  }

  const handleCropClick = () => {
    if (!canvas || !backgroundImage) return

    setIsCropMode(true)
    setActiveOption('crop')

    // Get background image
    const bg = canvas.backgroundImage as fabric.Image
    if (bg) {
      // Create a crop rectangle
      const cropRect = new fabric.Rect({
        left: bg.left || 0,
        top: bg.top || 0,
        width: bg.width! * (bg.scaleX || 1),
        height: bg.height! * (bg.scaleY || 1),
        fill: 'transparent',
        stroke: '#2E6CFF',
        strokeWidth: 2,
        strokeDashArray: [5, 5],
        selectable: true,
        hasControls: true,
        hasBorders: true,
        lockRotation: true,
        cornerColor: '#2E6CFF',
        cornerStyle: 'circle',
        transparentCorners: false,
        cornerSize: 12,
        data: { type: 'cropRect' }
      } as fabric.TOptions<fabric.Rect> & { data: { type: string } })

      // Add the crop rectangle to canvas
      canvas.add(cropRect as unknown as fabric.Object)
      canvas.setActiveObject(cropRect as unknown as fabric.Object)

      // Disable text objects during crop
      canvas.getObjects().forEach(obj => {
        if (obj !== cropRect) {
          obj.set({
            selectable: false,
            evented: false
          })
        }
      })

      canvas.renderAll()
    }
  }

  const applyCrop = () => {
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

  const resizeBase64Image = (
    base64Str: string,
    targetWidth: number,
    targetHeight: number
  ): Promise<string> => {
    return new Promise((resolve, reject) => {
      const img = new window.Image()
      img.crossOrigin = 'anonymous'
      img.src = base64Str

      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = targetWidth
        canvas.height = targetHeight

        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('Failed to get canvas context'))
          return
        }

        // Clear canvas with black background
        ctx.fillStyle = 'black'
        ctx.fillRect(0, 0, targetWidth, targetHeight)

        // Draw image maintaining aspect ratio
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight)

        resolve(canvas.toDataURL('image/png', 1.0))
      }

      img.onerror = () => reject(new Error('Failed to load image'))
    })
  }

  const applyAIBrush = async () => {
    if (!canvas || !maskCanvas || !backgroundImage) return

    try {
      const folderName = searchParams.get('folderName')
      const agencyUserId = searchParams.get('agencyUserId')

      if (!folderName || !agencyUserId) {
        toast({
          title: 'Error',
          description: 'Missing required parameters',
          variant: 'destructive'
        })
        return
      }

      // Get mask image at original resolution
      const maskImageData = maskCanvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 1
      })

      const sourceImageUrl = modifiedImage || originalImageUrl

      const getImgDimesions = await getImageDimensions(sourceImageUrl)

      setIsGenerating(true)
      setIsCanvasLoading(true)

      const resizedMaskData = await resizeBase64Image(
        maskImageData,
        getImgDimesions?.width,
        getImgDimesions?.height
      )

      const response = await removeObjectFromImage(
        sourceImageUrl,
        resizedMaskData,
        agencyUserId,
        // folderName
        'object-removal-masks'
      )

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
      img.src = url

      img.onload = () => {
        const newImgWidth = img.naturalWidth
        const newImgHeight = img.naturalHeight
        const maxWidth = window.innerWidth - 160
        const maxHeight = window.innerHeight - 120

        const {
          width: scaledWidth,
          height: scaledHeight,
          scale
        } = calculateAspectRatioFit(
          newImgWidth,
          newImgHeight,
          maxWidth,
          maxHeight
        )

        canvas.setDimensions({
          width: scaledWidth,
          height: scaledHeight
        })

        setImageDimensions({
          original: { width: newImgWidth, height: newImgHeight },
          scaled: { width: scaledWidth, height: scaledHeight },
          scale
        })

        const currentObjects = canvas.getObjects()
        const currentState = {
          objects: currentObjects.map(obj => obj.toJSON()),
          backgroundImage: canvas.backgroundImage
        }
        setUndoStack(prev => [...prev, JSON.stringify(currentState)])
        setRedoStack([])

        const fabricImage = new fabric.Image(img, {
          scaleX: scale,
          scaleY: scale,
          left: 0,
          top: 0,
          selectable: false,
          evented: false
        })

        canvas.set('backgroundImage', fabricImage)
        canvas.renderAll()
        setBackgroundImage(fabricImage)

        // Reset states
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
      canvas.off('path:created')
      canvas.isDrawingMode = false
      const paths = canvas.getObjects().filter(obj => obj.type === 'path')
      paths.forEach(path => canvas.remove(path))
      canvas.renderAll()
    }

    // Clean up mask canvas
    if (maskCanvas) {
      maskCanvas.dispose()
      setMaskCanvas(null)
    }

    // Reset states
    setIsAIBrushMode(false)
    setIsAIReplaceMode(false)
    setReplaceText('')
    setActiveOption(null)
    setIsModalOpen(false)
  }

  const setupMainCanvas = () => {
    if (!canvas) return

    canvas.isDrawingMode = true
    const mainBrush = new fabric.PencilBrush(canvas)
    mainBrush.color = '#D1050F80' // Semi-transparent red
    mainBrush.width = brushSize
    canvas.freeDrawingBrush = mainBrush
  }

  const handleAIBrushClick = async () => {
    saveCanvasStateForUndo()
    cleanupPreviousOption()
    await cleanupCanvas()
    setIsAIBrushMode(true)
    setActiveOption('ai-brush')

    setupMainCanvas()
    setupMaskCanvas()
  }

  const handleAIReplaceClick = async () => {
    await cleanupCanvas()
    saveCanvasStateForUndo()
    setIsAIReplaceMode(true)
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

  const applyAIReplace = async () => {
    if (!canvas || !maskCanvas || !replaceText) return

    try {
      const folderName = searchParams.get('folderName')
      const agencyUserId = searchParams.get('agencyUserId')
    

      if (!folderName || !agencyUserId) {
        toast({
          title: 'Error',
          description: 'Missing required parameters',
          variant: 'destructive'
        })
        return
      }

      const maskImageData = maskCanvas.toDataURL()

      const sourceImageUrl = modifiedImage || originalImageUrl

      const getImgDimesions = await getImageDimensions(sourceImageUrl)

      const resizedMaskData = await resizeBase64Image(
        maskImageData,
        getImgDimesions?.width,
        getImgDimesions?.height
      )

      setIsGenerating(true)
      setIsCanvasLoading(true)

      const response = await replaceTextInImage(
        sourceImageUrl,
        resizedMaskData,
        replaceText,
        agencyUserId,
        // folderName
        'edit-text-masks'
      )

      // console.log("replaceTextInImage response", response)
      const modifiedImageBlob = new Blob([response], { type: 'image/jpeg' })
      const url = URL.createObjectURL(modifiedImageBlob) // Convert Blob to base64
      const base64Data = await new Promise(resolve => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result)
        reader.readAsDataURL(modifiedImageBlob)
      })

      // console.log("modified base64", base64Data)

      setModifiedImage(base64Data as string)

      // console.log("url==>>", url)

      // Create and load image
      const img = document.createElement('img')
      img.src = url

      // Wait for image to load
      await new Promise((resolve, reject) => {
        img.onload = () => {
          const newImgWidth = img.naturalWidth
          const newImgHeight = img.naturalHeight

          const maxWidth = window.innerWidth - 160
          const maxHeight = window.innerHeight - 120

          const {
            width: scaledWidth,
            height: scaledHeight,
            scale
          } = calculateAspectRatioFit(
            newImgWidth,
            newImgHeight,
            maxWidth,
            maxHeight
          )

          canvas.setDimensions({
            width: scaledWidth,
            height: scaledHeight
          })

          setImageDimensions({
            original: { width: newImgWidth, height: newImgHeight },
            scaled: { width: scaledWidth, height: scaledHeight },
            scale
          })

          const fabricImage = new fabric.Image(img, {
            scaleX: scale,
            scaleY: scale,
            left: 0,
            top: 0,
            selectable: false,
            evented: false
          })

          canvas.set('backgroundImage', fabricImage)
          canvas.renderAll()
          setBackgroundImage(fabricImage)

          // Clean up
          URL.revokeObjectURL(url)
          cleanupCanvas()
          resolve(null)
        }
        img.onerror = () => reject(new Error('Failed to load modified image'))
      })
    } catch (error) {
      console.error('Error replacing text:', error)
    } finally {
      setIsGenerating(false)
      setIsCanvasLoading(false)
    }
  }

  return (
    <div className='flex h-screen w-screen flex-col bg-[#F6F6F6]'>
      {/* Navbar */}
      <div className='flex h-16 items-center justify-between bg-white px-4'>
        <div className='flex items-center space-x-2'>
          {/* Left section - Logo and title */}
          <div className='flex items-center gap-2'>
            <Image
              src='/images/waltzlogo.svg'
              alt='Waltz AI'
              width={108}
              height={40}
              className='cursor-pointer'
              onClick={() => router.back()}
            />
            <span className='mx-2 text-xl font-light text-[#A7A5A5]'>|</span>
            <span
              className={`${figtree.className} text-[20px] font-semibold leading-6`}
            >
              Edit image
            </span>
          </div>
          {/* Center section - Undo/Redo */}

          <div className='absolute left-1/2 flex -translate-x-1/2 items-center gap-2'>
            <button
              className='rounded-md p-2 hover:bg-gray-100'
              onClick={handleUndo}
              disabled={undoStack.length === 0}
            >
              <Image src='/images/Undo.svg' alt='Undo' width={24} height={24} />
            </button>
            <button
              className='rounded-md p-2 hover:bg-gray-100'
              onClick={handleRedo}
              disabled={redoStack.length === 0}
            >
              <Image src='/images/Redo.svg' alt='Redo' width={24} height={24} />
            </button>
          </div>
        </div>

        {/* Save button */}
        <button
          onClick={handleSaveAndReturn}
          disabled={isSaving}
          className={`${inter.className} flex h-[40px] w-[152px] items-center justify-center gap-2 rounded-[48px] bg-[#2E6CFF] text-base font-medium leading-6 text-[#EDEDED] hover:bg-[#2E6CFF]/90 disabled:opacity-50`}
        >
          {isSaving ? (
            <Loader className='h-5 w-5 animate-spin text-white' />
          ) : (
            <Image
              src='/images/SaveImage.svg'
              alt='Save'
              width={20}
              height={17}
            />
          )}
          <span>{isSaving ? 'Saving...' : 'Save image'}</span>
        </button>
      </div>

      <div className='relative flex flex-1 overflow-hidden'>
        {/* Sidebar */}
        <div className='flex w-[120px] flex-col items-center gap-5 bg-white py-5'>
          {sidebarOptions.map(option => {
            const isAIOption =
              option.id === 'ai-brush' || option.id === 'ai-replace'
            const isAIDisabled = isAIOption && isImageEditingLimitReached

            const isActive = activeOption === option.id

            return (
              <div key={option.id} className='group relative'>
                {isAIDisabled && (
                  <div className='absolute left-full top-1/2 z-10 ml-2 -translate-y-1/2 whitespace-nowrap rounded bg-black px-2 py-1 text-[10px] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100'>
                    You’ve used all 40 edits this month. Wait for next billing
                    cycle.
                  </div>
                )}
                <button
                  disabled={isAIDisabled}
                  className={`flex h-[64px] w-[104px] flex-col items-center gap-[4px] rounded-[8px] p-[10px] transition-all duration-200 ease-in-out ${
                    isAIDisabled
                      ? 'cursor-not-allowed text-gray-400'
                      : isActive
                        ? 'bg-[#EAF0FF] text-[#2E6CFF]'
                        : 'text-[#363538] hover:bg-[#F5F8FF] hover:text-[#2E6CFF]'
                  }`}
                  onClick={() => {
                    if (isAIDisabled) return

                    setIsModalOpen(true)
                    setActiveOption(option.id)
                    setIsSettingsModalOpen(false)

                    if (option.id === 'add-text') {
                      handleAddText()
                    } else if (option.id === 'crop') {
                      handleCropClick()
                    } else if (option.id === 'ai-brush') {
                      handleAIBrushClick()
                    } else if (option.id === 'ai-replace') {
                      handleAIReplaceClick()
                    } else if (option.id === 'settings') {
                      setIsSettingsModalOpen(true)
                    }
                  }}
                >
                  <Image
                    src={option.icon}
                    alt={option.label}
                    width={24}
                    height={24}
                    className={`transition-all duration-200 ease-in-out ${
                      isAIDisabled
                        ? 'opacity-40 grayscale'
                        : isActive
                          ? 'filter-[#2E6CFF]'
                          : ''
                    }`}
                  />
                  <span
                    className={`${inter.className} text-center text-[10px] font-normal leading-4 transition-all duration-200 ease-in-out ${
                      isAIDisabled
                        ? 'text-gray-400'
                        : isActive
                          ? 'text-[#2E6CFF]'
                          : 'text-[#363538]'
                    }`}
                  >
                    {option.label}
                  </span>
                </button>
              </div>
            )
          })}
        </div>

        {/* Main Canvas */}

        <div className='flex flex-1 items-center justify-center'>
          <div
            className='relative'
            style={{
              width: imageDimensions?.scaled.width || 'auto',
              height: imageDimensions?.scaled.height || 'auto',
              aspectRatio: imageDimensions
                ? `${imageDimensions.original.width}/${imageDimensions.original.height}`
                : 'auto'
            }}
          >
            <canvas
              ref={canvasRef}
              className='absolute left-0 top-0 h-full w-full'
            />
            <canvas
              ref={maskCanvasRef}
              className='pointer-events-none absolute left-0 top-0 opacity-0'
              style={{
                width: imageDimensions?.original.width || '100%',
                height: imageDimensions?.original.height || '100%',
                position: 'absolute',
                visibility: 'hidden'
              }}
            />
            {(isCanvasLoading || isGenerating) && (
              <div
                className='absolute inset-0 z-50 flex items-center justify-center bg-black/50'
                style={{
                  width: imageDimensions?.scaled.width || '100%',
                  height: imageDimensions?.scaled.height || '100%'
                }}
              >
                <Loader className='h-8 w-8 animate-spin text-white' />
              </div>
            )}
          </div>
        </div>

        {isAIReplaceMode && (
          <div className='absolute left-[128px] top-[164px] h-[356px] w-[323px] rounded-[8px] bg-white px-4 pb-6 pt-3 shadow-lg'>
            {/* Header with close button */}
            <div className='flex justify-end'>
              <button
                onClick={() => {
                  setIsAIReplaceMode(false)
                  setIsModalOpen(false)
                  if (canvas) {
                    canvas.isDrawingMode = false
                  }
                  if (maskCanvas) {
                    maskCanvas.dispose()
                  }
                  setMaskCanvas(null)
                  setReplaceText('')
                }}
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

            {/* Info Section */}
            <div className='relative'>
              <div className='my-4 flex h-[80px] w-[291px] items-center rounded-[16px] bg-[#F6F6F6]'>
                <div className='h-[80px] w-[80px]'>
                  <Image
                    src='/images/AIReplaceTextImage.png'
                    alt='Prompt Image Editor'
                    width={80}
                    height={80}
                    className='h-full w-full rounded-l-[16px] object-cover'
                  />
                </div>
                <div className='px-3'>
                  <h3 className='text-base font-semibold text-black'>
                    Magic Replace
                  </h3>
                  <p className='text-sm text-gray-500'>
                    Select an area and describe what you&apos;d like to see.
                  </p>
                </div>
              </div>
            </div>

            {/* Brush Size Control */}
            <div className='mb-4'>
              <label className='mb-2 block text-sm font-medium text-gray-700'>
                Brush sizes
              </label>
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
                className='h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200'
              />
            </div>

            {/* Text Input */}
            <div className='mb-4'>
              <label className='mb-2 block text-sm font-medium text-gray-700'>
                Change to
              </label>
              <input
                type='text'
                placeholder='Ex. Replace Cat'
                value={replaceText}
                onChange={e => setReplaceText(e.target.value)}
                className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none'
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={applyAIReplace}
              disabled={isGenerating || !replaceText}
              className='flex h-[40px] w-full items-center justify-center gap-2 rounded-[40px] bg-[#2E6CFF] text-white hover:bg-[#2E6CFF]/90 disabled:bg-gray-300'
            >
              {' '}
              {isGenerating ? (
                <>
                  <Loader className='h-4 w-4 animate-spin' />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <svg
                    width='20'
                    height='20'
                    viewBox='0 0 20 20'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M10.8333 9.16667L17.6667 2.33333M17.6667 2.33333H12.5M17.6667 2.33333V7.5'
                      stroke='white'
                      strokeWidth='1.67'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M17.5 11.6667V16.6667C17.5 17.1087 17.3244 17.5326 17.0118 17.8452C16.6993 18.1577 16.2754 18.3333 15.8333 18.3333H3.33333C2.89131 18.3333 2.46738 18.1577 2.15482 17.8452C1.84226 17.5326 1.66667 17.1087 1.66667 16.6667V4.16667C1.66667 3.72464 1.84226 3.30072 2.15482 2.98816C2.46738 2.67559 2.89131 2.5 3.33333 2.5H8.33333'
                      stroke='white'
                      strokeWidth='1.67'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                  <span>Generate</span>
                </>
              )}
            </button>
            <div className='group relative mt-2 flex items-center justify-center text-xs'>
              <div>Available {imageEditingQuota?.remaining} image edits</div>

              <div className='relative ml-1'>
                <svg
                  width='21'
                  height='20'
                  viewBox='0 0 21 20'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                  className='cursor-pointer'
                >
                  <path
                    d='M11.2204 6.56632C11.229 6.16405 10.9053 5.83329 10.503 5.83329C10.1008 5.83329 9.77712 6.16376 9.7855 6.56585L9.87875 11.0446C9.88581 11.3835 10.1625 11.6545 10.5015 11.6545C10.8403 11.6545 11.117 11.3838 11.1242 11.045L11.2204 6.56632Z'
                    fill='#5C6167'
                  />
                  <path
                    d='M9.91039 13.909C10.0745 14.0807 10.2715 14.1666 10.5013 14.1666C10.6528 14.1666 10.7904 14.1277 10.9142 14.0499C11.0404 13.9694 11.1415 13.862 11.2172 13.7278C11.2955 13.5936 11.3346 13.4447 11.3346 13.281C11.3346 13.0394 11.2513 12.8328 11.0846 12.661C10.9205 12.4892 10.7261 12.4033 10.5013 12.4033C10.2715 12.4033 10.0745 12.4892 9.91039 12.661C9.74878 12.8328 9.66797 13.0394 9.66797 13.281C9.66797 13.5279 9.74878 13.7372 9.91039 13.909Z'
                    fill='#5C6167'
                  />
                  <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M18.8346 9.99996C18.8346 14.6023 15.1037 18.3333 10.5013 18.3333C5.89893 18.3333 2.16797 14.6023 2.16797 9.99996C2.16797 5.39759 5.89893 1.66663 10.5013 1.66663C15.1037 1.66663 18.8346 5.39759 18.8346 9.99996ZM17.5846 9.99996C17.5846 13.912 14.4133 17.0833 10.5013 17.0833C6.58929 17.0833 3.41797 13.912 3.41797 9.99996C3.41797 6.08794 6.58929 2.91663 10.5013 2.91663C14.4133 2.91663 17.5846 6.08794 17.5846 9.99996Z'
                    fill='#5C6167'
                  />
                </svg>

                {/* Tooltip */}
                <div className='absolute left-1/2 top-full z-10 mt-1 w-max -translate-x-1/2 whitespace-nowrap rounded bg-gray-700 px-2 py-1 text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100'>
                  You can avail 40 image edits
                </div>
              </div>
            </div>
          </div>
        )}

        {/* AI Brush Controls */}
        {isAIBrushMode && (
          <div className='absolute left-[128px] top-[164px] h-[290px] w-[326px] rounded-[8px] bg-white px-4 pb-6 pt-3 shadow-lg'>
            {/* Header with close button */}
            <div className='flex justify-end'>
              <button
                onClick={() => {
                  setIsAIBrushMode(false)
                  if (canvas) {
                    canvas.isDrawingMode = false
                  }
                  if (maskCanvas) {
                    maskCanvas.dispose()
                  }
                  setMaskCanvas(null)
                }}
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

            {/* Info Section */}
            <div className='relative'>
              <div className='my-4 flex h-[80px] w-[294px] items-center rounded-[16px] bg-[#F6F6F6]'>
                <div className='h-[80px] w-[80px]'>
                  <Image
                    src='/images/AIBrushImage.png'
                    alt='AI Brush '
                    width={80}
                    height={80}
                    className='h-full w-full rounded-l-[16px] object-cover'
                  />
                </div>
                <div className='px-3'>
                  <h3 className='text-base font-semibold text-black'>
                    AI Brush
                  </h3>
                  <p className='text-sm text-gray-500'>
                    You can easily remove anything you don&apos;t need.
                  </p>
                </div>
              </div>
            </div>

            {/* Brush Size Control */}
            <div className='mb-4'>
              <label className='mb-2 block text-sm font-medium text-gray-700'>
                Brush size
              </label>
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
                className='h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200'
              />
            </div>

            {/* Action Button */}
            <button
              onClick={applyAIBrush}
              disabled={isGenerating}
              className='flex h-[40px] w-full items-center justify-center gap-2 rounded-[40px] bg-[#2E6CFF] text-white hover:bg-[#2E6CFF]/90 disabled:bg-gray-300'
            >
              {isGenerating ? (
                <>
                  <Loader className='h-4 w-4 animate-spin' />
                  <span>Erasing...</span>
                </>
              ) : (
                <>
                  <svg
                    width='25'
                    height='24'
                    viewBox='0 0 25 24'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <g id='iconixto/linear/eraser'>
                      <g id='icon'>
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M7.19669 8.81776L15.682 17.3031L21.3388 11.6462C22.5104 10.4746 22.5104 8.57512 21.3388 7.40354L17.0962 3.16091C15.9246 1.98933 14.0251 1.98933 12.8536 3.16091L7.19669 8.81776ZM20.2782 10.5855L15.682 15.1817L9.31801 8.81776L13.9142 4.22157C14.5 3.63578 15.4497 3.63578 16.0355 4.22157L20.2782 8.4642C20.864 9.04999 20.864 9.99974 20.2782 10.5855Z'
                          fill='#EDEDED'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M3.66115 12.3533L6.13603 9.87842L14.6213 18.3637L12.1464 20.8386C10.9749 22.0102 9.07537 22.0102 7.9038 20.8386L3.66115 16.5959C2.48958 15.4244 2.48958 13.5249 3.66115 12.3533ZM4.72182 13.414L6.13603 11.9997L12.5 18.3637L11.0858 19.7779C10.5 20.3637 9.55024 20.3637 8.96446 19.7779L4.72182 15.5353C4.13603 14.9495 4.13603 13.9997 4.72182 13.414Z'
                          fill='#EDEDED'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M6.15742 3.12466C5.90526 2.4432 4.94141 2.4432 4.68925 3.12466L4.34019 4.06797C4.26091 4.28222 4.09199 4.45114 3.87775 4.53042L2.93443 4.87948C2.25297 5.13164 2.25297 6.09548 2.93443 6.34765L3.87775 6.6967C4.09199 6.77598 4.26091 6.94491 4.34019 7.15915L4.68925 8.10247C4.94141 8.78393 5.90526 8.78393 6.15742 8.10247L6.50648 7.15915C6.58576 6.94491 6.75468 6.77598 6.96893 6.6967L7.91224 6.34765C8.5937 6.09548 8.5937 5.13164 7.91224 4.87948L6.96893 4.53042C6.75468 4.45114 6.58576 4.28222 6.50648 4.06797L6.15742 3.12466ZM5.42334 5.17785C5.29846 5.34209 5.15186 5.48869 4.98763 5.61356C5.15186 5.73844 5.29846 5.88503 5.42334 6.04927C5.54821 5.88503 5.69481 5.73844 5.85905 5.61356C5.69481 5.48869 5.54821 5.34209 5.42334 5.17785Z'
                          fill='#EDEDED'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M19.9868 16.2212C19.7346 15.5398 18.7708 15.5398 18.5186 16.2212L18.1696 17.1645C18.0903 17.3788 17.9214 17.5477 17.7071 17.627L16.7638 17.9761C16.0823 18.2282 16.0823 19.1921 16.7638 19.4442L17.7071 19.7933C17.9214 19.8726 18.0903 20.0415 18.1696 20.2557L18.5186 21.1991C18.7708 21.8805 19.7346 21.8805 19.9868 21.1991L20.3358 20.2557C20.4151 20.0415 20.584 19.8726 20.7983 19.7933L21.7416 19.4442C22.4231 19.1921 22.4231 18.2282 21.7416 17.9761L20.7983 17.627C20.584 17.5477 20.4151 17.3788 20.3358 17.1645L19.9868 16.2212ZM19.2527 18.2744C19.1278 18.4387 18.9812 18.5853 18.817 18.7102C18.9812 18.835 19.1278 18.9816 19.2527 19.1459C19.3776 18.9816 19.5242 18.835 19.6884 18.7102C19.5242 18.5853 19.3776 18.4387 19.2527 18.2744Z'
                          fill='#EDEDED'
                        />
                      </g>
                    </g>
                  </svg>
                  <span>Erase</span>
                </>
              )}
            </button>
            <div className='group relative mt-2 flex items-center justify-center text-xs'>
              <div>Available {imageEditingQuota?.remaining} image edits</div>

              <div className='relative ml-1'>
                <svg
                  width='21'
                  height='20'
                  viewBox='0 0 21 20'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                  className='cursor-pointer'
                >
                  <path
                    d='M11.2204 6.56632C11.229 6.16405 10.9053 5.83329 10.503 5.83329C10.1008 5.83329 9.77712 6.16376 9.7855 6.56585L9.87875 11.0446C9.88581 11.3835 10.1625 11.6545 10.5015 11.6545C10.8403 11.6545 11.117 11.3838 11.1242 11.045L11.2204 6.56632Z'
                    fill='#5C6167'
                  />
                  <path
                    d='M9.91039 13.909C10.0745 14.0807 10.2715 14.1666 10.5013 14.1666C10.6528 14.1666 10.7904 14.1277 10.9142 14.0499C11.0404 13.9694 11.1415 13.862 11.2172 13.7278C11.2955 13.5936 11.3346 13.4447 11.3346 13.281C11.3346 13.0394 11.2513 12.8328 11.0846 12.661C10.9205 12.4892 10.7261 12.4033 10.5013 12.4033C10.2715 12.4033 10.0745 12.4892 9.91039 12.661C9.74878 12.8328 9.66797 13.0394 9.66797 13.281C9.66797 13.5279 9.74878 13.7372 9.91039 13.909Z'
                    fill='#5C6167'
                  />
                  <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M18.8346 9.99996C18.8346 14.6023 15.1037 18.3333 10.5013 18.3333C5.89893 18.3333 2.16797 14.6023 2.16797 9.99996C2.16797 5.39759 5.89893 1.66663 10.5013 1.66663C15.1037 1.66663 18.8346 5.39759 18.8346 9.99996ZM17.5846 9.99996C17.5846 13.912 14.4133 17.0833 10.5013 17.0833C6.58929 17.0833 3.41797 13.912 3.41797 9.99996C3.41797 6.08794 6.58929 2.91663 10.5013 2.91663C14.4133 2.91663 17.5846 6.08794 17.5846 9.99996Z'
                    fill='#5C6167'
                  />
                </svg>

                {/* Tooltip */}
                <div className='absolute left-1/2 top-full z-10 mt-1 w-max -translate-x-1/2 whitespace-nowrap rounded bg-gray-700 px-2 py-1 text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100'>
                  You can avail 40 image edits
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Text Editor Modal */}
        {isModalOpen && activeOption === 'add-text' && (
          <div className='absolute left-[128px] top-[164px] h-[484px] w-[326px] gap-4 rounded-[8px] bg-white px-4 pb-6 pt-3 shadow-lg'>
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
                    Easily place text on your image and tweak it however you
                    like.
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
                  onClick={() => handleFontSize(Math.max(10, fontSize - 1))} // Minimum font size is 10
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
                  onClick={() => handleFontSize(Math.min(100, fontSize + 1))} // Maximum font size is 100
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

        {isCropMode && (
          <div className='absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-4 rounded-lg bg-white p-4 shadow-lg'>
            <button
              onClick={applyCrop}
              className='rounded-lg bg-[#2E6CFF] px-6 py-2 text-white hover:bg-[#2E6CFF]/90'
            >
              Apply Crop
            </button>
            <button
              onClick={cancelCrop}
              className='rounded-lg border border-gray-200 px-6 py-2 text-gray-700 hover:bg-gray-50'
            >
              Cancel
            </button>
          </div>
        )}

        {isSettingsModalOpen && (
          <div className='absolute left-[128px] top-[164px] h-[356px] w-[323px] rounded-[8px] bg-white px-4 pb-6 pt-3 shadow-lg'>
            {/* Header with close button */}
            <div className='flex justify-end'>
              <button
                onClick={() => setIsSettingsModalOpen(false)}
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
      </div>
    </div>
  )
}

export default function ImageEditorWrapper() {
  return (
    <SettingsProvider>
      <ImageEditor />
    </SettingsProvider>
  )
}
