import { getRegionBasedBaseUrlFromUserRegion } from '@/utils/urls'
import { Question } from '../types'

const API_URL = process.env.NEXT_PUBLIC_MATOMO_API_URL

interface GenerateHeroVariantsPayload {
  prompt: string
}

interface AnalyzeQuestionsPayload {
  user_prompt: string
  questions: Question[]
}

interface GenerateSectionPromptsPayload {
  user_prompt: string
  selected_hero: string
}

interface EditSectionPayload {
  original_prompt: string
  edit_request: string
  previous_sections: string[]
  questions: Question[]
  section_html?: string
}

// Update the interface to include the section_html field
interface EditSectionResponse {
  appreciation: string
  next_question?: string | null
  choices?: Array<{ id: string; text: string }> | null
  enhanced_prompt?: string
  section_identified?: string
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
  website_type?: string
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

export const editSection = async (
  payload: EditSectionPayload
): Promise<EditSectionResponse> => {
  const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
  const response = await fetch(`${baseUrl}/ui-builder/edit-section`, {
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
