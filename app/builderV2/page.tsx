'use client'

import { useEffect, useState } from 'react'

import Chatbot from '@/components/shared/chatbox/Chatbot'
import Editor from './_components/editor'
import StreamingProgressBar from '../builder/_components/StreamingProgressBar'

import 'grapesjs/dist/css/grapes.min.css'

export default function BuilderV2() {
  const [content, setContent] = useState('')
  const [blocksAnimationLoading, setBlocksAnimationLoading] = useState(false)
  const [streamingProgress, setStreamingProgress] = useState(0)
  const [isStreaming, setIsStreaming] = useState(false)

  useEffect(() => {
    console.log('streamingProgress: ', streamingProgress)
  }, [streamingProgress])

  const handleContent = (html: string) => {
    setContent(html)
  }

  return (
    <>
      <Editor content={content} />

      {isStreaming && (
        <StreamingProgressBar
          progress={streamingProgress}
          isStreaming={isStreaming}
        />
      )}

      <Chatbot
        generatedResponse={{ promptFromUrl: 'make a site' }}
        setContent={handleContent}
        setBlocksAnimationLoading={setBlocksAnimationLoading}
        config={{
          title: 'Walter AI',
          initialOpen: true,
          showNewMessage: true,
          showHistory: true
        }}
        pageDetails=''
        setStreamingProgress={setStreamingProgress}
        setIsStreaming={setIsStreaming}
      />
    </>
  )
}
