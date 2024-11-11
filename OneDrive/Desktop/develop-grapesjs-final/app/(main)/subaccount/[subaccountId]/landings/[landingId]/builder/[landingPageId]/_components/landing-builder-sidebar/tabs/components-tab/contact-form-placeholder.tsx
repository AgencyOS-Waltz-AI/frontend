import { BuilderBtns } from '@/types/projectTypes'
import { Contact2Icon } from 'lucide-react'
import React from 'react'

// type Props = {}

// const ContactFormComponentPlaceholder = (props: Props) => {
const ContactFormComponentPlaceholder = () => {
  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }
  return (
    <div
      data-testid='contactform-placeholder'
      draggable
      onDragStart={e => handleDragStart(e, 'contactForm')}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      <Contact2Icon size={40} className='text-muted-foreground' />
    </div>
  )
}

export default ContactFormComponentPlaceholder
