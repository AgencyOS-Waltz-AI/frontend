'use client'
import { useState } from 'react'
import { useIsMobile } from '@/hooks/use-mobile'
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
  const isMobile = useIsMobile()
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]?.value)

  const handleSelect = (category: string) => {
    setSelectedCategory(category)
    onSelect?.(category)
  }

  return (
    <div className={`mb-6 flex overflow-x-auto border-b border-[#E3E5E8] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}>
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
            className={`whitespace-nowrap font-semibold transition-colors disabled:opacity-50 ${selectedCategory === category?.value
              ? 'text-[#1D2126]'
              : 'text-[#5C6167]'
              } ${isMobile ? 'text-[13px]' : 'text-sm'}`}
            disabled={isLoading}
          >
            {category?.label}
          </button>
        </div>
      ))}
    </div>
  )
}
