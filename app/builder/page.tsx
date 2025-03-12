'use client'

import { useState, useRef, useEffect } from 'react'
import { Sparkles } from 'lucide-react'
import GrapesEditor from './_components/GrapesEditor'

export default function PromptPage() {
  const [prompt, setPrompt] = useState('')
  const [userPrompt, setUserPrompt] = useState('')
  const [questions, setQuestions] = useState<
    { id: number; text: string; answer: string }[]
  >([])
  const [loading, setLoading] = useState(false)
  const [submittingAnswers, setSubmittingAnswers] = useState(false)
  const [promptComplete, setPromptComplete] = useState(false)
  const [generatedHTML, setGeneratedHTML] = useState('')
  const resultContainerRef = useRef<HTMLDivElement>(null)
  const promptInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (promptInputRef.current) {
      promptInputRef.current.focus()
    }
  }, [generatedHTML])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!prompt.trim()) return

    setLoading(true)
    setPromptComplete(false)
    setGeneratedHTML('')

    try {
      const requestBody = { prompt: prompt.trim() }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/ui-builder/analyze`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(requestBody)
        }
      )

      if (!response.ok) {
        throw new Error('Failed to fetch questions')
      }

      const apiResponse = await response.json()
      setUserPrompt(apiResponse['user-prompt'])

      if (!apiResponse.questions || apiResponse.questions.length === 0) {
        setPromptComplete(true)
        setQuestions([])
      } else {
        const formattedQuestions = apiResponse.questions.map(
          (item: Record<string, string>, index: number) => {
            const questionEntry = Object.entries(item).find(([key]) =>
              key.startsWith('Q')
            )

            return {
              id: index + 1,
              text: questionEntry ? questionEntry[1] : 'Unknown Question',
              answer: item.A || ''
            }
          }
        )
        setQuestions(formattedQuestions)
      }
    } catch (error) {
      console.error('Error fetching questions:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAnswerChange = (id: number, value: string) => {
    setQuestions(prevQuestions =>
      prevQuestions.map(q => (q.id === id ? { ...q, answer: value } : q))
    )
  }

  const handleGenerateSections = async () => {
    setSubmittingAnswers(true)
    setGeneratedHTML('')

    const formattedAnswers = {
      user_prompt: userPrompt,
      questions: []
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/ui-builder/generate-sections`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formattedAnswers)
        }
      )

      if (!response.ok) {
        throw new Error('Failed to generate sections')
      }

      const apiResponse = await response.json()
      console.log('Generated Sections:', apiResponse)

      if (apiResponse.section_prompts) {
        const promptContent = apiResponse.section_prompts

        const contentRequest = {
          prompt: promptContent
        }

        console.log('Content request:', contentRequest)

        const contentResponse = await fetch(
          `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/ui-builder/generate-content`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(contentRequest)
          }
        )

        if (!contentResponse.ok) {
          const errorText = await contentResponse.text()
          throw new Error(`Failed to generate content: ${errorText}`)
        }

        const contentResult = await contentResponse.text()
        console.log('Generated Content received')
        setGeneratedHTML(contentResult)
        setPrompt('')

        setTimeout(() => {
          if (resultContainerRef.current) {
            resultContainerRef.current.scrollIntoView({ behavior: 'smooth' })
          }
        }, 100)
      }
    } catch (error) {
      console.error('Error generating sections:', error)
    } finally {
      setSubmittingAnswers(false)
    }
  }

  const handleAnswerSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setSubmittingAnswers(true)
    setGeneratedHTML('')

    const formattedAnswers = {
      user_prompt: userPrompt,
      questions: questions.map((q, index) => ({
        [`Q${index + 1}`]: q.text,
        A: q.answer
      }))
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/ui-builder/generate-sections`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formattedAnswers)
        }
      )

      if (!response.ok) {
        throw new Error('Failed to submit answers')
      }

      const apiResponse = await response.json()
      console.log('Generated Sections:', apiResponse)

      if (apiResponse.section_prompts) {
        const promptContent = apiResponse.section_prompts

        const contentRequest = {
          prompt: promptContent
        }

        console.log('Content request:', contentRequest)

        const contentResponse = await fetch(
          `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/ui-builder/generate-content`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(contentRequest)
          }
        )

        if (!contentResponse.ok) {
          const errorText = await contentResponse.text()
          throw new Error(`Failed to generate content: ${errorText}`)
        }

        const contentResult = await contentResponse.text()
        console.log('Generated Content received')
        setGeneratedHTML(contentResult)
        setPrompt('')

        setTimeout(() => {
          if (resultContainerRef.current) {
            resultContainerRef.current.scrollIntoView({ behavior: 'smooth' })
          }
        }, 100)
      }
    } catch (error) {
      console.error('Error submitting answers:', error)
    } finally {
      setSubmittingAnswers(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50'>
      {!generatedHTML ? (
        <div className='container mx-auto px-4 py-12'>
          <div className='mx-auto max-w-2xl'>
            <div className='mb-8 text-center'>
              <h1 className='text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl'>
                UI Builder
              </h1>
              <p className='mt-3 text-lg text-gray-600'>
                Describe what you want to create and I&apos;ll build it for you
              </p>
            </div>

            <div className='overflow-hidden rounded-2xl bg-white shadow-xl transition-all'>
              {!questions.length && !promptComplete ? (
                <div className='p-8'>
                  <div className='mb-6 flex items-center'>
                    <Sparkles className='mr-2 h-5 w-5 text-indigo-500' />
                    <h2 className='text-xl font-semibold text-gray-800'>
                      Describe your website
                    </h2>
                  </div>

                  <form onSubmit={handleSubmit} className='space-y-4'>
                    <div className='relative'>
                      <input
                        ref={promptInputRef}
                        type='text'
                        placeholder='e.g. A landing page for a coffee shop with online ordering'
                        value={prompt}
                        onChange={e => setPrompt(e.target.value)}
                        className='w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500'
                      />
                    </div>
                    <button
                      type='submit'
                      className='flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-3 font-medium text-white shadow-md transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-indigo-400'
                      disabled={loading || !prompt.trim()}
                    >
                      {loading ? (
                        <>
                          <svg
                            className='mr-2 h-5 w-5 animate-spin text-white'
                            xmlns='http://www.w3.org/2000/svg'
                            fill='none'
                            viewBox='0 0 24 24'
                          >
                            <circle
                              className='opacity-25'
                              cx='12'
                              cy='12'
                              r='10'
                              stroke='currentColor'
                              strokeWidth='4'
                            ></circle>
                            <path
                              className='opacity-75'
                              fill='currentColor'
                              d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                            ></path>
                          </svg>
                          Processing...
                        </>
                      ) : (
                        'Create My UI'
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                <div className='p-8'>
                  {promptComplete && (
                    <div className='space-y-6'>
                      <div className='flex items-center'>
                        <Sparkles className='mr-2 h-5 w-5 text-indigo-500' />
                        <h2 className='text-xl font-semibold text-gray-800'>
                          Ready to Generate
                        </h2>
                      </div>

                      <div className='rounded-lg bg-indigo-50 p-4'>
                        <p className='mb-2 font-medium text-indigo-800'>
                          Your prompt:
                        </p>
                        <p className='text-gray-700'>{userPrompt}</p>
                      </div>

                      <button
                        onClick={handleGenerateSections}
                        className='flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-3 font-medium text-white shadow-md transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-indigo-400'
                        disabled={submittingAnswers}
                      >
                        {submittingAnswers ? (
                          <>
                            <svg
                              className='mr-2 h-5 w-5 animate-spin text-white'
                              xmlns='http://www.w3.org/2000/svg'
                              fill='none'
                              viewBox='0 0 24 24'
                            >
                              <circle
                                className='opacity-25'
                                cx='12'
                                cy='12'
                                r='10'
                                stroke='currentColor'
                                strokeWidth='4'
                              ></circle>
                              <path
                                className='opacity-75'
                                fill='currentColor'
                                d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                              ></path>
                            </svg>
                            Generating...
                          </>
                        ) : (
                          'Generate UI'
                        )}
                      </button>
                    </div>
                  )}

                  {questions.length > 0 && (
                    <div className='space-y-6'>
                      <div className='flex items-center'>
                        <Sparkles className='mr-2 h-5 w-5 text-indigo-500' />
                        <h2 className='text-xl font-semibold text-gray-800'>
                          I need a few more details
                        </h2>
                      </div>

                      <div className='rounded-lg bg-indigo-50 p-4'>
                        <p className='mb-2 font-medium text-indigo-800'>
                          Your prompt:
                        </p>
                        <p className='text-gray-700'>{userPrompt}</p>
                      </div>

                      <form className='space-y-6' onSubmit={handleAnswerSubmit}>
                        {questions.map(question => (
                          <div key={question.id} className='space-y-2'>
                            <label className='block font-medium text-gray-700'>
                              {question.text}
                            </label>
                            <input
                              type='text'
                              value={question.answer}
                              onChange={e =>
                                handleAnswerChange(question.id, e.target.value)
                              }
                              className='w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500'
                              placeholder='Your answer...'
                            />
                          </div>
                        ))}
                        <button
                          type='submit'
                          className='flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-3 font-medium text-white shadow-md transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-indigo-400'
                          disabled={submittingAnswers}
                        >
                          {submittingAnswers ? (
                            <>
                              <svg
                                className='mr-2 h-5 w-5 animate-spin text-white'
                                xmlns='http://www.w3.org/2000/svg'
                                fill='none'
                                viewBox='0 0 24 24'
                              >
                                <circle
                                  className='opacity-25'
                                  cx='12'
                                  cy='12'
                                  r='10'
                                  stroke='currentColor'
                                  strokeWidth='4'
                                ></circle>
                                <path
                                  className='opacity-75'
                                  fill='currentColor'
                                  d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                                ></path>
                              </svg>
                              Generating...
                            </>
                          ) : (
                            'Generate UI'
                          )}
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <GrapesEditor html={generatedHTML} />
      )}
    </div>
  )
}
