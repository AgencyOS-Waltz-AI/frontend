import { cn } from '@/lib/classMerge'
import Title from '@/components/ui/Title'
import { X, LucideIcon } from 'lucide-react'
import React from 'react'
import Button from '../ui/Button'
import { useIsMobile } from '@/hooks/use-mobile'

interface IModalProps {
  title?: string
  TitleIcon?: LucideIcon
  onClose: () => void
  children: React.ReactNode
  className?: string
  headerClassName?: string
  hideHeaderMargin?: boolean
  mobilePosition?: 'center' | 'bottom'
}

export default function Modal({
  title,
  TitleIcon,
  onClose,
  children,
  className,
  headerClassName,
  hideHeaderMargin = false,
  mobilePosition = 'center'
}: IModalProps) {
  const modalRef = React.useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()

  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    window.addEventListener('mousedown', handleClickOutside)
    return () => window.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const mobileStyles = isMobile && mobilePosition === 'bottom' 
    ? 'items-end' 
    : 'items-center'

  return (
    <div className={`fixed left-0 top-[-31px] z-[999] flex h-[105%] w-screen justify-center bg-black bg-opacity-50 p-4 sm:p-6 ${mobileStyles}`}>
      <div
        ref={modalRef}
        className={cn(
          'max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-2xl bg-white p-4 sm:p-6',
          className
        )}
      >
        <div
          className={cn(
            `flex w-full items-center ${headerClassName}`,
            title ? 'justify-between' : 'justify-end',
            !hideHeaderMargin && 'mb-10'
          )}
        >
          {!!title && (
            <div className='flex items-center gap-2'>
              {TitleIcon && <TitleIcon size={24} />}
              <Title
                tag='h3'
                text={title}
                className='mr-3 !text-xl text-gray-900'
              />
            </div>
          )}
          <Button variant='default' className='rounded-full' onClick={onClose}>
            <X />
          </Button>
        </div>
        {children}
      </div>
    </div>
  )
}
