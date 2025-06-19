'use client'

import Button from '@/components/ui/Button'
import { ArrowLeft } from 'lucide-react'

export function BackButton() {
  return (
    <Button 
      onClick={() => window.history.back()}
      variant="back"
      size="clear"
      className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium"
    >
      <ArrowLeft className="w-4 h-4" />
      <span className="hidden sm:inline">Back</span>
    </Button>
  )
} 