"use client"

import { useState, useRef } from "react"
import { Play } from "lucide-react"

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlayClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <section className="w-full py-24 md:py-32">
  
        <div className="relative w-full max-w-6xl mx-auto overflow-hidden rounded-3xl aspect-video bg-[#1a2535] shadow-xl">
          {/* Video element */}
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            poster="/images/video-poster.jpg"
            playsInline
            preload="metadata"
            onEnded={() => setIsPlaying(false)}
          >
            {/* You can replace this with your actual video URL later */}
            <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Play button overlay - only shown when video is not playing */}
          {!isPlaying && (
            <div
              className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 cursor-pointer transition-opacity duration-300 hover:bg-opacity-20"
              onClick={handlePlayClick}
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-black bg-opacity-50 flex items-center justify-center transition-transform duration-300 hover:scale-110">
                <Play className="w-8 h-8 md:w-10 md:h-10 text-white fill-white" />
              </div>
            </div>
          )}
        </div>
      
    </section>
  )
}