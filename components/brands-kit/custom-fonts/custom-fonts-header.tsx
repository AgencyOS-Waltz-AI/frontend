'use client'

import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import { RefObject } from 'react'

interface CustomFontsHeaderProps {
  fileInputRef: RefObject<HTMLInputElement>
  onFileSelected: (file: File) => void
}

export default function CustomFontsHeader({
  fileInputRef,
  onFileSelected
}: CustomFontsHeaderProps) {
  const handleAddNew = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className='flex items-center justify-between border-b p-4'>
      <h1 className='text-[18px] font-bold'>Custom Fonts</h1>
      <Button
        onClick={handleAddNew}
        className='flex items-center gap-2 rounded-full border bg-white px-5 py-2 text-[13px] font-medium text-[#5C6167] shadow-none hover:bg-[#F5F8FF]'
      >
        <Plus className='h-4 w-4' />
        Add New
      </Button>
    </div>
  )
}