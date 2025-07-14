import clientApi from '@/utils/clientAxios'
import { getRegionBasedBaseUrlFromUserRegion } from '@/utils/urls'
import { Question } from '../types'
import { getAxiosApiClientByUser } from '@/lib/axiosInstance'

interface GenerateHeroVariantsPayload {
  prompt: string
}

interface AnalyzeQuestionsPayload {
  user_prompt: string
  questions: Question[]
  brandkit_id?: string
}

interface GenerateSectionPromptsPayload {
  user_prompt: string
  selected_hero: string
}

interface GenerateImageResponse {
  status: number
  message: string
  image_data: {
    url: string
    prompt: string
    aspect_ratio: string
    output_quality: number
  }[]
  count: number
  type: string
  result?: string
}

interface EditSectionPayload {
  current_html: string
  section_html: string
  original_prompt: string
  section_id: string
  edit_request: string
  previous_sections: string[]
  questions: Question[]
}

// Update the interface to include the section_html field
interface EditSectionResponse {
  message: string
  question?: string | null
  choices?: Array<{ id: string; text: string }> | null
  enhanced_prompt?: string
  section_id?: string
  updated_section_html?: string
  updated_styles?: string
  updated_scripts?: string
  complete: boolean
  section_html?: {
    html: string
    styles: string
    scripts: string
  }
}

export const generateHeroVariants = async (
  payload: GenerateHeroVariantsPayload
) => {
  const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
  const response = await fetch(`${baseUrl}/ui-builder/generate-hero-variants`, {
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
}

interface GenerateContentPayloadForTemplate {
  prompt: string
}

export const generateContent = async (payload: GenerateContentPayload) => {
  const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
  const response = await fetch(`${baseUrl}/ui-builder/generate-content`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
    credentials: 'include'
  })

  if (!response.ok) {
    throw new Error('Failed to generate content')
  }

  return response.text()
}

export const analyzeQuestions = async (payload: AnalyzeQuestionsPayload) => {
  const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
  const response = await fetch(`${baseUrl}/ui-builder/analyze`, {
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
  const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
  const response = await fetch(
    `${baseUrl}/ui-builder/generate-section-prompts`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    }
  )

  if (!response.ok) {
    throw new Error('Failed to analyze questions')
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
  agency_user_id?: string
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
  } catch (error) {
    console.error('Error generating image:', error)
    throw new Error('Failed to generate image')
  }
}

export const generateContentForTemplate = async (
  payload: GenerateContentPayloadForTemplate
) => {
  const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
  const response = await fetch(`${baseUrl}/email-template/generate-content`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
    credentials: 'include'
  })

  if (!response.ok) {
    throw new Error('Failed to generate content')
  }

  return response.text()
}

// export const analyzeQuestionsForTemplate = async (
//   payload: AnalyzeQuestionsPayload
// ) => {
//   const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
//   const response = await fetch(`${baseUrl}/email-template/analyze`, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json'
//     },
//     body: JSON.stringify(payload)
//   })

//   if (!response.ok) {
//     throw new Error('Failed to analyze questions')
//   }

//   return response.json()
// }

export const analyzeQuestionsForTemplate = async (payload: AnalyzeQuestionsPayload) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.post(
      '/email-template/analyze',
      JSON.stringify(payload)
    )
    return response.data
  } catch (err) {
    console.error('error calling analyze api:', err)
  }
}

export const editTemplateSection = async (
  payload: EditSectionPayload
): Promise<EditSectionResponse> => {
  const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
  const response = await fetch(`${baseUrl}/email-template/edit-section`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    throw new Error('Failed to process edit request')
  }

  return response.json()
}
