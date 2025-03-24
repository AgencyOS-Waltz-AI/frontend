import clientApi from "@/utils/clientAxios";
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

interface GenerateImagePayload {
  prompt: string;
  go_fast?: boolean;
  megapixels?: string;
  num_outputs?: number;
  aspect_ratio?: string;
  output_format?: string;
  output_quality?: number;
  num_inference_steps?: number;
}

export const generateImage = async (payload: GenerateImagePayload) => {
  const response = await clientApi.post('/image-generation/generate-image', {
    ...payload,
    go_fast: true,
    megapixels: "1",
    num_outputs: 3,
    aspect_ratio: "1:1",
    output_format: "png",
    output_quality: 100,
    num_inference_steps: 4
  }, {
    responseType: 'blob',
    headers: {
      Accept: 'image/*'
    }
  });

  if (!response.data) {
    throw new Error('Failed to generate image');
  }

    // Convert blob to base64
    const blob = new Blob([response.data], { type: 'image/png' });
    const base64 = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  
    return {
      images: [base64] // Return array of base64 strings
    };
};
