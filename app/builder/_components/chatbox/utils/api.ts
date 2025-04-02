import { Question } from "../types";

const API_URL = process.env.NEXT_PUBLIC_MATOMO_API_URL;

interface GenerateHeroVariantsPayload {
  prompt: string;
}

interface AnalyzeQuestionsPayload {
  user_prompt: string;
  questions: Question[];
}

interface GenerateSectionPromptsPayload {
  user_prompt: string;
  selected_hero: string;
}

export interface EditSectionRequest {
  original_prompt: string;
  edit_request: string;
  section_html: string;
  current_html: string;
}

export interface EditSectionResponse {
  updated_section_html?: string;
  updated_styles?: string;
  updated_scripts?: string;
  updated_html?: string;
}

export const generateHeroVariants = async (payload: GenerateHeroVariantsPayload) => {
  const response = await fetch(`${API_URL}/ui-builder/generate-hero-variants`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('Failed to generate hero variants');
  }

  return response.json();
};

interface GenerateContentPayload {
  prompts: Array<string>;
  selected_hero: string;
}

export const generateContent = async (payload: GenerateContentPayload) => {
  const response = await fetch(`${API_URL}/ui-builder/generate-content`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('Failed to generate content');
  }

  return response.text();
};

export const analyzeQuestions = async (payload: AnalyzeQuestionsPayload) => {
  const response = await fetch(`${API_URL}/ui-builder/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('Failed to analyze questions');
  }

  return response.json();
};


export const sectionPrompts = async (payload: GenerateSectionPromptsPayload) => {
  const response = await fetch(`${API_URL}/ui-builder/generate-section-prompts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('Failed to analyze questions');
  }

  return response.json();
};

export async function editSection(data: EditSectionRequest) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_MATOMO_API_URL || '';
    const response = await fetch(`${apiUrl}/ui-builder/edit-section`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error in editSection:', error);
    throw error;
  }
}