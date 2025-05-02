'use client'

import { useEffect, useState, useRef } from 'react'
import anime from 'animejs'

interface StreamingProgressBarProps {
  progress: number
  isStreaming: boolean
  inChatMode?: boolean // New prop to determine if displayed inside chat
}

const StreamingProgressBar: React.FC<StreamingProgressBarProps> = ({ 
  progress = 0, 
  isStreaming = false,
  inChatMode = false // Default to full-screen mode
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const progressTextRef = useRef<HTMLDivElement>(null)
  const [displayedProgress, setDisplayedProgress] = useState(0)
  
  useEffect(() => {
    if (!isStreaming) return
    
    const targetProgress = progress || 0
    
    // Animate progress number counting up
    anime({
      targets: progressTextRef.current,
      innerHTML: [displayedProgress, targetProgress],
      easing: 'easeInOutExpo',
      round: 1, // Round to whole number
      duration: 800,
      update: function() {
        if (progressTextRef.current) {
          progressTextRef.current.innerHTML = `${Math.round(parseFloat(progressTextRef.current.innerHTML))}%`
        }
      }
    })
    
    // Update state
    setDisplayedProgress(targetProgress)
    
    // Animate progress bar
    if (containerRef.current) {
      const progressBar = containerRef.current.querySelector('.progress-bar') as HTMLElement
      if (progressBar) {
        anime({
          targets: progressBar,
          width: `${targetProgress}%`,
          easing: 'easeInOutQuad',
          duration: 800
        })
      }
    }
  }, [progress, isStreaming])
  
  if (!isStreaming) return null
  
  // Different styling for in-chat mode vs full-screen
  const containerClassName = inChatMode
    ? "relative w-full h-full flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-4"
    : "absolute inset-0 z-40 flex flex-col items-center justify-center bg-white/90 backdrop-blur-sm"
  
  // Different styling for content area
  const contentClassName = inChatMode
    ? "w-full flex flex-col items-center"
    : "w-10/12 max-w-3xl flex flex-col items-center"
  
  // Adjust title size for in-chat mode
  const titleClassName = inChatMode
    ? "text-xl font-bold text-blue-600 mb-2"
    : "text-2xl font-bold text-blue-600 mb-4"
  
  // Adjust description text for in-chat mode
  const descriptionClassName = inChatMode
    ? "text-gray-600 mb-4 text-center text-sm"
    : "text-gray-600 mb-8 text-center"
  
  return (
    <div 
      ref={containerRef}
      className={containerClassName}
      style={{
        position: inChatMode ? 'relative' : 'absolute',
        top: inChatMode ? 'auto' : 0,
        left: inChatMode ? 'auto' : 0,
        right: inChatMode ? 'auto' : 0,
        bottom: inChatMode ? 'auto' : 0,
        zIndex: 40
      }}
    >
      <div className={contentClassName}>
        <h2 className={titleClassName}>Building Your Website</h2>
        <p className={descriptionClassName}>
          We are generating your content in real-time. This should only take a minute or two.
        </p>
        
        {/* Progress indicator */}
        <div className="w-full mb-2 flex justify-between items-center">
          <span className="text-gray-600 text-sm">Progress</span>
          <div ref={progressTextRef} className="text-blue-600 font-bold">0%</div>
        </div>
        
        {/* Progress bar container */}
        <div className="w-full h-6 bg-gray-200 rounded-full overflow-hidden shadow-inner">
          {/* Actual progress bar with gradient */}
          <div 
            className="progress-bar h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-600"
            style={{ width: '0%', transition: 'width 0.8s ease-in-out' }}
          ></div>
        </div>
        
        {/* Progress stages - only show in full-screen mode */}
        {!inChatMode && (
          <div className="w-full mt-8 grid grid-cols-5 gap-2">
            {[
              { stage: 'Header', percent: 20 },
              { stage: 'Hero', percent: 40 },
              { stage: 'Content', percent: 60 },
              { stage: 'Features', percent: 80 },
              { stage: 'Footer', percent: 100 },
            ].map((item, index) => (
              <div 
                key={index} 
                className={`px-3 py-2 rounded-md text-center text-sm ${
                  progress >= item.percent 
                    ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                    : 'bg-gray-100 text-gray-500 border border-gray-300'
                }`}
              >
                {item.stage}
              </div>
            ))}
          </div>
        )}
        
        {/* Footer text - adjust for in-chat mode */}
        <p className={`text-gray-500 ${inChatMode ? 'mt-4' : 'mt-8'} italic text-xs`}>
          Creating a high-quality page takes a little time, but its worth the wait!
        </p>
      </div>
    </div>
  )
}

export default StreamingProgressBar