'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import { Copy, Share2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import { getLandingPageUrl } from '@/lib/landing-service'
import { useState, useEffect } from 'react'

interface IModalProps {
  onClose: () => void
  landingPageId: string
}

export default function ModalSharelanding({ onClose, landingPageId }: IModalProps) {
  const [url, setUrl] = useState<string | null>(null)

  useEffect(() => {
    const fetchUrl = async () => {
      try {
        const fetchedUrl = await getLandingPageUrl(landingPageId)
        
        if(fetchedUrl)
        {
          setUrl(fetchedUrl)
        }
        else setUrl(null)
      } catch (error) {
        console.error('Error fetching landing page URL:', error)
        setUrl(null)
      }
    }
    fetchUrl()
  }, [landingPageId])

  return (
    <Modal
      TitleIcon={Share2}
      title='Share your read-only link'
      onClose={onClose}
    >
      <div>
        <p className='mb-3 flex w-full max-w-lg text-sm font-normal text-[#646363]'>
          Share your site&apos;s current state, including unpublished changes. People
          who open your site with this link can make changes, but those changes
          won&apos;t be saved
        </p>
      </div>
      <div className='my-5 flex items-center gap-3'>
        <p className='max-w-lg flex-grow text-ellipsis rounded-lg bg-[#F6F6F6] p-5'>
          {/* Http://preview.waltz-Ai.com/preview/myawesomewebsite   //Pick it from the supabase*/}
          {url ? url : 'This landing page is not published yet.'}
        </p>
        <Button
          variant={'cta'}
          size={'cta'}
          className='flex items-center gap-2 bg-orange-500 text-white duration-100 ease-in-out hover:bg-orange-600 hover:text-white'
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
