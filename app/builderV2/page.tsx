'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import 'grapesjs/dist/css/grapes.min.css'

const Editor = dynamic(() => import('./_components/editor'), { ssr: false })
const Chatbot = dynamic(() => import('@/components/shared/chatbox/Chatbot'), {
  ssr: false
})
const StreamingProgressBar = dynamic(
  () => import('../builder/_components/StreamingProgressBar'),
  { ssr: false }
)

export default function BuilderV2() {
  const [content, setContent] = useState('')
  const [blocksAnimationLoading, setBlocksAnimationLoading] = useState(false)
  const [streamingProgress, setStreamingProgress] = useState(0)
  const [isStreaming, setIsStreaming] = useState(false)

  useEffect(() => {
    // console.log('streamingProgress: ', streamingProgress);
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
