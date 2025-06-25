'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Tool } from '../lib/types'

interface ToolsGridProps {
  tools: Tool[]
}

export default function ToolsGrid({ tools }: ToolsGridProps) {
  const router = useRouter()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {tools.map((tool) => (
        <div
          key={tool.title}
          onClick={() => router.push(tool.path)}
          className="rounded-lg overflow-hidden bg-black aspect-video relative cursor-pointer group"
        >
          <Image
            src={tool.image}
            alt={tool.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white font-medium text-sm">{tool.title}</h3>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      ))}
    </div>
  )
}