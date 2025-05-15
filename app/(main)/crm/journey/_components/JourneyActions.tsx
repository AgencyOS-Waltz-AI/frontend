'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Edit, Copy, Trash2 } from 'lucide-react'
import { JourneyModalType } from './types'
import JourneyModal from './JourneyModal'

const JourneyActions = () => {
  const [modalType, setModalType] = useState<JourneyModalType>(null)

  return (
    <>
      <div className='flex items-center gap-3'>
        {/* Play button */}
        <div
          className='h-5 w-5 cursor-pointer'
          onClick={() => setModalType('activate')}
        >
          <Image
            src='/images/play.svg'
            alt='Activate Journey'
            width={20}
            height={20}
          />
        </div>

        {/* Pause button */}
        <div
          className='h-5 w-5 cursor-pointer'
          onClick={() => setModalType('pause')}
        >
          <Image
            src='/images/pause.svg'
            alt='Pause Journey'
            width={16}
            height={16}
          />
        </div>

        {/* Deactivate button */}
        <div
          className='h-5 w-5 cursor-pointer'
          onClick={() => setModalType('deactivate')}
        >
          <Image
            src='/images/stop.svg'
            alt='Deactivate Journey'
            width={20}
            height={20}
          />
        </div>

        {/* Disabled Play button */}
        <div className='h-5 w-5 cursor-not-allowed opacity-50'>
          <Image
            src='/images/playLight.svg'
            alt='Activation Disabled'
            width={20}
            height={20}
          />
        </div>

        {/* Menu dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger>
            <div className='h-5 w-5 cursor-pointer'>
              <Image
                src='/images/menuIcons.svg'
                alt='Menu'
                width={20}
                height={20}
              />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end' className='w-52'>
            {/* Edit */}
            <DropdownMenuItem
              className='cursor-pointer'
              onClick={() => setModalType('editName')}
            >
              <Edit className='mr-2 h-4 w-4' />
              <span>Edit name</span>
            </DropdownMenuItem>

            <DropdownMenuItem className='cursor-pointer'>
              <Copy className='mr-2 h-4 w-4' />
              <span>Duplicate</span>
            </DropdownMenuItem>

            <DropdownMenuItem className='cursor-pointer'>
              <Trash2 className='mr-2 h-4 w-4' />
              <span>delete journey</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Modal rendering */}
      <JourneyModal type={modalType} onClose={() => setModalType(null)} />
    </>
  )
}

export default JourneyActions
