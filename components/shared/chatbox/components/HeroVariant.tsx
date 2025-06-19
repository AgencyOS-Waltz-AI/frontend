
'use client'
import { useRef, useEffect } from 'react'
interface HeroVariant {
  id: number
  description: string
  html: string
}

interface HeroVariantProps {
  variant: HeroVariant
  onSelect: (variant: HeroVariant) => void
  isSelected?: boolean
}




export function HeroVariant({
  onSelect,
  variant,
  isSelected
}: HeroVariantProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const handleClick = () => {
    onSelect(variant)
  }

  useEffect(() => {
    const iframe = iframeRef.current
    if (iframe && variant.html) {
      const doc = iframe.contentDocument || iframe.contentWindow?.document
      if (doc) {
        doc.open()
        doc.write(`
        <style>
          html, body {
            margin: 0;
            padding: 0;
            overflow: hidden;
          }
        </style>
        ${variant.html}
      `)
        doc.close()
      }
    }
  }, [variant.html])

  return (
    <div className={`cursor-pointer rounded-lg border-2 transition-all hover:border-[#2E6CFF] ${
      isSelected ? 'border-[#2E6CFF]' : 'border-gray-200'
    }`} onClick={handleClick}>

    <div className='h-40 w-[1000px] md:w-[1470px] rounded-sm overflow-hidden' >
      <iframe
        ref={iframeRef}
        className='h-full w-full border-0'
        style={{
          transform: 'scale(0.25)',
          transformOrigin: 'top left',
          width: '200%',
          height: '400%',
          pointerEvents: 'none'
        }}
        title='Hero Preview'
        sandbox='allow-same-origin'
      />
    </div>
    </div>
  )
}
