'use client'

import { getRegionBasedBaseUrlFromUserRegion } from '@/utils/urls'
import { useState } from 'react'

export function useUIBuilder() {
  const [loading, setLoading] = useState(false)
  const [prompt, setPrompt] = useState('')
  const [generatedResponse, setGeneratedResponse] = useState('')

  const analyzePrompt = async (e?: React.FormEvent<HTMLFormElement>) => {
    if (e) e.preventDefault()
    if (!prompt.trim()) return

    setLoading(true)
    try {
      const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
      const response = await fetch(`${baseUrl}/ui-builder/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt.trim() })
      })
      // console.log('response', response);
      if (!response.ok) throw new Error('Failed to fetch questions')
      const apiResponse = await response.json()
      setGeneratedResponse(apiResponse)
      return apiResponse
    } catch (error) {
      console.error('Error fetching questions:', error)
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    prompt,
    setPrompt,
    generatedResponse,
    analyzePrompt
  }
}
