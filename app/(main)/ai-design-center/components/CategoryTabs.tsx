'use client'
import { useState } from 'react'

interface CategoryTypes {
  label: string, value: string
}

interface CategoryTabsProps {
  categories: CategoryTypes[];
  onSelect?: (category: string) => void
  isLoading?: boolean
}

export default function CategoryTabs({
  categories,
  onSelect,
  isLoading
}: CategoryTabsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]?.value)

  const handleSelect = (category: string) => {
    setSelectedCategory(category)
    onSelect?.(category)
  }

  return (
    <div className='mb-6 flex gap-4 overflow-x-auto border-b border-[#E3E5E8]'>
      {categories.map(category => (
        <div
          key={category?.value}
          className={`p-4 ${selectedCategory === category?.value
            ? 'border-b-[3px] border-[#FE6434]'
            : 'border-b-[3px] border-transparent'
            } `}
        >
          <button
            onClick={() => handleSelect(category?.value)}
            className={`whitespace-nowrap text-sm font-semibold transition-colors disabled:opacity-50 ${selectedCategory === category?.value
              ? 'text-[#1D2126]'
              : 'text-[#5C6167]'
              } `}
            disabled={isLoading}
          >
            {category?.label}
          </button>
        </div>
      ))}
    </div>
  )
}
