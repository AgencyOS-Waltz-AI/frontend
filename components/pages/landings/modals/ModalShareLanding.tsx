'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import { Copy, Share2 } from 'lucide-react'
import Button from '@/components/ui/Button'

interface IModalProps {
  onClose: () => void
}

export default function ModalSharelanding({ onClose }: IModalProps) {
  return (
    <Modal
      TitleIcon={Share2}
      title='Share your read-only link'
      onClose={onClose}
    >
      <div>
        <p className='mb-3 flex w-full max-w-lg text-sm font-normal text-[#646363]'>
          Share your site’s current state,including unpublished changes.People
          who open your site with this link can make changes, but those changes
          won’t be saved
        </p>
      </div>
      <div className='my-5 flex items-center gap-3'>
        <p className='max-w-lg flex-grow text-ellipsis rounded-lg bg-[#F6F6F6] p-5'>
          Http://preview.waltz-Ai.com/preview/moyoawesome website
        </p>
        <Button
          variant={'cta'}
          size={'cta'}
          className='flex items-center gap-2 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
        >
          <Copy />
          Copy
        </Button>
      </div>
      <div className='flex items-center justify-end gap-3'>
        <Button variant='cta' size='cta'>
          Generate new share link
        </Button>
      </div>
    </Modal>
  )
}
