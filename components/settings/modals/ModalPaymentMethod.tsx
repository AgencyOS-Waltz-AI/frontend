
'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'

interface ModalRenameEmailProps {
    onClose: () => void
    initialValue: string
}

export default function ModalPaymentMethod({ onClose, initialValue }: ModalRenameEmailProps) {
    const [value] = useState<string>(initialValue)
    const [isSubmitting, setIsSubmitting] = useState(false)

      const handleSubmitAction = async () => {
        setIsSubmitting(true)
        try {
          onClose()
        } catch (error) {
          console.error('Error updating Email:', error)
        } finally {
          setIsSubmitting(false)
        }
      }

    return (
        <Modal title="Payment Method" onClose={onClose}>
            <div>
                <div className='flex items-center gap-3 border rounded-sm w-full px-4 py-3'>
                    <Image src="/images/card.png" alt="email" className='h-6' />
                    <div className='text-[#A7A5A5] text-xs sm:text-sm lg:text-base flex items-center'><div className='mb-0.5'>****</div><div>{value || '4521'}</div></div>
                </div>

                <div className="flex justify-end gap-2 w-full">
                    <Button
                        variant="cta"
                        size="cta"
                        className="float-end mt-6 bg-transparent border text-black duration-100 ease-in-out hover:bg-ui-blue hover:text-white"
                        //   onClick={handleSubmitAction}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? <Loader className="animate-spin h-4 w-4" /> : 'Cancel'}
                    </Button>
                    <Button
                        variant="cta"
                        size="cta"
                        className="float-end mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white"
                          onClick={handleSubmitAction}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? <Loader className="animate-spin h-4 w-4" /> : 'Use this card'}
                    </Button>
                </div>
            </div>
        </Modal>
    )
}
