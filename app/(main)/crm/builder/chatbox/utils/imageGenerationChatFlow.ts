import { getAgencyUser } from '@/app/(main)/agency/(auth)/helper'
import { ChatFlowHandler } from '../types'
import { generateImage } from './api'

interface UploadResponse {
  message: string
  destination_path: string[]
}

export interface ImageGenerationState {
  userPrompt: string
  currentQuestion: string | null
  imageGenerated: boolean
  selectedFolderName: string | null
  agencyUserId: string
  isGenerating: boolean
  handleSaveImage?: (
    folderName: string,
    imageData: string,
    agencyUserId: string,
    type: string
  ) => Promise<UploadResponse>
  showToast?: (message: {
    title: string
    description: string
    variant?: 'default' | 'destructive'
  }) => void
}

interface InitialData {
  selectedFolderName?: string
  agencyUserId?: string
  handleSaveImage?: (
    folderName: string,
    agencyUserId: string,
    type: string,
    imageData: string
  ) => Promise<UploadResponse>
  showToast?: (message: {
    title: string
    description: string
    variant?: 'default' | 'destructive'
  }) => void
}

export const imageGenerationChatFlow: ChatFlowHandler = {
  getInitialMessages: () => {
    return []
  },

  getInitialState: (initialData: InitialData) => {
    return {
      userPrompt: '',
      currentQuestion:
        'The more details you provide, the better I can design your image. What should it look like?',
      imageGenerated: false,
      selectedFolderName: initialData?.selectedFolderName || 'Waltz',
      handleSaveImage: initialData?.handleSaveImage,
      showToast: initialData?.showToast,
      agencyUserId: initialData?.agencyUserId || ''
    } as ImageGenerationState
  },

  initialize: async (state: ImageGenerationState, sendMessage) => {
    if (state.currentQuestion) {
      await sendMessage(state.currentQuestion)
    }
  },

  handleUserInput: async (
    input: string,
    state: ImageGenerationState,
    sendMessage
  ) => {
    const newState = { ...state }
    newState.isGenerating = true

    try {
      newState.userPrompt = input

      await sendMessage('Here we go! Working on those images as we speak.', {
        isGenerating: true // Pass loading state to message
      })
      const agencyUser= getAgencyUser()

      const response = await generateImage({
        prompt: input,
        go_fast: true,
        megapixels: '1',
        num_outputs: 3,
        aspect_ratio: '1:1',
        output_format: 'png',
        output_quality: 100,
        num_inference_steps: 4,
        agency_user_id:agencyUser?.agencyUserId?.id
      })

      newState.isGenerating = false

      await sendMessage(
        `Do these images fit your project? Use only the ones you need, save all images in the "${state.selectedFolderName}" folder, or generate a new image if you want to explore further.`,
        {
          images: response?.image_data?.map((image: { url: string }) => ({
            url: image.url,
            actionButton: {
              text: 'Use It',
              onClick: async () => {
                try {
                  if (!state.handleSaveImage) {
                    throw new Error('Upload function not available')
                  }

                  // console.log("initial payload",  state.selectedFolderName,  state.agencyUserId, imageUrl)
                  const uploadResponse = await state.handleSaveImage(
                    state.selectedFolderName || 'Waltz',
                    state.agencyUserId || '',
                    'url',
                    image.url
                  )

                  if (state.showToast && uploadResponse) {
                    state.showToast({
                      title: 'Success',
                      description: 'Image saved successfully!',
                      variant: 'default'
                    })
                  }
                } catch (error) {
                  console.error('Error saving image:', error)
                  if (state.showToast) {
                    state.showToast({
                      title: 'Error',
                      description: 'Failed to save image. Please try again.',
                      variant: 'destructive'
                    })
                  }
                }
              }
            }
          }))
        }
      )

      await sendMessage(
        'Would you like to generate another image? Just type your prompt!'
      )

      return { newState }
    } catch (error) {
      console.error('Error generating images:', error)
      await sendMessage(
        'I apologize, but I encountered an error generating your images. Please try again.'
      )
      return { newState }
    }
  }

  // handleVariantSelection: async () => {
  //   return { content: '', closeChat: false }
  // }
}
