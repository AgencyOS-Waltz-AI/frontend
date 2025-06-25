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
    <div className='flex items-center justify-between p-4'>
      <h1 className='text-lg font-bold text-gray-900'>Custom Fonts</h1>
      <Button
        onClick={handleAddNew}
        className='flex items-center border border-gray-100 gap-2 rounded-full border bg-white px-5 py-2 text-[13px] font-medium text-gray-500 shadow-none hover:bg-orange-100 hover:text-orange-500 hover:border-orange-100'
      >
        <Plus className='h-4 w-4' />
        Add New
      </Button>
    </div>
  )
}