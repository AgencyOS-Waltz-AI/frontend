import clientApi from '@/utils/clientAxios'
import { Question } from '../types'
import api from '@/lib/matomo-axios'

const API_URL = process.env.NEXT_PUBLIC_MATOMO_API_URL

interface GenerateHeroVariantsPayload {
  prompt: string
}

interface GetSectionContextPayload {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  projectData: any
  sectionId: string
  editRequest: string
}

interface AnalyzeQuestionsPayload {
  user_prompt: string
  questions: Question[]
  website_type: string
}

interface GenerateSectionPromptsPayload {
  user_prompt: string
  selected_hero: string
  page_name?: string // Added page_name parameter
  website_type?: string | null
}

interface GenerateImageResponse {
  message: string
  image_urls: string[]
  count: number
}

export const generateHeroVariants = async (
  payload: GenerateHeroVariantsPayload
) => {
  const response = await fetch(`${API_URL}/ui-builder/generate-hero-variants`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    throw new Error('Failed to generate hero variants')
  }

  return response.json()
}

interface GenerateContentPayload {
  prompts: Array<string>
  selected_hero: string
  page_name?: string // Added page_name parameter
}

export const generateContent = async (payload: GenerateContentPayload) => {
  const response = await fetch(`${API_URL}/ui-builder/generate-content`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    throw new Error('Failed to generate content')
  }

  return response.text()
}

export const analyzeQuestions = async (payload: AnalyzeQuestionsPayload) => {
  const response = await fetch(`${API_URL}/ui-builder/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    throw new Error('Failed to analyze questions')
  }

  return response.json()
}

export const sectionPrompts = async (
  payload: GenerateSectionPromptsPayload
) => {
  const response = await fetch(
    `${API_URL}/ui-builder/generate-section-prompts`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    }
  )

  if (!response.ok) {
    throw new Error('Failed to generate section prompts')
  }

  return response.json()
}

interface GenerateImagePayload {
  prompt: string
  go_fast?: boolean
  megapixels?: string
  num_outputs?: number
  aspect_ratio?: string
  output_format?: string
  output_quality?: number
  num_inference_steps?: number
}

export const generateImage = async (payload: GenerateImagePayload) => {
  try {
    const response = await clientApi.post<GenerateImageResponse>(
      '/image-generation/generate-image',
      {
        ...payload,
        go_fast: true,
        megapixels: '1',
        num_outputs: 3,
        aspect_ratio: '1:1',
        output_format: 'png',
        output_quality: 100,
        num_inference_steps: 4
      }
    )

    if (!response.data) {
      throw new Error('No data received from image generation')
    }

    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Error generating images:', error)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let errorMessage: any =
      'I apologize, but I encountered an error generating your images.'

    if (
      error?.response?.data?.detail?.message ==
      'Image generation quota exceeded'
    ) {
      errorMessage = error.response.data.detail?.message
    }

    throw new Error(errorMessage)
    // return { newState }
  }
}

interface EditSectionPayload {
  original_prompt?: string
  edit_request: string | null
  previous_sections?: string[]
  questions: Question[]
  section_html?: string
}

export const editSection = async (payload: EditSectionPayload) => {
  const response = await fetch(`${API_URL}/ui-builder/edit-section`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    throw new Error('Failed to edit the section')
  }

  return response.json()
}

export const getSectionContext = async (payload: GetSectionContextPayload) => {
  const response = await fetch(`/api/edit/section-context`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    throw new Error('Failed to get section context')
  }

  return response.json()
}
